import { useEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import type { Topic } from './types'
import { buildChapters, chapterInfo, type Chapter, type EmptyChapter } from './chapters'
import Achievements from './Achievements'
import DebugBar from './DebugBar'
import { isDebug } from './debug'
import { clearQueries, clearQuery, getOrigin, getQuery, isTopicHash, setOrigin } from './navState'
import { Loader, LoadError } from './Loader'
import Overview from './pages/Overview'
import ChapterPage from './pages/ChapterPage'
import Feed from './pages/Feed'
import Terms from './pages/Terms'
import PodButtons from './PodButtons'
import type { Exam } from './ExamCountdown'
import { MiniPlayer, PlayerProvider, registerPodcastQueues } from './player'
import NotFound from './pages/NotFound'
import ChapterTerms from './pages/ChapterTerms'
import Shuffle from './pages/Shuffle'
import Exphil from './pages/Exphil'
import ExphilTerms from './pages/ExphilTerms'
import ExphilPersons from './pages/ExphilPersons'
import ExphilTimeline from './pages/ExphilTimeline'
import ExphilCards from './pages/ExphilCards'
import ConsentBanner from './ConsentBanner'
import MovedNotice from './MovedNotice'
import WelcomeModal from './WelcomeModal'
import Admin from './pages/Admin'
import { swipeHandlers, type SwipeStart } from './swipe'

const base = import.meta.env.BASE_URL + 'content/'
const SITE = 'IN1020 Hurtigpensum'

/** Forsiden (0), et kapittel (1), og alt dypere som videoer og fagbegreper (2). Brukes til å huske hvor du var i lista. */
const pageOf = (hash: string): { key: string | null; depth: number } => {
  const [, a, b, c] = hash.replace('#', '').split('/')
  if (!a) return { key: 'home', depth: 0 }
  if (a === 'exphil' && b === 'begreper') return { key: 'exphil/begreper', depth: 2 }
  if (a === 'exphil' && b === 'personer') return { key: 'exphil/personer', depth: 2 }
  if (a === 'exphil' && b === 'tidslinje') return { key: 'exphil/tidslinje', depth: 2 }
  if (a === 'exphil' && b === 'flashcards') return { key: 'exphil/flashcards', depth: 2 }
  if (a === 'exphil') return { key: 'exphil', depth: 1 }
  if (a === 'kap' && b && !c) return { key: `kap/${b}`, depth: 1 }
  if (a === 'kap' && b && c === 'begreper') return { key: `kap/${b}/begreper`, depth: 2 }
  return { key: null, depth: 3 }
}

interface Index {
  topics: string[]
  emptyChapters?: EmptyChapter[]
  /** Emnesiden med undervisningsmateriell (vises på forsiden). */
  courseUrl?: string
  /** Kompendium (PDF) per kapittelnummer. */
  compendia?: Record<string, string>
  /** Eksamensdato (vises som nedtelling øverst på forsiden). */
  exam?: Exam
}

async function getJson<T>(url: string): Promise<T> {
  const r = await fetch(url)
  if (!r.ok) throw new Error(`${url}: ${r.status}`)
  return r.json()
}

// Spilleren ligger utenfor sidene, så podkasten fortsetter å spille når du bytter side.
export default function App() {
  const [chapters, setChapters] = useState<Chapter[]>([])
  return (
    <PlayerProvider>
      <AppInner onChapters={setChapters} />
      <Achievements chapters={chapters} />
      <MiniPlayer />
      <ConsentBanner />
      <WelcomeModal />
      <MovedNotice />
    </PlayerProvider>
  )
}

function AppInner({ onChapters }: { onChapters: (c: Chapter[]) => void }) {
  const [topics, setTopics] = useState<Topic[] | null>(null)
  const [empty, setEmpty] = useState<EmptyChapter[]>([])
  const [courseUrl, setCourseUrl] = useState<string | undefined>()
  const [compendia, setCompendia] = useState<Record<string, string>>({})
  const [exam, setExam] = useState<Exam | undefined>()
  const [hash, setHash] = useState(location.hash)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  // Start på et sveip, for å bytte mellom videoer og fagbegreper på mobil.
  const swipe = useRef<SwipeStart | null>(null)

  // Lasteanimasjonen vises minst en kort stund første gang i en økt, så den ikke bare blinker forbi.
  const [minDone, setMinDone] = useState(() => {
    try { return sessionStorage.getItem('loaded') === '1' } catch { return false }
  })
  useEffect(() => {
    if (minDone) return
    const t = window.setTimeout(() => {
      setMinDone(true)
      try { sessionStorage.setItem('loaded', '1') } catch { /* ignore */ }
    }, 1100)
    return () => window.clearTimeout(t)
  }, [])

  // Hvor langt ned du hadde scrollet på forsiden og i kapitlene, så du havner samme sted når du går tilbake.
  const scrollMem = useRef<Record<string, number>>({})
  const lastHash = useRef(location.hash)
  const lastDepth = useRef(pageOf(location.hash).depth)
  useEffect(() => {
    if ('startViewTransition' in document) document.documentElement.classList.add('vt')
    const on = () => {
      const old = pageOf(lastHash.current)
      if (old.key) scrollMem.current[old.key] = window.scrollY
      const prevHash = lastHash.current
      lastHash.current = location.hash
      const next = location.hash
      // Husk hvor du kom fra når du går inn på et delkapittel, så sveip tilbake tar deg dit (for eksempel til søket).
      // Går du mellom sider uten å innom et delkapittel, glemmes gamle søk.
      if (isTopicHash(next) && !isTopicHash(prevHash)) setOrigin(prevHash)
      else if (!isTopicHash(next) && !isTopicHash(prevHash)) clearQueries()
      const vt = (document as Document & { startViewTransition?: (cb: () => void) => unknown }).startViewTransition
      if (vt && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // Sidene glir inn fra høyre når du går dypere og fra venstre når du går tilbake.
        const d = pageOf(next).depth - old.depth
        document.documentElement.dataset.nav = d > 0 ? 'fwd' : d < 0 ? 'back' : 'same'
        vt.call(document, () => { flushSync(() => setHash(next)) })
      } else setHash(next)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  useEffect(() => {
    let alive = true
    getJson<Index>(base + 'index.json')
      .then(async idx => {
        const all = await Promise.all(idx.topics.map(id => getJson<Topic>(`${base}${id}/tema.json`)))
        if (!alive) return
        setEmpty(idx.emptyChapters ?? [])
        setCourseUrl(idx.courseUrl)
        setCompendia(idx.compendia ?? {})
        setExam(idx.exam)
        setTopics(all)
      })
      .catch(() => { if (alive) setError(true) })
    return () => { alive = false }
  }, [attempt])

  const chapters = useMemo(() => (topics ? buildChapters(topics, empty) : []), [topics, empty])
  useEffect(() => { onChapters(chapters) }, [chapters, onChapters])
  // Spilleren trenger rekkefølgen på episodene for å sveipe til neste og forrige.
  useEffect(() => { if (topics) registerPodcastQueues(topics) }, [topics])

  // Sidetittel per side, og start øverst ved sidebytte.
  useEffect(() => {
    if (!topics) return
    const [, a, b, sub] = hash.replace('#', '').split('/')
    let title = SITE
    if (a === 'admin') {
      title = 'Statistikk'
    } else if (a === 'shuffle') {
      title = `Bland videoer · ${SITE}`
    } else if (a === 'exphil') {
      title = b === 'begreper' ? `Fagbegreper i exphil · ${SITE}` : b === 'personer' ? `Personer i exphil · ${SITE}` : b === 'tidslinje' ? `Tidslinje i exphil · ${SITE}` : b === 'flashcards' ? `Flashcards i exphil · ${SITE}` : `Exphil · ${SITE}`
    } else if (a === 'kap') {
      const c = chapters.find(x => x.key === b)
      if (c) title = `${sub === 'begreper' ? 'Fagbegreper i ' : ''}${c.label}${c.title ? ` – ${c.title}` : ''} · ${SITE}`
      else if (b) title = `Siden finnes ikke · ${SITE}`
    } else {
      const t = topics.find(x => x.id === a)
      if (t) title = `${t.title} · ${SITE}`
      else if (a) title = `Siden finnes ikke · ${SITE}`
    }
    document.title = title
    // Beskrivelsen følger siden, så delte lenker og søkemotorer ikke bare ser forsidens tekst.
    let desc: string | undefined
    if (a === 'kap') desc = chapters.find(x => x.key === b)?.title
    else if (a === 'exphil') desc = 'Eksamensforberedelse i filosofi: vite, være og gjøre'
    else if (a !== 'admin' && a !== 'shuffle') desc = topics.find(x => x.id === a)?.description
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      if (!meta.hasAttribute('data-default')) meta.setAttribute('data-default', meta.getAttribute('content') ?? '')
      const base = meta.getAttribute('data-default') ?? ''
      meta.setAttribute('content', desc ? `${title.split(' · ')[0]}: ${desc}. ${base}`.slice(0, 300) : base)
    }
    // Går du ut av en video eller et kapittel, kommer du tilbake dit du var. Ellers starter siden øverst.
    const here = pageOf(hash)
    const back = here.depth < lastDepth.current
    lastDepth.current = here.depth
    lastHash.current = location.hash
    const y = back && here.key ? scrollMem.current[here.key] : undefined
    window.scrollTo(0, y ?? 0)
  }, [hash, topics, chapters])

  if (error) return <LoadError onRetry={() => { setError(false); setAttempt(n => n + 1) }} />
  if (!topics || !minDone) return <Loader />

  // Adresser: #/ (forsiden), #/kap/<n> (ett kapittel), #/kap/<n>/begreper (alle fagbegreper i kapitlet), #/<tema>/<feed|begreper> (ett tema)
  const [, a, b, c] = hash.replace('#', '').split('/')
  if (a === 'kap') {
    const chapter = chapters.find(ch => ch.key === b)
    if (chapter && c === 'begreper') return <ChapterTerms chapter={chapter} />
    if (chapter) return <ChapterPage chapter={chapter} compendiumUrl={compendia[chapter.key]} nextChapter={chapters[chapters.indexOf(chapter) + 1]} />
    return b ? <NotFound /> : <Overview chapters={chapters} courseUrl={courseUrl} exam={exam} />
  }

  // Skjult statistikkside. Finnes bare som lenke (#/admin/<nøkkel>), og nøkkelen sjekkes på serveren.
  if (a === 'admin') return <Admin topics={topics} secret={b ?? ''} />
  if (a === 'shuffle') return <Shuffle topics={topics} root={base} />
  if (a === 'exphil') return b === 'begreper' ? <ExphilTerms /> : b === 'personer' ? <ExphilPersons /> : b === 'tidslinje' ? <ExphilTimeline /> : b === 'flashcards' ? <ExphilCards /> : <Exphil />

  const topic = topics.find(t => t.id === a)
  if (!topic) return a ? <NotFound /> : <Overview chapters={chapters} courseUrl={courseUrl} exam={exam} />

  const info = chapterInfo(topic)
  const chapterHref = `#/kap/${info.key}`

  const view = b
  // #/<tema>/feed/<n>: start på video n (fra 1) i temaet. Brukes av «Fortsett» og delte lenker.
  const startI = view === 'feed' && /^\d{1,3}$/.test(c ?? '') ? Math.min(topic.videos.length, Math.max(1, +c)) - 1 : 0
  // Feeden sveiper bare gjennom temaer i samme kapittel som har videoer.
  const chapterTopics = topics.filter(t => chapterInfo(t).key === info.key && t.videos.length > 0)

  // Når en video fra et annet tema kommer i bildet, oppdaterer vi adressen (uten ny sidelasting)
  // slik at fanene og «tilbake til videoer» følger med.
  const onActive = (activeId: string) => {
    if (location.hash.split('/')[1] === activeId) return
    history.replaceState(null, '', `#/${activeId}/feed`)
    setHash(location.hash)
  }
  // Sveip på mobil, bare inne i et tema (ikke på forsiden eller kapittelsiden). Dra fingeren mot venstre for å gå videre
  // til fagbegrepene. Dra mot høyre for å gå tilbake: fra fagbegrepene til videoene, og fra videoene ut til kapittelet.
  const hasTerms = !!topic.terms?.length
  const swipeProps = swipeHandlers(
    swipe,
    view !== 'begreper' && hasTerms ? () => { location.hash = `#/${topic.id}/begreper` } : undefined,
    () => {
      const k = `topic:${topic.id}`
      if (view === 'begreper' && getQuery(k).trim()) clearQuery(k)
      else location.hash = view === 'begreper' ? `#/${topic.id}/feed` : (getOrigin() ?? chapterHref)
    },
    () => view === 'begreper' && !!getQuery(`topic:${topic.id}`).trim(),
  )

  return (
    <div className="shell topic" {...swipeProps}>
      <nav className="tabs">
        <a href={chapterHref}>← {info.label}</a>
        <a className={!view || view === 'feed' ? 'on' : ''} href={`#/${topic.id}/feed`}>Videoer</a>
        {topic.terms?.length ? (
          <a className={view === 'begreper' ? 'on' : ''} href={`#/${topic.id}/begreper`}>Fagbegreper</a>
        ) : null}
      </nav>
      {isDebug() && <DebugBar topic={topic} chapterKey={info.key} />}
      {topic.podcasts?.length ? (
        <div className="pod-bar">
          <span className="pod-label">Podkast</span>
          <PodButtons topic={topic} compact />
        </div>
      ) : null}
      {view === 'begreper' ? <Terms topic={topic} /> : (
        <Feed
          key={info.key}
          topics={chapterTopics}
          root={base}
          startId={topic.id}
          startI={startI}
          chapter={info.key}
          exitHash={chapterHref}
          onActive={onActive}
        />
      )}
    </div>
  )
}
