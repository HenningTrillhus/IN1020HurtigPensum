import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { swipeHandlers, type SwipeStart } from '../swipe'
import BugButton from '../BugButton'
import { usePlayer } from '../player'
import NotFound from './NotFound'

const base = import.meta.env.BASE_URL + 'content/exphil/'

interface Card { kategori: string; forside: string; svar: string; punkter: string[]; hint?: string; person?: string }

/** Bakgrunnsbanner per del: `kort-<del>.webp` i content/exphil. Mangler filen, vises bare flat farge. */
const slug = (k: string) => k.toLowerCase().replace('æ', 'ae').replace('ø', 'o').replace('å', 'a')
const icons = import.meta.env.BASE_URL + 'personer/'

/** Tilfeldig rekkefølge (Fisher–Yates). Første kort er aldri `not`, så en ny runde ikke starter med kortet du nettopp så. */
const shuffled = (n: number, not = -1) => {
  const a = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  if (n > 1 && a[0] === not) [a[0], a[1]] = [a[1], a[0]]
  return a
}

/**
 * Flashcards til exphil: tilfeldig rekkefølge, ett kort om gangen, scroll for å gå til neste, trykk for å snu kortet.
 * Du kan fortsette i det uendelige, men alle kortene i utvalget kommer én gang før noe kommer igjen.
 */
export default function ExphilCards() {
  const [cards, setCards] = useState<Card[] | null>(null)
  const [error, setError] = useState(false)
  const [cat, setCat] = useState<string | null>(null)
  const [flipped, setFlipped] = useState<Set<number>>(new Set())
  const [hinted, setHinted] = useState<Set<number>>(new Set())
  const [idx, setIdx] = useState(0)
  const deck = useRef<HTMLDivElement>(null)
  const swipe = useRef<SwipeStart | null>(null)
  const player = usePlayer()
  const hasTrack = !!player.track
  const peekTimer = useRef(0)

  // Spilleren skjules mens du øver, så den ikke tar plass. Trykk på podkast-ikonet øverst for å hente den frem i 2 sekunder.
  // Rører du spilleren mens den er oppe, starter de to sekundene på nytt.
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('fc-hide-mini')
    return () => { window.clearTimeout(peekTimer.current); root.classList.remove('fc-hide-mini', 'fc-peek') }
  }, [])
  const showMini = () => {
    const root = document.documentElement
    root.classList.add('fc-peek')
    window.clearTimeout(peekTimer.current)
    peekTimer.current = window.setTimeout(() => root.classList.remove('fc-peek'), 2000)
  }
  useEffect(() => {
    const touch = (e: Event) => {
      if (document.documentElement.classList.contains('fc-peek') && (e.target as Element).closest?.('.mini')) showMini()
    }
    document.addEventListener('pointerdown', touch, true)
    return () => document.removeEventListener('pointerdown', touch, true)
  }, [])
  // Ingen podkast igjen (lukket): ingen ikon, og ingenting å vise.
  useEffect(() => { if (!hasTrack) document.documentElement.classList.remove('fc-peek') }, [hasTrack])

  useEffect(() => {
    let alive = true
    fetch(base + 'flashcards.json')
      .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<Card[]> })
      .then(d => { if (alive) setCards(d) })
      .catch(() => { if (alive) setError(true) })
    return () => { alive = false }
  }, [])

  const cats = useMemo(() => [...new Set((cards ?? []).map(c => c.kategori))], [cards])
  const shown = useMemo(() => (cards ?? []).filter(c => !cat || c.kategori === cat), [cards, cat])

  // Rekkefølgen: runde for runde, hver runde en ny tilfeldig stokking av alle kortene i utvalget.
  const [order, setOrder] = useState<number[]>([])
  // Nytt utvalg (først lastet eller nytt filter): stokk på nytt, start på første kort og lukk alle.
  useEffect(() => {
    setOrder(shuffled(shown.length))
    setFlipped(new Set())
    setHinted(new Set())
    setIdx(0)
    deck.current?.scrollTo({ top: 0 })
  }, [shown])
  // Nærmer du deg slutten, legg til en ny runde.
  useEffect(() => {
    if (shown.length && order.length && idx >= order.length - 3) setOrder(o => [...o, ...shuffled(shown.length, o[o.length - 1])])
  }, [idx, order.length, shown.length])

  const go = (i: number) => {
    const el = deck.current
    if (!el || !shown.length) return
    const n = Math.max(0, i)
    el.scrollTo({ top: n * el.clientHeight, behavior: 'smooth' })
  }
  const onScroll = () => {
    const el = deck.current
    if (el && el.clientHeight) setIdx(Math.round(el.scrollTop / el.clientHeight))
  }
  const toggleIn = (set: typeof setFlipped) => (i: number) => set(s => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n })
  const flip = toggleIn(setFlipped)
  const hint = toggleIn(setHinted)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); go(idx + 1) }
      else if (e.key === 'ArrowUp') { e.preventDefault(); go(idx - 1) }
      else if (e.key === ' ' || e.key === 'Enter') { if (document.activeElement?.closest('.fc-card')) return; e.preventDefault(); flip(idx) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (error) return <NotFound />
  return (
    // Dra fingeren mot høyre for å gå tilbake til exphil.
    <div className="shell fc-page" data-ch="exphil" {...swipeHandlers(swipe, undefined, () => { location.hash = '#/exphil' })}>
      <nav className="tabs">
        <a href="#/exphil">← Exphil</a>
        {player.track && (
          <button
            type="button" className={`fc-pod${player.playing ? ' playing' : ''}`} onClick={showMini}
            aria-label={`Vis podkastspilleren: ${player.track.title}${player.playing ? ' (spiller)' : ' (pauset)'}`}
          >
            <span className="pod-ring" style={{ '--pp': `${player.duration > 0 ? Math.min(100, (player.time / player.duration) * 100) : 0}%` } as CSSProperties}>
              <span className="pod-img"><img src={player.track.iconSrc} alt="" draggable={false} /></span>
            </span>
          </button>
        )}
        <BugButton className="push" />
      </nav>
      <h1 className="chapter-title fc-title">Flashcards</h1>

      <div className="fc-cats" role="group" aria-label="Kategori">
        <button type="button" className={!cat ? 'on' : ''} onClick={() => setCat(null)}>Alle</button>
        {cats.map(c => <button key={c} type="button" className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}
      </div>

      <div className="fc-deck" ref={deck} onScroll={onScroll} tabIndex={-1}>
        {order.map((ci, i) => { const c = shown[ci]; return c && (
          <div className="fc-slide" key={i}>
            <div
              role="button" tabIndex={0} className={`fc-card${flipped.has(i) ? ' flip' : ''}`} onClick={() => flip(i)}
              onKeyDown={e => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); flip(i) } }}
              aria-label={flipped.has(i) ? `Svar: ${c.svar} ${c.punkter.join(' ')}. Trykk for å snu tilbake` : `${c.forside}. Trykk for å se svaret`}
              style={{ '--kb': `url(${base}kort-${slug(c.kategori)}.webp)` } as CSSProperties}
            >
              <span className="fc-face fc-front">
                <span className="fc-art" aria-hidden />
                <span className="fc-body">
                  <span className="fc-head">
                    {c.person && <img className="fc-person" src={`${icons}${c.person}.png`} alt="" width={48} height={48} draggable={false} />}
                    <small>{c.kategori}</small>
                    {c.hint && (
                      <button type="button" className={`fc-hint-btn${hinted.has(i) ? ' on' : ''}`} aria-pressed={hinted.has(i)} onClick={e => { e.stopPropagation(); hint(i) }}>
                        Hint
                      </button>
                    )}
                  </span>
                  <span className="fc-mid">
                    <strong>{c.forside}</strong>
                    {c.hint && hinted.has(i) && <span className="fc-hint" role="note">{c.hint}</span>}
                  </span>
                  <em>Trykk for å snu</em>
                </span>
                <img className="fc-frame" src={`${base}kort-ramme.webp`} alt="" draggable={false} />
              </span>
              <span className="fc-face fc-back" aria-hidden={!flipped.has(i)}>
                <span className="fc-art" aria-hidden />
                <span className="fc-body">
                  <span className="fc-head">
                    {c.person && <img className="fc-person" src={`${icons}${c.person}.png`} alt="" width={48} height={48} draggable={false} />}
                    <small>{c.kategori}</small>
                  </span>
                  <span className="fc-ans">
                    <span className="fc-q">{c.forside}</span>
                    <strong>{c.svar}</strong>
                    {c.punkter.length > 0 && <ul>{c.punkter.map((t, k) => <li key={k}>{t}</li>)}</ul>}
                  </span>
                </span>
                <img className="fc-frame" src={`${base}kort-ramme.webp`} alt="" draggable={false} />
              </span>
            </div>
          </div>
        ) })}
      </div>

      <div className="fc-bar">
        <button type="button" onClick={() => go(idx - 1)} disabled={idx <= 0} aria-label="Forrige kort">↑</button>
        <span>{shown.length ? `Runde ${Math.floor(idx / shown.length) + 1} · ${idx % shown.length + 1} / ${shown.length}` : ''}</span>
        <button type="button" onClick={() => go(idx + 1)} aria-label="Neste kort">↓</button>
      </div>
    </div>
  )
}
