import { useEffect, useMemo, useRef, useState } from 'react'
import { swipeHandlers, type SwipeStart } from '../swipe'
import BugButton from '../BugButton'
import NotFound from './NotFound'

const base = import.meta.env.BASE_URL + 'content/exphil/'

interface Card { kategori: string; forside: string; bakside: string }

/**
 * Flashcards til exphil: ett kort om gangen, scroll for å gå til neste, trykk for å snu kortet.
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

  // Nytt filter: start på første kort og lukk alle.
  useEffect(() => {
    setFlipped(new Set())
    setIdx(0)
    deck.current?.scrollTo({ top: 0 })
  }, [cat])

  const go = (i: number) => {
    const el = deck.current
    if (!el || !shown.length) return
    const n = Math.max(0, Math.min(shown.length - 1, i))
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
        {shown.map((c, i) => (
          <div className="fc-slide" key={`${c.kategori}-${i}`}>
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
        ))}
      </div>

      <div className="fc-bar">
        <button type="button" onClick={() => go(idx - 1)} disabled={idx <= 0} aria-label="Forrige kort">↑</button>
        <span>{shown.length ? idx + 1 : 0} / {shown.length}</span>
        <button type="button" onClick={() => go(idx + 1)} disabled={idx >= shown.length - 1} aria-label="Neste kort">↓</button>
      </div>
    </div>
  )
}
