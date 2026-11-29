import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Podcast, Topic } from '../types'
import PodButtons from '../PodButtons'
import BugButton from '../BugButton'
import { addPodcastQueues } from '../player'
import { swipeHandlers, type SwipeStart } from '../swipe'
import { asTopic, type Part } from './Exphil'
import NotFound from './NotFound'

const base = import.meta.env.BASE_URL + 'content/exphil/'

export interface Person { id: string; name: string; tag: string; who: string; idea: string; podcasts: string[]; podcast?: Podcast }

/** Alle personpodkastene som ett tema, så spilleren kan bla mellom dem. */
export const personTopic = (people: Person[]): Topic => ({
  id: 'exphil/personer', chapter: 'Exphil', chapterKey: 'exphil', title: 'Personer', description: 'Én podkast om hver filosof', videos: [],
  podcasts: people.flatMap(p => (p.podcast ? [p.podcast] : [])),
})

/** Boksene i delen «Personer»: trykk for å åpne og se hvem de var, ideen deres og podkastene som tar dem opp. */
function PeopleList({ people, parts }: { people: Person[]; parts: Part[] }) {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <section className="persons" aria-label="Personer">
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
                  {pe.podcast && (
                    <div className="person-pods">
                      <h3>Podkast · {pe.name}</h3>
                      <PodButtons topic={{ ...personTopic(people), podcasts: [pe.podcast] }} banner={`${base}personer/${pe.id}.webp`} />
                    </div>
                  )}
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

/** Egen side for personene i exphil: én boks per filosof som åpner seg med hvem de var, ideene og podkastene. */
export default function ExphilPersons() {
  const [people, setPeople] = useState<Person[] | null>(null)
  const [parts, setParts] = useState<Part[] | null>(null)
  const [error, setError] = useState(false)
  const swipe = useRef<SwipeStart | null>(null)

  useEffect(() => {
    let alive = true
    Promise.all([
      fetch(base + 'personer.json').then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<Person[]> }),
      fetch(base + 'index.json').then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<{ parts: Part[] }> }),
    ])
      .then(([pe, d]) => { if (alive) { setPeople(pe); setParts(d.parts); addPodcastQueues([...d.parts.map(asTopic), personTopic(pe)]) } })
      .catch(() => { if (alive) setError(true) })
    return () => { alive = false }
  }, [])

  if (error) return <NotFound />
  return (
    // Dra fingeren mot høyre for å gå tilbake til exphil.
    <div className="shell" data-ch="exphil" {...swipeHandlers(swipe, undefined, () => { location.hash = '#/exphil' })}>
      <nav className="tabs">
        <a href="#/exphil">← Exphil</a>
        <BugButton className="push" />
      </nav>
      <span className="chapter-label">Exphil</span>
      <h1 className="chapter-title">Personer</h1>
      <p className="sub">Filosofene bak pensumet: hvem de var, hva de mente og hvor du hører om dem.</p>
      {people && parts && <PeopleList people={people} parts={parts} />}
    </div>
  )
}
