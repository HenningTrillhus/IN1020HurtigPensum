import { useEffect, useMemo, useRef, useState } from 'react'
import { swipeHandlers, type SwipeStart } from '../swipe'
import SearchField from '../SearchField'
import { SearchIcon } from '../Icons'
import { norm } from '../search'
import { clearQuery, getQuery, useStoredQuery } from '../navState'
import BugButton from '../BugButton'
import NotFound from './NotFound'

const base = import.meta.env.BASE_URL + 'content/exphil/'

type Part = 'vite' | 'vaere' | 'gjore'
interface Entry { term: string; def: string; part: Part; source: string }

const PARTS: { id: Part; label: string }[] = [
  { id: 'vite', label: 'Vite' },
  { id: 'vaere', label: 'Være' },
  { id: 'gjore', label: 'Gjøre' },
]
const labelOf = (p: Part) => PARTS.find(x => x.id === p)!.label

const collator = new Intl.Collator('nb', { sensitivity: 'base', numeric: true })
/** Uten innledende anførselstegn og parenteser, så «Vestlig kultur» sorteres under V. */
const plain = (s: string) => s.trim().replace(/^[^\p{L}\p{N}]+/u, '')
const letterOf = (s: string) => {
  const c = s.trim().replace(/^[^\p{L}\p{N}]+/u, '').charAt(0).toLocaleUpperCase('nb')
  return /\p{L}/u.test(c) ? c : '#'
}

/** Alle fagbegrepene i exphil, sortert alfabetisk, med søk og filter på del. Hvert begrep viser delen og teksten det kommer fra. */
export default function ExphilTerms() {
  const [q, setQ] = useStoredQuery('terms:exphil')
  const [part, setPart] = useState<Part | null>(null)
  const [all, setAll] = useState<Entry[] | null>(null)
  const [error, setError] = useState(false)
  const swipe = useRef<SwipeStart | null>(null)

  useEffect(() => {
    let alive = true
    fetch(base + 'begreper.json')
      .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<Entry[]> })
      .then(d => { if (alive) setAll([...d].sort((a, b) => collator.compare(plain(a.term), plain(b.term)))) })
      .catch(() => { if (alive) setError(true) })
    return () => { alive = false }
  }, [])

  const shown = useMemo(() => {
    const n = norm(q.trim())
    return (all ?? []).filter(e => (!part || e.part === part) && (!n || norm(e.term).includes(n) || norm(e.def).includes(n) || norm(e.source).includes(n)))
  }, [all, q, part])

  const groups = useMemo(() => {
    const out: { letter: string; items: Entry[] }[] = []
    for (const e of shown) {
      const l = letterOf(e.term)
      const last = out[out.length - 1]
      if (last && last.letter === l) last.items.push(e)
      else out.push({ letter: l, items: [e] })
    }
    return out
  }, [shown])

  if (error) return <NotFound />
  return (
    // Dra fingeren mot høyre for å gå tilbake til exphil.
    <div className="shell" data-ch="exphil" {...swipeHandlers(swipe, undefined, () => { if (getQuery('terms:exphil').trim()) clearQuery('terms:exphil'); else location.hash = '#/exphil' }, () => !!getQuery('terms:exphil').trim())}>
      <nav className="tabs">
        <a href="#/exphil">← Exphil</a>
        <BugButton className="push" />
      </nav>
      <span className="chapter-label">Exphil</span>
      <h1 className="chapter-title">Fagbegreper</h1>
      <p className="sub">{all ? `${all.length} begreper fra pensumtekstene, sortert alfabetisk.` : ''}</p>
      <SearchField className="tool-search" icon={<SearchIcon />} value={q} onChange={setQ} placeholder="Søk i begrepene" label="Søk i fagbegrepene i exphil" />
      <div className="search-suggest exphil-filter" role="group" aria-label="Vis en del">
        <button type="button" className={`search-chip${part === null ? ' on' : ''}`} onClick={() => setPart(null)}>Alle</button>
        {PARTS.map(p => (
          <button key={p.id} type="button" className={`search-chip${part === p.id ? ' on' : ''}`} onClick={() => setPart(part === p.id ? null : p.id)}>{p.label}</button>
        ))}
      </div>
      {all && shown.length === 0 ? (
        <p className="sub terms-empty">Ingen begreper passer med «{q}».</p>
      ) : (
        <div className="chapter-terms">
          {groups.map(g => (
            <section key={`${g.letter}-${groups.indexOf(g)}`}>
              <h2 className="terms-letter">{g.letter}</h2>
              <dl className="terms">
                {g.items.map(e => (
                  <div className="term" key={e.term}>
                    <dt>{e.term}</dt>
                    <dd>{e.def}</dd>
                    <a className="term-from" href="#/exphil">{labelOf(e.part)} · {e.source}</a>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
