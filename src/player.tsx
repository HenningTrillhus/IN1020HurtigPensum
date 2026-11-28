import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, type TouchEvent } from 'react'
import type { Podcast, Topic } from './types'
import { setPodcastPlaying } from './sound'
import { chapterInfo } from './chapters'
import { AutoRightIcon, Back10, ChevronDown, CloseIcon, Fwd10, PauseIcon, PlayIcon } from './Icons'
import { SpeedButton, getSpeed, useSpeed } from './speed'

const base = import.meta.env.BASE_URL

/** Det spilleren trenger å vite om en episode. */
export interface Track {
  /** Unik nøkkel: <tema>/<fil> */
  key: string
  src: string
  title: string
  /** Temaet episoden hører til. */
  subtitle: string
  iconSrc: string
  duration?: number
  /** Kort tekst om episoden. */
  description?: string
  /** Kapittelet episoden hører til, så du kan sveipe til neste og forrige i samme kapittel. */
  chapter: string
}

export const trackFor = (topic: Topic, p: Podcast): Track => ({
  key: `${topic.id}/${p.file}`,
  src: `${base}content/${topic.id}/${p.file}`,
  title: p.title,
  subtitle: topic.title,
  iconSrc: `${base}podcast-icons/${p.icon}.png`,
  duration: p.duration,
  description: p.description,
  chapter: chapterInfo(topic).key,
})

// Alle episodene, per kapittel og i kapittelets rekkefølge. Brukes til å finne neste og forrige episode.
let queues = new Map<string, Track[]>()
let topicChapter = new Map<string, string>()
let mainTopics: Topic[] = []
let extraTopics: Topic[] = []
export function registerPodcastQueues(topics: Topic[]) {
  mainTopics = topics
  rebuild()
}
/** Temaer utenfor kapittellista (Exphil) tas med i rekkefølgen, så sveip og Auto virker der også. */
export function addPodcastQueues(topics: Topic[]) {
  extraTopics = topics
  rebuild()
}
function rebuild() {
  const m = new Map<string, Track[]>()
  const tc = new Map<string, string>()
  for (const t of [...mainTopics, ...extraTopics]) {
    tc.set(t.id, chapterInfo(t).key)
    for (const p of t.podcasts ?? []) {
      const tr = trackFor(t, p)
      const list = m.get(tr.chapter) ?? []
      list.push(tr)
      m.set(tr.chapter, list)
    }
  }
  queues = m
  topicChapter = tc
}

/** Forrige og neste episode i samme kapittel. Mangler en, er den null. */
export function neighbours(t: Track): { prev: Track | null; next: Track | null } {
  const list = queues.get(t.chapter) ?? []
  const i = list.findIndex(x => x.key === t.key)
  if (i < 0) return { prev: null, next: null }
  return { prev: list[i - 1] ?? null, next: list[i + 1] ?? null }
}

export const fmtTime = (s: number) => {
  if (!Number.isFinite(s) || s < 0) s = 0
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
}

interface PlayerApi {
  track: Track | null
  playing: boolean
  time: number
  duration: number
  /** Start episoden, eller pause/fortsett hvis det er den som spiller nå. */
  toggle: (t: Track) => void
  seek: (t: number) => void
  /** Pause uten å lukke spilleren. */
  pause: () => void
  /** Hopp relativt, f.eks. skip(-10) eller skip(10). */
  skip: (delta: number) => void
  close: () => void
  /** Auto: når en episode er ferdig, starter neste i kapitlet. Alltid av til du slår den på. */
  auto: boolean
  setAuto: (v: boolean) => void
}

const Ctx = createContext<PlayerApi | null>(null)
export const usePlayer = () => {
  const c = useContext(Ctx)
  if (!c) throw new Error('usePlayer må brukes inni PlayerProvider')
  return c
}

// Husker hvor du var i hver episode.
const posKey = (k: string) => `podpos:${k}`
const readPos = (k: string) => { try { return Number(localStorage.getItem(posKey(k))) || 0 } catch { return 0 } }
const writePos = (k: string, v: number | null) => {
  try { v === null ? localStorage.removeItem(posKey(k)) : localStorage.setItem(posKey(k), String(Math.floor(v))) } catch { /* ignore */ }
}

/** Én lydspiller for hele siden. Ligger utenfor sidene, så lyden fortsetter når du bytter side. */
export function PlayerProvider({ children }: { children: ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null)
  const pendingSeek = useRef(0)
  const lastSave = useRef(0)
  const trackRef = useRef<Track | null>(null)
  const [track, setTrack] = useState<Track | null>(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [auto, setAuto] = useState(false)
  trackRef.current = track
  const autoRef = useRef(false)
  autoRef.current = auto

  const toggle = useCallback((t: Track) => {
    const a = audio.current
    if (!a) return
    if (trackRef.current?.key === t.key) {
      if (a.paused) void a.play().catch(() => {})
      else a.pause()
      return
    }
    // Ny episode: husk plassen i den forrige, og start denne der du slapp.
    const old = trackRef.current
    if (old && old.chapter !== t.chapter) setAuto(false)
    if (old && a.currentTime > 0) writePos(old.key, a.currentTime)
    const saved = readPos(t.key)
    pendingSeek.current = saved
    a.src = t.src
    setTrack(t)
    setTime(saved)
    setDuration(t.duration ?? 0)
    void a.play().catch(() => {}) // må kalles direkte fra trykket for at mobil skal tillate det
  }, [])

  const seek = useCallback((v: number) => {
    const a = audio.current
    if (!a) return
    a.currentTime = v
    setTime(v)
  }, [])

  const pause = useCallback(() => { audio.current?.pause() }, [])

  const skip = useCallback((delta: number) => {
    const a = audio.current
    if (!a) return
    const end = Number.isFinite(a.duration) ? a.duration : Infinity
    const t = Math.min(Math.max(0, a.currentTime + delta), end)
    a.currentTime = t
    setTime(t)
  }, [])

  const close = useCallback(() => {
    const a = audio.current
    const t = trackRef.current
    if (a) {
      if (t && a.currentTime > 0) writePos(t.key, a.currentTime)
      a.pause()
      a.removeAttribute('src')
      a.load()
    }
    setTrack(null)
    setAuto(false)
    setPlaying(false)
    setTime(0)
    setPodcastPlaying(false)
  }, [])

  // Hastigheten gjelder alle episoder. Den nullstilles når en ny lydfil lastes, så den settes på nytt da.
  const rate = useSpeed()
  useEffect(() => {
    const a = audio.current
    if (!a) return
    a.defaultPlaybackRate = rate
    a.playbackRate = rate
  }, [rate, track])

  // Auto slås av når du forlater kapitlet episoden hører til (forsiden, et annet kapittel eller en annen side).
  useEffect(() => {
    if (!track || !auto) return
    const on = () => {
      const [, a, b] = location.hash.replace('#', '').split('/')
      const ch = a === 'kap' ? b : a === 'exphil' ? 'exphil' : topicChapter.get(a ?? '')
      if (ch !== track.chapter) setAuto(false)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [track, auto])

  // Gi sidene plass til spilleren nederst.
  useEffect(() => {
    document.documentElement.classList.toggle('has-player', !!track)
  }, [track])

  // Styring fra låseskjerm / mediataster.
  useEffect(() => {
    if (!('mediaSession' in navigator)) return
    const ms = navigator.mediaSession
    if (!track) { ms.metadata = null; return }
    ms.metadata = new MediaMetadata({
      title: track.title,
      artist: 'IN1020 Hurtigpensum',
      album: track.subtitle,
      artwork: [{ src: track.iconSrc, sizes: '256x256', type: 'image/png' }],
    })
    const a = audio.current
    ms.setActionHandler('play', () => { void a?.play() })
    ms.setActionHandler('pause', () => a?.pause())
    ms.setActionHandler('seekbackward', () => { if (a) a.currentTime = Math.max(0, a.currentTime - 10) })
    ms.setActionHandler('seekforward', () => { if (a) a.currentTime = Math.min(a.duration || Infinity, a.currentTime + 10) })
    ms.setActionHandler('seekto', d => { if (a && d.seekTime != null) a.currentTime = d.seekTime })
  }, [track])

  const api = useMemo<PlayerApi>(
    () => ({ track, playing, time, duration, toggle, seek, pause, skip, close, auto, setAuto }),
    [track, playing, time, duration, toggle, seek, pause, skip, close, auto],
  )

  return (
    <Ctx.Provider value={api}>
      {children}
      <audio
        ref={audio}
        preload="none"
        onPlay={() => { setPlaying(true); setPodcastPlaying(true) }}
        onPause={() => {
          setPlaying(false); setPodcastPlaying(false)
          const a = audio.current, t = trackRef.current
          if (a && t && a.currentTime > 0 && !a.ended) writePos(t.key, a.currentTime)
        }}
        onEnded={() => {
          const t = trackRef.current
          if (!t) return
          writePos(t.key, null)
          // Auto: videre til neste episode i kapitlet. Etter den siste blir den stående, og auto slås av.
          if (!autoRef.current) return
          const n = neighbours(t).next
          if (n) toggle(n)
          else setAuto(false)
        }}
        onLoadedMetadata={() => {
          const a = audio.current!
          a.playbackRate = getSpeed()
          setDuration(a.duration)
          const s = pendingSeek.current
          pendingSeek.current = 0
          // Fortsett der du slapp, men ikke helt i starten eller helt på slutten.
          if (s > 3 && s < a.duration - 5) a.currentTime = s
        }}
        onDurationChange={() => { const a = audio.current!; if (Number.isFinite(a.duration)) setDuration(a.duration) }}
        onTimeUpdate={() => {
          const a = audio.current!
          setTime(a.currentTime)
          const t = trackRef.current
          if (t && Date.now() - lastSave.current > 4000) { lastSave.current = Date.now(); writePos(t.key, a.currentTime) }
        }}
      />
    </Ctx.Provider>
  )
}

/** Ikon, tekst, knapper og spolelinje for én episode. Brukes både for den som spiller og for naboen som glir inn. */
function PodPane({ track, playing, time, duration, ghost, auto, big, onToggle, onSkip, onSeek, onAuto, onOpen }: {
  track: Track; playing: boolean; time: number; duration: number; ghost?: boolean; auto: boolean; big?: boolean
  onToggle?: () => void; onSkip?: (d: number) => void; onSeek?: (v: number) => void; onAuto?: () => void; onOpen?: () => void
}) {
  const pct = duration > 0 ? Math.min(100, (time / duration) * 100) : 0
  const ti = ghost ? -1 : 0
  const seek = (
    <div className="mini-seek">
      <span>{fmtTime(time)}</span>
      <input
        type="range" min={0} max={duration || 0} step={0.1} value={Math.min(time, duration || 0)} disabled={ghost}
        style={{ '--p': `${pct}%` } as CSSProperties}
        onChange={e => onSeek?.(Number(e.target.value))}
        aria-label="Spol i podkasten"
        aria-valuetext={`${fmtTime(time)} av ${fmtTime(duration)}`}
      />
      <span>{fmtTime(duration)}</span>
      {!big && !ghost && <SpeedButton className="mini-speed" />}
    </div>
  )
  const autoBtn = (
    <button
      type="button" className={`mini-auto${auto ? ' on' : ''}`} tabIndex={ti} onClick={() => onAuto?.()}
      aria-pressed={auto} aria-label="Auto: start neste podkast i kapitlet når denne er ferdig"
    >
      <AutoRightIcon /><span>Auto</span>
    </button>
  )

  if (big) {
    return (
      <div className="mini-big">
        <img className="mini-icon big" src={track.iconSrc} alt="" draggable={false} />
        <div className="mini-titles">
          <small>{track.subtitle}</small>
          <strong>{track.title}</strong>
        </div>
        {track.description && <p className="mini-desc">{track.description}</p>}
        {seek}
        <div className="mini-ctrls big">
          <button className="mini-btn" tabIndex={ti} onClick={() => onSkip?.(-10)} aria-label="Hopp 10 sekunder tilbake"><Back10 /></button>
          <button className="mini-btn play" tabIndex={ti} onClick={() => onToggle?.()} aria-label={playing ? 'Pause' : 'Spill av'}>
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button className="mini-btn" tabIndex={ti} onClick={() => onSkip?.(10)} aria-label="Hopp 10 sekunder fram"><Fwd10 /></button>
        </div>
        <div className="mini-foot center">
          {autoBtn}
          {!ghost && <SpeedButton className="mini-speed" />}
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="mini-row">
        <img className="mini-icon" src={track.iconSrc} alt="" onClick={onOpen} />
        <div className="mini-text" onClick={onOpen}>
          <strong>{track.title}</strong>
          {track.description && <small>{track.description}</small>}
        </div>
        <div className="mini-ctrls">
          <button className="mini-btn" tabIndex={ti} onClick={() => onSkip?.(-10)} aria-label="Hopp 10 sekunder tilbake"><Back10 /></button>
          <button className="mini-btn play" tabIndex={ti} onClick={() => onToggle?.()} aria-label={playing ? 'Pause' : 'Spill av'}>
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button className="mini-btn" tabIndex={ti} onClick={() => onSkip?.(10)} aria-label="Hopp 10 sekunder fram"><Fwd10 /></button>
        </div>
      </div>
      {seek}
      <div className="mini-foot">
        {autoBtn}
        <small>{auto ? 'Neste starter av seg selv' : ''}</small>
      </div>
    </>
  )
}

/**
 * Fast spiller nederst på skjermen mens en episode er åpen.
 * Sveip sidelengs: naboepisoden følger med inn fra siden mens du drar, og når du slipper, glir den på plass.
 * Sveip opp (eller trykk på ikonet) for å åpne den store spilleren, sveip ned eller trykk på pila for å lukke den.
 */
export function MiniPlayer() {
  const { track, playing, time, duration, toggle, seek, skip, close, auto, setAuto } = usePlayer()
  const start = useRef<{ x: number; y: number; t: number; dir: 'h' | 'v' | null; inDesc: boolean } | null>(null)
  const slide = useRef<HTMLDivElement>(null)
  const ghost = useRef<HTMLDivElement>(null)
  const busy = useRef(false)
  const swapping = useRef(false)
  // Hvilken nabo som vises ved siden av mens du drar: 'next' kommer fra høyre, 'prev' fra venstre.
  const [peek, setPeek] = useState<'next' | 'prev' | null>(null)
  const [expanded, setExpanded] = useState(false)
  const mini = useRef<HTMLDivElement>(null)
  const backdrop = useRef<HTMLDivElement>(null)
  // Dra opp eller ned: hele spilleren følger fingeren. 'open' = du drar den opp fra baren, 'close' = du drar den ned.
  const drag = useRef<'open' | 'close' | null>(null)
  const yRef = useRef(0)
  const timer = useRef(0)
  const COLL = 170 // omtrent høyden på den lille baren

  const setY = (y: number, animate: boolean) => {
    const el = mini.current
    if (!el) return
    el.style.transition = animate ? 'transform .3s cubic-bezier(.2,.8,.2,1)' : 'none'
    el.style.transform = `translate(-50%, ${y}px)`
    const bd = backdrop.current
    if (bd) {
      const off = Math.max(1, el.offsetHeight - COLL)
      bd.style.transition = animate ? 'opacity .3s ease' : 'none'
      bd.style.opacity = String(Math.max(0, Math.min(1, 1 - y / off)))
    }
  }
  const offset = () => Math.max(1, (mini.current?.classList.contains('expanded') ? mini.current.offsetHeight : Math.min(innerHeight * 0.6, 560)) - COLL)
  // Åpne og lukke med glidning (knapper, Escape og slipp etter dra).
  const openSheet = () => { window.clearTimeout(timer.current); drag.current = null; setExpanded(true) }
  const closeSheet = () => {
    window.clearTimeout(timer.current)
    drag.current = null
    setY(offset(), true)
    timer.current = window.setTimeout(() => setExpanded(false), 300)
  }

  // Når den nye episoden er på plass, nullstilles posisjonene før neste bilde tegnes, så det ikke blinker.
  useLayoutEffect(() => {
    if (!swapping.current) return
    swapping.current = false
    const el = slide.current
    if (el) { el.style.transition = ''; el.style.transform = ''; el.style.opacity = '' }
    setPeek(null)
    busy.current = false
  }, [track?.key])

  // Når den store spilleren dukker opp: start nede ved baren og gli opp (eller fortsett der fingeren er under dra).
  useLayoutEffect(() => {
    const el = mini.current
    if (!el) return
    if (!expanded) { el.style.transform = ''; el.style.transition = ''; return }
    if (drag.current === 'open') { setY(yRef.current, false); return }
    setY(offset(), false)
    void el.offsetHeight
    setY(0, true)
  }, [expanded])

  // Lukkes spilleren helt, går den store også ned. Escape lukker den store.
  useEffect(() => { if (!track) setExpanded(false) }, [track])
  useEffect(() => {
    if (!expanded) return
    const on = (e: KeyboardEvent) => { if (e.key === 'Escape') closeSheet() }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [expanded])

  if (!track) return null
  const { prev, next } = neighbours(track)
  const other = peek === 'next' ? next : peek === 'prev' ? prev : null
  const allowed = (dx: number) => (dx < 0 ? !!next : !!prev)
  const width = (e: TouchEvent) => (e.currentTarget as HTMLElement).clientWidth || 360

  const place = (dx: number, w: number, animate: boolean) => {
    const a = slide.current, g = ghost.current
    const tr = animate ? 'transform .26s cubic-bezier(.2,.8,.2,1)' : 'none'
    if (a) { a.style.transition = tr; a.style.transform = `translateX(${dx}px)` }
    if (g && peek) { g.style.transition = tr; g.style.transform = `translateX(${(peek === 'next' ? w : -w) + dx}px)` }
  }
  const settle = (w: number) => {
    const a = slide.current, g = ghost.current
    const tr = 'transform .22s cubic-bezier(.2,.8,.2,1)'
    if (a) { a.style.transition = tr; a.style.transform = '' }
    if (g) { g.style.transition = tr; g.style.transform = `translateX(${peek === 'next' ? w : -w}px)` }
  }

  const onTouchStart = (e: TouchEvent) => {
    const el = e.target as Element
    const skipEl = el.closest('input[type="range"], .mini-close, .mini-head button')
    const desc = el.closest('.mini-desc') as HTMLElement | null
    const t = e.touches[0]
    start.current = e.touches.length === 1 && !skipEl && !busy.current
      ? { x: t.clientX, y: t.clientY, t: Date.now(), dir: null, inDesc: !!desc && desc.scrollHeight > desc.clientHeight + 2 }
      : null
  }
  const onTouchMove = (e: TouchEvent) => {
    const s = start.current
    if (!s) return
    const t = e.touches[0]
    const dx = t.clientX - s.x, dy = t.clientY - s.y
    if (s.dir === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) s.dir = Math.abs(dx) > Math.abs(dy) * 1.4 ? 'h' : 'v'
    if (s.dir === 'v' && !s.inDesc) {
      if (drag.current === 'open' || (!expanded && dy < 0)) {
        if (drag.current !== 'open') { drag.current = 'open'; setExpanded(true) }
        yRef.current = Math.max(0, offset() + dy)
        if (mini.current?.classList.contains('expanded')) setY(yRef.current, false)
      } else if (expanded && (dy > 0 || drag.current === 'close')) {
        drag.current = 'close'
        yRef.current = Math.max(0, Math.min(offset(), dy))
        setY(yRef.current, false)
      }
      return
    }
    if (s.dir !== 'h') return
    const w = width(e)
    if (!allowed(dx)) { place(dx * 0.15, w, false); return }
    const want = dx < 0 ? 'next' : 'prev'
    if (peek !== want) setPeek(want)
    place(dx, w, false)
  }
  const onTouchEnd = (e: TouchEvent) => {
    const s = start.current
    start.current = null
    if (!s) return
    const w = width(e)
    const dx = e.changedTouches[0].clientX - s.x, dy = e.changedTouches[0].clientY - s.y
    // Sveip opp åpner den store spilleren, sveip ned lukker den. En lang beskrivelse som kan rulles, får lov til å rulle.
    if (s.dir === 'v') {
      const mode = drag.current
      if (mode === 'open') {
        drag.current = null
        // Slipper du etter en god dra, gli helt opp. Ellers tilbake til baren.
        if (-dy >= offset() * 0.4 || Date.now() - s.t < 250 && -dy > 25) setY(0, true)
        else { setY(offset(), true); timer.current = window.setTimeout(() => setExpanded(false), 300) }
      } else if (mode === 'close') {
        drag.current = null
        if (dy >= offset() * 0.4 || Date.now() - s.t < 250 && dy > 25) closeSheet()
        else setY(0, true)
      }
      return
    }
    const done = s.dir === 'h' && Math.abs(dx) >= Math.min(70, w * 0.2) && Math.abs(dx) >= Math.abs(dy) * 1.6 && Date.now() - s.t <= 900 && allowed(dx)
    const go = dx < 0 ? next : prev
    if (!done || !go || !peek) { settle(w); window.setTimeout(() => setPeek(null), 230); return }
    busy.current = true
    // Begge følger sveiperetningen helt på plass: den gamle ut, den nye inn fra siden du sveipet mot.
    const out = dx < 0 ? -w : w
    place(out, w, true)
    window.setTimeout(() => { swapping.current = true; toggle(go) }, 270)
  }

  return (
    <>
      {expanded && <div className="mini-backdrop" ref={backdrop} onClick={closeSheet} aria-hidden />}
      <div ref={mini} className={`mini${expanded ? ' expanded' : ''}`} role="region" aria-label="Podkastspiller" onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}
           onTouchCancel={() => { start.current = null; settle(360); window.setTimeout(() => setPeek(null), 230); if (drag.current === 'open') closeSheet(); else if (drag.current === 'close') { drag.current = null; setY(0, true) } }}>
        {expanded && (
          <div className="mini-head">
            <button className="mini-btn small" onClick={closeSheet} aria-label="Lukk den store spilleren"><ChevronDown /></button>
            <span className="mini-grab" aria-hidden />
            <button className="mini-btn small" onClick={close} aria-label="Lukk podkasten helt"><CloseIcon /></button>
          </div>
        )}
        <button className="mini-grab-btn" hidden={expanded} onClick={openSheet} aria-label="Åpne den store spilleren"><span className="mini-grab" aria-hidden /></button>
        <button className="mini-close" hidden={expanded} onClick={close} aria-label="Lukk spilleren"><CloseIcon /></button>
        {prev && <span className="mini-hint prev" aria-hidden>‹</span>}
        {next && <span className="mini-hint next" aria-hidden>›</span>}
        <div className="mini-clip">
          <div className="mini-slide" ref={slide}>
            {/* Den lille står alltid i DOM-en (skjult når den store er oppe). Fjernes elementet fingeren startet på midt i en dra, mister vi resten av berøringen. */}
            <div className="mini-small" hidden={expanded}>
              <PodPane track={track} playing={playing} time={time} duration={duration} auto={auto}
                onToggle={() => toggle(track)} onSkip={skip} onSeek={seek} onAuto={() => setAuto(!auto)} onOpen={openSheet} />
            </div>
            {expanded && (
              <PodPane track={track} playing={playing} time={time} duration={duration} auto={auto} big
                onToggle={() => toggle(track)} onSkip={skip} onSeek={seek} onAuto={() => setAuto(!auto)} />
            )}
          </div>
          {other && (
            <div className="mini-ghost" ref={ghost} aria-hidden style={{ transform: `translateX(${peek === 'next' ? '100%' : '-100%'})` }}>
              <PodPane track={other} playing={playing} time={0} duration={other.duration ?? 0} auto={auto} big={expanded} ghost />
            </div>
          )}
        </div>
      </div>
    </>
  )
}
