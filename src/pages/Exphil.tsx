import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Podcast, Topic } from '../types'
import ExamCountdown, { type Exam } from '../ExamCountdown'
import PodButtons from '../PodButtons'
import BugButton from '../BugButton'
import { CalcButton } from '../Calculator'
import { addPodcastQueues } from '../player'
import { swipeHandlers, type SwipeStart } from '../swipe'
import NotFound from './NotFound'

const base = import.meta.env.BASE_URL + 'content/exphil/'

interface Part { id: string; title: string; description: string; podcasts: Podcast[] }
interface ExphilData { exam: Exam; title: string; description: string; parts: Part[] }

/** Delkapitlene som temaer, så podkastene kan bruke samme spiller og knapper som resten av siden. */
const asTopic = (p: Part): Topic => ({
  id: `exphil/${p.id}`, chapter: 'Exphil', chapterKey: 'exphil', title: p.title, description: p.description, videos: [], podcasts: p.podcasts,
})

/** Eksamensforberedelse i filosofi: tre delkapitler, hver med sitt banner og sine podkaster. */
export default function Exphil() {
  const [data, setData] = useState<ExphilData | null>(null)
  const [error, setError] = useState(false)
  const swipe = useRef<SwipeStart | null>(null)

  useEffect(() => {
    let alive = true
    fetch(base + 'index.json')
      .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<ExphilData> })
      .then(d => { if (alive) { setData(d); addPodcastQueues(d.parts.map(asTopic)) } })
      .catch(() => { if (alive) setError(true) })
    return () => { alive = false }
  }, [])

  if (error) return <NotFound />
  return (
    // Dra fingeren mot høyre for å gå tilbake til forsiden.
    <div className="shell" data-ch="exphil" {...swipeHandlers(swipe, undefined, () => { location.hash = '#/' })}>
      <nav className="tabs">
        <a href="#/">← Alle kapitler</a>
        <BugButton className="push" />
        <CalcButton />
      </nav>
      <div className="chapter-head has-banner" style={{ '--banner': `url(${base}banner.webp)` } as CSSProperties}>
        <span className="ch-icon lg exphil-mark" aria-hidden>Φ</span>
        <div>
          <span className="chapter-label">Eksamensforberedelse</span>
          <h1 className="chapter-title">{data?.title ?? 'Exphil'}</h1>
        </div>
      </div>
      {data?.exam && <ExamCountdown exam={data.exam} />}
      {data && (
        <div className="grid">
          {data.parts.map((p, i) => (
            <div key={p.id} className="card split has-banner del-banner" style={{ '--i': i, '--banner': `url(${base}${p.id}.webp)` } as CSSProperties}>
              <div className="card-main">
                <span className="num sm">{i + 1}</span>
                <div className="body">
                  <h2>{p.title}</h2>
                  <p>{p.description}</p>
                </div>
              </div>
              {p.podcasts.length > 0 && <div className="card-pods"><PodButtons topic={asTopic(p)} /></div>}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
