import { useEffect, useMemo, useRef, useState } from 'react'
import { swipeHandlers, type SwipeStart } from '../swipe'
import BugButton from '../BugButton'
import NotFound from './NotFound'

const base = import.meta.env.BASE_URL + 'content/exphil/'

interface Card { kategori: string; forside: string; bakside: string }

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
  const [idx, setIdx] = useState(0)
  const deck = useRef<HTMLDivElement>(null)
  const swipe = useRef<SwipeStart | null>(null)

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
  const flip = (i: number) => setFlipped(s => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n })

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
            <button
              type="button" className={`fc-card${flipped.has(i) ? ' flip' : ''}`} onClick={() => flip(i)}
              aria-label={flipped.has(i) ? `Svar: ${c.bakside}. Trykk for å snu tilbake` : `${c.forside}. Trykk for å se svaret`}
            >
              <span className="fc-face fc-front">
                <small>{c.kategori}</small>
                <strong>{c.forside}</strong>
                <em>Trykk for å snu</em>
              </span>
              <span className="fc-face fc-back" aria-hidden={!flipped.has(i)}>
                <small>{c.forside}</small>
                <span className="fc-ans">{c.bakside}</span>
              </span>
            </button>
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
