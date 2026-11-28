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

interface Part { id: string; title: string; description: string; banner?: string; podcasts: Podcast[] }
interface Person { id: string; name: string; tag: string; who: string; idea: string; podcasts: string[] }
interface ExphilData { exam: Exam; title: string; description: string; parts: Part[] }

/** Delkapitlene som temaer, så podkastene kan bruke samme spiller og knapper som resten av siden. */
const asTopic = (p: Part): Topic => ({
  id: `exphil/${p.id}`, chapter: 'Exphil', chapterKey: 'exphil', title: p.title, description: p.description, videos: [], podcasts: p.podcasts,
})

/** Boksene i delen «Personer»: trykk for å åpne og se hvem de var, ideen deres og podkastene som tar dem opp. */
function Personer({ people, parts }: { people: Person[]; parts: Part[] }) {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <section className="persons" aria-label="Personer">
      <h2 className="persons-title">Personer</h2>
      <p className="persons-sub">Filosofene bak pensumet: hvem de var, hva de mente og hvor du hører om dem.</p>
      {people.map((pe, i) => {
        const isOpen = open === pe.id
        const topics = parts
          .map(part => ({ part, list: part.podcasts.filter(pod => pe.podcasts.includes(`${part.id}/${pod.file}`)) }))
          .filter(x => x.list.length > 0)
        return (
          <div key={pe.id} className={`person has-banner${isOpen ? ' open' : ''}`} style={{ '--i': i, '--banner': `url(${base}personer/${pe.id}.webp)` } as CSSProperties}>
            <button type="button" className="person-head" aria-expanded={isOpen} aria-controls={`person-${pe.id}`} onClick={() => setOpen(isOpen ? null : pe.id)}>
              <img className="person-ic" src={`${import.meta.env.BASE_URL}personer/${pe.id}.png`} alt="" width={56} height={56} draggable={false} />
              <span className="person-name"><strong>{pe.name}</strong><small>{pe.tag}</small></span>
              <span className="chev" aria-hidden>›</span>
            </button>
            <div className="person-panel" id={`person-${pe.id}`} role="region" aria-label={pe.name}>
              <div className="person-inner">
                <div className="person-body">
                  <h3>Hvem</h3>
                  <p>{pe.who}</p>
                  <h3>Ideologi og ideer</h3>
                  <p>{pe.idea}</p>
                  {topics.map(({ part, list }) => (
                    <div key={part.id} className="person-pods">
                      <h3>Podkast · {part.title}</h3>
                      <PodButtons topic={{ ...asTopic(part), podcasts: list }} banner={`${base}pod-${part.id}.webp`} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </section>
  )
}

const readLast = () => { try { return localStorage.getItem(LAST) } catch { return null } }

/**
 * Exphil: én side med eksamensnedtelling, en start- og en fortsett-knapp og podkastene i tre deler (vite, være og gjøre).
 * Ingen undersider: podkastene ligger rett i delene.
 */
export default function Exphil() {
  const [data, setData] = useState<ExphilData | null>(null)
  const [people, setPeople] = useState<Person[]>([])
  const [error, setError] = useState(false)
  const [last, setLast] = useState<string | null>(readLast)
  const [iconOk, setIconOk] = useState(true)
  const swipe = useRef<SwipeStart | null>(null)
  const player = usePlayer()

  useEffect(() => {
    let alive = true
    fetch(base + 'index.json')
      .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<ExphilData> })
      .then(d => { if (alive) { setData(d); addPodcastQueues(d.parts.map(asTopic)) } })
      .catch(() => { if (alive) setError(true) })
    return () => { alive = false }
  }, [])

  useEffect(() => {
    let alive = true
    fetch(base + 'personer.json').then(r => (r.ok ? r.json() : [])).then((d: Person[]) => { if (alive) setPeople(d) }).catch(() => { /* seksjonen vises bare ikke */ })
    return () => { alive = false }
  }, [])

  // Husk den siste episoden du spilte, så «Fortsett» kan ta deg dit.
  const key = player.track?.chapter === 'exphil' ? player.track.key : null
  useEffect(() => {
    if (!key) return
    try { localStorage.setItem(LAST, key) } catch { /* ingen lagring */ }
    setLast(key)
  }, [key])

  const tracks = useMemo<Track[]>(() => (data ? data.parts.flatMap(p => p.podcasts.map(pod => trackFor(asTopic(p), pod))) : []), [data])
  const first = tracks[0]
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
              <span className="start-ic" aria-hidden><span className="start-play"><PlayIcon /></span></span>
              <span className="start-txt"><strong>Fortsett der du slapp</strong><small>{resume.subtitle}</small></span>
              <span className="chev" aria-hidden>›</span>
            </button>
          )}
          {!resume && (
            <button type="button" className="start-btn has-banner" style={startBanner} onClick={() => player.toggle(first)}>
              <span className="start-ic" aria-hidden><span className="start-play"><PlayIcon /></span></span>
              <span className="start-txt"><strong>Start</strong><small>{first.subtitle}</small></span>
              <span className="chev" aria-hidden>›</span>
            </button>
          )}
        </div>
      )}

      {data && (
        <a className="terms-link" href="#/exphil/begreper">
          <span>Fagbegreper</span>
          <small>Begrepene fra pensumtekstene, A til Å</small>
          <span aria-hidden>›</span>
        </a>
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

      {data && people.length > 0 && <Personer people={people} parts={data.parts} />}
    </div>
  )
}
