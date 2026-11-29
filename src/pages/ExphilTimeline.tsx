import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent as RPointerEvent } from 'react'
import PodButtons from '../PodButtons'
import BugButton from '../BugButton'
import { addPodcastQueues } from '../player'
import { asTopic, type Part } from './Exphil'
import { personTopic, type Person } from './ExphilPersons'
import NotFound from './NotFound'

const base = import.meta.env.BASE_URL + 'content/exphil/'
const NOW = 2026

interface Life { id: string; born: number | null; died: number | null }
interface Ev { year: number; label: string; text: string }
interface TimelineData { people: Life[]; events: Ev[] }

/**
 * Tidsskala med tre biter: antikken (bred), tusen år i midten (presset sammen) og tiden fra 1500 (bred igjen).
 * Ellers ville alle filosofene fra nyere tid havnet oppå hverandre.
 */
const PAD = 90
const A0 = -520, A1 = -300, B1 = 1500
const KA = 4, KB = 300 / (B1 - A1), KC = 3.6
const xA1 = PAD + (A1 - A0) * KA
const xB1 = xA1 + (B1 - A1) * KB
const xOf = (y: number) => (y <= A1 ? PAD + (y - A0) * KA : y <= B1 ? xA1 + (y - A1) * KB : xB1 + (y - B1) * KC)

const fmtYear = (y: number) => (y < 0 ? `${-y} f.Kr.` : String(y))
const lifeSpan = (l: Life) => (l.born === null ? 'lever i dag' : l.died === null ? `født ${l.born}` : `${fmtYear(l.born)} – ${fmtYear(l.died)}`)

const MIN_Z = 0.35, MAX_Z = 2.6
const ICON = 44, LANE_E = 66, LANE_P = 74, EV_W = 156, CARD_W = 320, MARGIN = 12

/** Legger elementer i rader slik at ingen overlapper i bredden. */
function lanes(items: { l: number; r: number }[]): number[] {
  const ends: number[] = []
  return items.map(it => {
    let k = ends.findIndex(e => e <= it.l)
    if (k < 0) { k = ends.length; ends.push(0) }
    ends[k] = it.r + 10
    return k
  })
}

type Sel = { kind: 'p'; id: string } | { kind: 'e'; i: number }

/** Interaktiv tidslinje: dra rundt i alle retninger, trykk på en person eller en hendelse for å se mer. */
export default function ExphilTimeline() {
  const [data, setData] = useState<TimelineData | null>(null)
  const [people, setPeople] = useState<Person[] | null>(null)
  const [error, setError] = useState(false)
  const [sel, setSel] = useState<Sel | null>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [easing, setEasing] = useState(false)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const view = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ id: number; sx: number; sy: number; px: number; py: number; moved: boolean } | null>(null)
  const pts = useRef(new Map<number, { x: number; y: number }>())
  const pinch = useRef<{ d: number; z: number; fx: number; fy: number } | null>(null)
  const justDragged = useRef(false)

  useEffect(() => {
    let alive = true
    const get = <T,>(f: string) => fetch(base + f).then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<T> })
    Promise.all([get<TimelineData>('tidslinje.json'), get<Person[]>('personer.json'), get<{ parts: Part[] }>('index.json')])
      .then(([t, pe, d]) => { if (alive) { setData(t); setPeople(pe); addPodcastQueues([...d.parts.map(asTopic), personTopic(pe)]) } })
      .catch(() => { if (alive) setError(true) })
    return () => { alive = false }
  }, [])

  // Layout: hendelser over aksen, personer under.
  const layout = useMemo(() => {
    if (!data || !people) return null
    const byId = new Map(people.map(p => [p.id, p]))
    const evs = data.events.map((e, i) => ({ e, i, x: xOf(e.year) }))
    const evLane = lanes(evs.map(v => ({ l: v.x - 2, r: v.x + EV_W + 8 })))
    const evCount = Math.max(1, ...evLane.map(k => k + 1))
    const axisY = 30 + evCount * LANE_E + 36
    const ps = data.people.flatMap(l => {
      const pe = byId.get(l.id)
      if (!pe) return []
      const xs = xOf(l.born ?? NOW)
      const xe = xOf(l.died ?? NOW)
      const labelR = xs + ICON + 12 + Math.max(pe.name.length * 7.8, 96)
      return [{ l, pe, xs, xe, r: Math.max(xe, labelR) }]
    })
    const pLane = lanes(ps.map(p => ({ l: p.xs - ICON / 2, r: p.r })))
    const pCount = Math.max(1, ...pLane.map(k => k + 1))
    const width = xOf(NOW) + 330
    const height = axisY + 56 + pCount * LANE_P + 140
    return { evs, evLane, ps, pLane, axisY, width, height }
  }, [data, people])

  // Følg med på hvor stort vinduet er.
  useLayoutEffect(() => {
    const el = view.current
    if (!el) return
    const upd = () => setSize({ w: el.clientWidth, h: el.clientHeight })
    upd()
    const ro = new ResizeObserver(upd)
    ro.observe(el)
    return () => ro.disconnect()
  }, [layout])

  const clamp = useCallback((x: number, y: number, z = zoom) => {
    if (!layout) return { x: 0, y: 0 }
    const minX = Math.min(0, size.w - layout.width * z), minY = Math.min(0, size.h - layout.height * z)
    return { x: Math.max(minX, Math.min(0, x)), y: Math.max(minY, Math.min(0, y)) }
  }, [layout, size, zoom])

  const goTo = useCallback((x: number, y: number, smooth = true) => {
    setEasing(smooth)
    setPos(clamp(x, y))
  }, [clamp])

  /** Zoom rundt et punkt i vinduet (som regel midt mellom to fingre), så det du peker på blir stående. */
  const zoomAt = useCallback((z: number, fx: number, fy: number, cx: number, cy: number, smooth = false) => {
    const nz = Math.max(MIN_Z, Math.min(MAX_Z, z))
    setEasing(smooth)
    setZoom(nz)
    setPos(clamp(cx - fx * nz, cy - fy * nz, nz))
  }, [clamp])

  // Pil og hjul flytter også.
  useEffect(() => {
    const el = view.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      if (e.ctrlKey) {
        const r = el.getBoundingClientRect(), cx = e.clientX - r.left, cy = e.clientY - r.top
        zoomAt(zoom * Math.exp(-e.deltaY * 0.01), (cx - pos.x) / zoom, (cy - pos.y) / zoom, cx, cy)
        return
      }
      setEasing(false)
      setPos(p => clamp(p.x - (e.shiftKey && e.deltaX === 0 ? e.deltaY : e.deltaX), p.y - (e.shiftKey && e.deltaX === 0 ? 0 : e.deltaY)))
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [clamp, layout, zoom, pos, zoomAt])

  // Første gang: sentrer aksen i høyden, så både hendelser og personer synes.
  const placed = useRef(false)
  useLayoutEffect(() => {
    if (!layout || size.h === 0 || placed.current) return
    placed.current = true
    setPos(clamp(0, size.h * 0.42 - layout.axisY))
  }, [layout, size, clamp])

  const onKey = (e: KeyboardEvent) => {
    const step = 120
    const d = e.key === 'ArrowLeft' ? [step, 0] : e.key === 'ArrowRight' ? [-step, 0] : e.key === 'ArrowUp' ? [0, step] : e.key === 'ArrowDown' ? [0, -step] : null
    if (d) { e.preventDefault(); goTo(pos.x + d[0], pos.y + d[1]) }
    if (e.key === 'Escape') setSel(null)
  }

  // Dra med én finger eller mus, klyp med to for å zoome. Dra kan starte hvor som helst, også oppå en person eller boks.
  const rel = (e: RPointerEvent) => { const r = view.current!.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top } }
  const startPinch = () => {
    const [a, b] = [...pts.current.values()]
    const d = Math.hypot(a.x - b.x, a.y - b.y) || 1
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2
    pinch.current = { d, z: zoom, fx: (mx - pos.x) / zoom, fy: (my - pos.y) / zoom }
    drag.current = null
    justDragged.current = true
  }
  const onDown = (e: RPointerEvent) => {
    pts.current.set(e.pointerId, rel(e))
    if (pts.current.size === 2) { startPinch(); return }
    if (pts.current.size > 2) return
    drag.current = { id: e.pointerId, sx: e.clientX, sy: e.clientY, px: pos.x, py: pos.y, moved: false }
  }
  const onMove = (e: RPointerEvent) => {
    if (pts.current.has(e.pointerId)) pts.current.set(e.pointerId, rel(e))
    const pc = pinch.current
    if (pc && pts.current.size >= 2) {
      const [a, b] = [...pts.current.values()]
      const d = Math.hypot(a.x - b.x, a.y - b.y) || 1
      zoomAt(pc.z * (d / pc.d), pc.fx, pc.fy, (a.x + b.x) / 2, (a.y + b.y) / 2)
      return
    }
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.sx, dy = e.clientY - d.sy
    if (!d.moved) {
      if (Math.hypot(dx, dy) < 6) return
      d.moved = true
      view.current?.setPointerCapture(e.pointerId)
    }
    setEasing(false)
    setPos(clamp(d.px + dx, d.py + dy))
  }
  const onUp = (e: RPointerEvent) => {
    pts.current.delete(e.pointerId)
    if (pinch.current) {
      if (pts.current.size < 2) {
        pinch.current = null
        // Slipper du ett finger, kan den andre fortsette å dra.
        const [id, p] = [...pts.current.entries()][0] ?? []
        if (id !== undefined && p) {
          const r = view.current!.getBoundingClientRect()
          drag.current = { id, sx: p.x + r.left, sy: p.y + r.top, px: pos.x, py: pos.y, moved: true }
        }
        setTimeout(() => { justDragged.current = false }, 60)
      }
      return
    }
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    if (d.moved) { justDragged.current = true; setTimeout(() => { justDragged.current = false }, 0) }
    drag.current = null
  }
  const swallowClick = (e: { preventDefault(): void; stopPropagation(): void }) => {
    if (justDragged.current) { e.preventDefault(); e.stopPropagation() }
  }

  // Hvor på tidslinja det valgte elementet ligger (i lerretets koordinater).
  const anchor = useMemo(() => {
    if (!layout || !sel) return null
    if (sel.kind === 'p') {
      const k = layout.ps.findIndex(p => p.pe.id === sel.id)
      if (k < 0) return null
      const top = layout.axisY + 56 + layout.pLane[k] * LANE_P
      return { x: layout.ps[k].xs, top, bottom: top + ICON + 14 }
    }
    const v = layout.evs[sel.i]
    if (!v) return null
    const top = layout.axisY - 36 - (layout.evLane[sel.i] + 1) * LANE_E + 6
    return { x: v.x + 6 + EV_W / 2, top, bottom: top + 50 }
  }, [layout, sel])

  // Boksen har fast størrelse på skjermen uansett zoom. Vi måler høyden for å plassere den.
  const [cardH, setCardH] = useState(0)
  useLayoutEffect(() => {
    if (cardRef.current) setCardH(cardRef.current.offsetHeight)
  }, [sel, size.w])

  // Ligger det valgte langt ute i kanten, glir tidslinja så det kommer inn i bildet.
  useEffect(() => {
    if (!anchor || size.w === 0) return
    const sx = pos.x + anchor.x * zoom, sy = pos.y + anchor.top * zoom
    if (sx < 50 || sx > size.w - 50 || sy < 10 || sy > size.h - 90) {
      goTo(size.w / 2 - anchor.x * zoom, size.h * 0.3 - anchor.top * zoom)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sel])

  if (error) return <NotFound />

  const jump = (year: number) => {
    setSel(null)
    goTo(size.w * 0.12 - xOf(year) * zoom, pos.y)
  }

  // Innholdet i den åpne boksen.
  let cardEl: { title: string; sub: string; tag?: string; who?: string; idea?: string; text?: string; person?: Person; icon?: string } | null = null
  if (layout && sel) {
    if (sel.kind === 'p') {
      const p = layout.ps.find(x => x.pe.id === sel.id)
      if (p) cardEl = { title: p.pe.name, sub: lifeSpan(p.l), tag: p.pe.tag.split(' · ')[0], who: p.pe.who, idea: p.pe.idea, person: p.pe, icon: `${import.meta.env.BASE_URL}personer/${p.pe.id}.png` }
    } else {
      const v = layout.evs[sel.i]
      if (v) cardEl = { title: v.e.label, sub: fmtYear(v.e.year), tag: 'Hendelse', text: v.e.text }
    }
  }

  // Plassering på skjermen: under elementet hvis det er plass, ellers over, og alltid inne i vinduet.
  const cw = Math.min(CARD_W, Math.max(0, size.w - MARGIN * 2))
  let cardPos: { x: number; y: number; nx: number; above: boolean } | null = null
  if (anchor && cardEl) {
    const ax = pos.x + anchor.x * zoom
    const below = pos.y + anchor.bottom * zoom + 12
    const aboveY = pos.y + anchor.top * zoom - cardH - 12
    const above = below + cardH > size.h - MARGIN && aboveY >= MARGIN
    const x = Math.max(MARGIN, Math.min(size.w - cw - MARGIN, ax - 40))
    const y = Math.max(MARGIN, Math.min(size.h - cardH - MARGIN, above ? aboveY : below))
    cardPos = { x, y, nx: Math.max(18, Math.min(cw - 18, ax - x)), above }
  }

  const years = [] as { y: number; major: boolean }[]
  for (let y = -500; y <= -300; y += 50) years.push({ y, major: y % 100 === 0 })
  for (let y = 1500; y <= 2000; y += 50) years.push({ y, major: y % 100 === 0 })

  return (
    // Ingen sveip tilbake her: å dra mot høyre skal flytte tidslinja.
    <div className="shell tl-page" data-ch="exphil">
      <nav className="tabs">
        <a href="#/exphil">← Exphil</a>
        <BugButton className="push" />
      </nav>
      <span className="chapter-label">Exphil</span>
      <h1 className="chapter-title">Tidslinje</h1>
      <p className="sub">Dra rundt for å se når filosofene levde. Trykk på en person eller en hendelse for å lese mer.</p>

      {layout && (
        <>
          <div className="tl-jumps" role="group" aria-label="Hopp til">
            <button type="button" onClick={() => jump(-470)}>Antikken</button>
            <button type="button" onClick={() => jump(1564)}>1500–1700</button>
            <button type="button" onClick={() => jump(1806)}>1800-tallet</button>
            <button type="button" onClick={() => jump(1912)}>1900-tallet</button>
            <button type="button" onClick={() => jump(NOW - 20)}>I dag</button>
          </div>
          <div
            ref={view}
            className="tl-view"
            tabIndex={0}
            role="application"
            aria-label="Tidslinje. Bruk piltastene for å flytte deg."
            onKeyDown={onKey}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onClickCapture={swallowClick}
            onClick={e => { if (!(e.target as Element).closest('.tl-card, .tl-hit, .tl-zoom')) setSel(null) }}
          >
            <div
              className={`tl-canvas${easing ? ' easing' : ''}`}
              style={{ width: layout.width, height: layout.height, transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${zoom})` }}
              onTransitionEnd={() => setEasing(false)}
            >
              <div className="tl-axis" style={{ top: layout.axisY, width: layout.width }} />
              <div className="tl-break" style={{ top: layout.axisY - 11, left: xA1 + 6, width: xB1 - xA1 - 12 }}><span>≈ 1800 år, presset sammen</span></div>
              {years.map(t => (
                <div key={t.y} className={`tl-tick${t.major ? ' major' : ''}`} style={{ left: xOf(t.y), top: layout.axisY - (t.major ? 7 : 4) }}>
                  {t.major && <span>{fmtYear(t.y)}</span>}
                </div>
              ))}
              <div className="tl-tick major now" style={{ left: xOf(NOW), top: layout.axisY - 7 }}><span>i dag</span></div>
              {[0, 500, 1000].map(y => (
                <div key={y} className="tl-tick small" style={{ left: xOf(y), top: layout.axisY - 4 }}><span>{y}</span></div>
              ))}

              {layout.evs.map((v, i) => {
                const top = layout.axisY - 36 - (layout.evLane[i] + 1) * LANE_E + 6
                const on = sel?.kind === 'e' && sel.i === i
                return (
                  <div key={v.e.year + v.e.label} className={`tl-event${on ? ' on' : ''}`} style={{ left: v.x, top, height: layout.axisY - top } as CSSProperties}>
                    <span className="tl-dot" />
                    <button type="button" className="tl-hit tl-ev-label" style={{ width: EV_W }} onClick={() => setSel(on ? null : { kind: 'e', i })} aria-expanded={on}>
                      <b>{fmtYear(v.e.year)}</b>
                      <span>{v.e.label}</span>
                    </button>
                  </div>
                )
              })}

              {layout.ps.map((p, k) => {
                const top = layout.axisY + 56 + layout.pLane[k] * LANE_P
                const on = sel?.kind === 'p' && sel.id === p.pe.id
                const len = Math.max(0, p.xe - p.xs)
                return (
                  <div key={p.pe.id} className={`tl-person${on ? ' on' : ''}${p.l.born === null ? ' now-only' : ''}`} style={{ left: p.xs - ICON / 2, top } as CSSProperties}>
                    {p.l.born !== null && <div className={`tl-bar${p.l.died === null ? ' alive' : ''}`} style={{ left: ICON / 2, width: len }} />}
                    <button type="button" className="tl-hit tl-p-btn" onClick={() => setSel(on ? null : { kind: 'p', id: p.pe.id })} aria-expanded={on} aria-label={`${p.pe.name}, ${lifeSpan(p.l)}`}>
                      <img src={`${import.meta.env.BASE_URL}personer/${p.pe.id}.png`} alt="" width={ICON} height={ICON} draggable={false} />
                      <span className="tl-p-name"><strong>{p.pe.name}</strong><small>{lifeSpan(p.l)}</small></span>
                    </button>
                  </div>
                )
              })}

            </div>
            {cardPos && cardEl && (
              <div
                ref={cardRef}
                className={`tl-card${cardPos.above ? ' above' : ''}`}
                style={{ width: cw, transform: `translate3d(${cardPos.x}px, ${cardPos.y}px, 0)`, '--nx': `${cardPos.nx}px`, maxHeight: size.h - MARGIN * 2 } as CSSProperties}
                role="dialog"
                aria-label={cardEl.title}
              >
                <div className="tl-card-in" key={sel ? (sel.kind === 'p' ? sel.id : `e${sel.i}`) : ''}>
                  <button type="button" className="tl-x" onClick={() => setSel(null)} aria-label="Lukk">×</button>
                  <div className="tl-card-head">
                    {cardEl.icon ? <img src={cardEl.icon} alt="" width={52} height={52} draggable={false} /> : <span className="tl-year">{cardEl.sub}</span>}
                    <div>
                      <small className="tl-tag">{cardEl.tag}</small>
                      <strong>{cardEl.title}</strong>
                      {cardEl.icon && <span className="tl-life">{cardEl.sub}</span>}
                    </div>
                  </div>
                  {cardEl.who && <><h4>Hvem</h4><p>{cardEl.who}</p></>}
                  {cardEl.idea && <><h4>Ideer</h4><p>{cardEl.idea}</p></>}
                  {cardEl.text && <p className="tl-text">{cardEl.text}</p>}
                  {cardEl.person?.podcast && (
                    <div className="tl-pod">
                      <PodButtons topic={{ ...personTopic(people ?? []), podcasts: [cardEl.person.podcast] }} banner={`${base}personer/${cardEl.person.id}.webp`} />
                    </div>
                  )}
                  {cardEl.person && <a className="tl-more" href="#/exphil/personer">Alle podkaster om personen ›</a>}
                </div>
              </div>
            )}
            <div className="tl-zoom" onPointerDown={e => e.stopPropagation()}>
              <button type="button" aria-label="Zoom ut" onClick={() => zoomAt(zoom / 1.4, (size.w / 2 - pos.x) / zoom, (size.h / 2 - pos.y) / zoom, size.w / 2, size.h / 2, true)}>−</button>
              <button type="button" aria-label="Zoom inn" onClick={() => zoomAt(zoom * 1.4, (size.w / 2 - pos.x) / zoom, (size.h / 2 - pos.y) / zoom, size.w / 2, size.h / 2, true)}>+</button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
