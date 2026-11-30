import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import type { Podcast, Topic } from '../types'
import ExamCountdown, { type Exam } from '../ExamCountdown'
import PodButtons from '../PodButtons'
import BugButton from '../BugButton'
import { PlayIcon } from '../Icons'
import { addPodcastQueues, trackFor, usePlayer, type Track } from '../player'
import { swipeHandlers, type SwipeStart } from '../swipe'
import NotFound from './NotFound'

const base = import.meta.env.BASE_URL + 'content/exphil/'
const LAST = 'exphil-last'

export interface Part { id: string; title: string; description: string; banner?: string; podcasts: Podcast[] }
interface ExphilData { exam: Exam; title: string; description: string; innspurt?: Podcast; parts: Part[] }

/** Delkapitlene som temaer, så podkastene kan bruke samme spiller og knapper som resten av siden. */
export const asTopic = (p: Part): Topic => ({
  id: `exphil/${p.id}`, chapter: 'Exphil', chapterKey: 'exphil', title: p.title, description: p.description, videos: [], podcasts: p.podcasts,
})

/** Den korte podkasten «rett før eksamen» som eget tema, så den bruker samme spiller. */
const innspurtTopic = (pod: Podcast): Topic => ({
  id: 'exphil/innspurt', chapter: 'Exphil', chapterKey: 'exphil', title: 'Rett før eksamen', description: pod.description ?? '', videos: [], podcasts: [pod],
})

const readLast = () => { try { return localStorage.getItem(LAST) } catch { return null } }

/**
 * Exphil: én side med eksamensnedtelling, en start- og en fortsett-knapp og podkastene i tre deler (vite, være og gjøre).
 * Ingen undersider: podkastene ligger rett i delene.
 */
export default function Exphil() {
  const [data, setData] = useState<ExphilData | null>(null)
  const [error, setError] = useState(false)
  const [last, setLast] = useState<string | null>(readLast)
  const [iconOk, setIconOk] = useState(true)
  const swipe = useRef<SwipeStart | null>(null)
  const player = usePlayer()

  useEffect(() => {
    let alive = true
    fetch(base + 'index.json')
      .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<ExphilData> })
      .then(d => { if (alive) { setData(d); addPodcastQueues([...d.parts.map(asTopic), ...(d.innspurt ? [innspurtTopic(d.innspurt)] : [])]) } })
      .catch(() => { if (alive) setError(true) })
    return () => { alive = false }
  }, [])

  // Husk den siste episoden du spilte, så «Fortsett» kan ta deg dit.
  const key = player.track?.chapter === 'exphil' && !player.track.key.startsWith('exphil/innspurt/') ? player.track.key : null
  useEffect(() => {
    if (!key) return
    try { localStorage.setItem(LAST, key) } catch { /* ingen lagring */ }
    setLast(key)
  }, [key])

  const tracks = useMemo<Track[]>(() => (data ? data.parts.flatMap(p => p.podcasts.map(pod => trackFor(asTopic(p), pod))) : []), [data])
  const first = tracks[0]
  const rush = useMemo(() => (data?.innspurt ? trackFor(innspurtTopic(data.innspurt), data.innspurt) : null), [data])
  const rushPlaying = !!rush && player.track?.key === rush.key && player.playing
  const startBanner = { '--banner': `url(${base}start.webp)` } as CSSProperties
  const resume = last ? tracks.find(t => t.key === last) : undefined

  if (error) return <NotFound />
  return (
    // Dra fingeren mot høyre for å gå tilbake til IN1020.
    <div className="shell exphil-page" data-ch="exphil" {...swipeHandlers(swipe, undefined, () => { location.hash = '#/' })}>
      <nav className="tabs">
        <a href="#/" className="back-in1020">← IN1020</a>
        <BugButton className="push" />
      </nav>
      <div className="chapter-head has-banner" style={{ '--banner': `url(${base}banner.webp)` } as CSSProperties}>
        {iconOk
          ? <img className="ch-icon lg" src="/chapter-icons/exphil.png" alt="" width={72} height={72} draggable={false} onError={() => setIconOk(false)} />
          : <span className="ch-icon lg exphil-mark" aria-hidden>Φ</span>}
        <div>
          <span className="chapter-label">Eksamensforberedelse</span>
          <h1 className="chapter-title">{data?.title ?? 'Exphil'}</h1>
        </div>
      </div>
      {data?.exam && <ExamCountdown exam={data.exam} />}

      {first && (
        <div className="exphil-start">
          {resume && (
            <button type="button" className="start-btn has-banner" style={startBanner} onClick={() => player.toggle(resume)}>
              <span className="start-ic" aria-hidden><img src={resume.iconSrc} alt="" draggable={false} /><span className="start-play"><PlayIcon /></span></span>
              <span className="start-txt"><strong>Fortsett der du slapp</strong><small>{resume.subtitle}</small></span>
              <span className="chev" aria-hidden>›</span>
            </button>
          )}
          {!resume && (
            <button type="button" className="start-btn has-banner" style={startBanner} onClick={() => player.toggle(first)}>
              <span className="start-ic" aria-hidden><img src={first.iconSrc} alt="" draggable={false} /><span className="start-play"><PlayIcon /></span></span>
              <span className="start-txt"><strong>Start</strong><small>{first.subtitle}</small></span>
              <span className="chev" aria-hidden>›</span>
            </button>
          )}
        </div>
      )}

      {data && (
        <a className="terms-link" href="#/exphil/flashcards">
          <span>Flashcards</span>
          <small>105 kort til repetisjon: scroll til neste, trykk for å snu</small>
          <span aria-hidden>›</span>
        </a>
      )}

      {data && (
        <a className="terms-link" href="#/exphil/begreper">
          <span>Fagbegreper</span>
          <small>Begrepene fra pensumtekstene, A til Å</small>
          <span aria-hidden>›</span>
        </a>
      )}

      {data && (
        <a className="terms-link" href="#/exphil/tidslinje">
          <span>Tidslinje</span>
          <small>Når filosofene levde og hva som skjedde, i en tidslinje du kan dra rundt i</small>
          <span aria-hidden>›</span>
        </a>
      )}

      {data && (
        <a className="terms-link" href="#/exphil/personer">
          <span>Personer</span>
          <small>Filosofene bak pensumet, ideene deres og podkastene</small>
          <span aria-hidden>›</span>
        </a>
      )}

      {rush && (
        <button type="button" className={`start-btn rush-btn${rushPlaying ? ' on' : ''}`} onClick={() => player.toggle(rush)}>
          <span className="start-ic" aria-hidden><img src={rush.iconSrc} alt="" draggable={false} /><span className="start-play"><PlayIcon /></span></span>
          <span className="start-txt"><strong>Hør rett før eksamen</strong><small>{rush.title} · {Math.round((rush.duration ?? 0) / 60)} min</small></span>
          <span className="chev" aria-hidden>›</span>
        </button>
      )}

      {data && (
        <div className="exphil-parts">
          {data.parts.map((p, i) => (
            <section key={p.id} className="exphil-part has-banner" style={{ '--i': i, '--banner': `url(${base}${p.banner ?? `${p.id}.webp`})` } as CSSProperties} aria-label={p.title}>
              <h2>{p.title}</h2>
              <p>{p.description}</p>
              {p.podcasts.length > 0 && <PodButtons topic={asTopic(p)} banner={`${base}pod-${p.id}.webp`} />}
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
