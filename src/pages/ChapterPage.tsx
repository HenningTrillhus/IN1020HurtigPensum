import { useRef, type CSSProperties } from 'react'
import { bannerOf, delBannerOf, podBannerOf, startBannerOf, type Chapter } from '../chapters'
import PodButtons from '../PodButtons'
import ChapterSearch from '../ChapterSearch'
import { CalcButton } from '../Calculator'
import Disclaimer from '../Disclaimer'
import BugButton from '../BugButton'
import { ChapterRating } from '../Rating'
import ChapterBadge from '../ChapterBadge'
import { swipeHandlers, type SwipeStart } from '../swipe'
import { clearQuery, getQuery } from '../navState'
import { isSeen, seenIn } from '../storage'
import { CheckIcon, PlayIcon } from '../Icons'

// «6.2 Bryteren …» -> { num: '6.2', text: 'Bryteren …' }
function splitTitle(title: string) {
  const m = /^([A-ZÆØÅ]?\d+(?:\.\d+)*|(?:Nettverk|Sikkerhet)(?: \d+)?)\s+(.*)$/.exec(title)
  return m ? { num: m[1], text: m[2] } : { num: '•', text: title }
}

// Ett kapittel: alle delkapitlene.
export default function ChapterPage({ chapter, compendiumUrl, nextChapter }: { chapter: Chapter; compendiumUrl?: string; nextChapter?: Chapter }) {
  const swipe = useRef<SwipeStart | null>(null)
  const termCount = chapter.topics.reduce((n, t) => n + (t.terms?.length ?? 0), 0)
  const termsHref = `#/kap/${chapter.key}/begreper`
  // «Kom i gang»-knappen: første video du ikke har sett i kapitlet. Skjules når kapitlet ikke har videoer, og når du har sett alle.
  const vids = chapter.topics.flatMap(t => t.videos.map((v, i) => ({ t, i, title: v.title })))
  const seenAny = vids.some(x => isSeen(x.t.id, x.i))
  const next = vids.find(x => !isSeen(x.t.id, x.i))
  return (
    // Dra fingeren mot venstre for å gå til alle fagbegrepene i kapitlet, og mot høyre for å gå tilbake til forsiden.
    <div className="shell" data-ch={chapter.color} {...swipeHandlers(swipe, termCount > 0 ? () => { location.hash = termsHref } : undefined, () => { const k = `kap:${chapter.key}`; if (getQuery(k).trim()) clearQuery(k); else location.hash = '#/' }, () => !!getQuery(`kap:${chapter.key}`).trim())}>
      <nav className="tabs">
        <a href="#/">← Alle kapitler</a>
        <BugButton className="push" />
        <CalcButton />
      </nav>
      <div className={`chapter-head${bannerOf(chapter) ? ' has-banner' : ''}`} style={{ '--banner': bannerOf(chapter) ? `url(${bannerOf(chapter)})` : undefined } as CSSProperties}>
        {chapter.icon && <img className="ch-icon lg" src={chapter.icon} alt="" width={72} height={72} draggable={false} />}
        <div>
          <span className="chapter-label">{chapter.label}</span>
          <h1 className="chapter-title">{chapter.title || chapter.label}</h1>
        </div>
      </div>
      {next && (
        <a className={`start-btn${startBannerOf(chapter) ? ' has-banner' : ''}`} style={{ '--banner': startBannerOf(chapter) ? `url(${startBannerOf(chapter)})` : undefined } as CSSProperties} href={`#/${next.t.id}/feed${next.i > 0 ? `/${next.i + 1}` : ''}`}>
          <span className="start-ic" aria-hidden>
            {next.t.icon && <img src={`/content/${next.t.id}/${next.t.icon}`} alt="" width={48} height={48} draggable={false} />}
            <span className="start-play"><PlayIcon /></span>
          </span>
          <span className="start-txt">
            <strong>{seenAny ? 'Fortsett i kapitlet' : 'Kom i gang'}</strong>
            <small>{seenAny ? 'Neste: ' : 'Start med '}{next.title}</small>
          </span>
          <span className="chev" aria-hidden>›</span>
        </a>
      )}
      <Disclaimer compact compendiumUrl={compendiumUrl} chapterLabel={chapter.n !== null ? chapter.label : undefined} />
      {termCount > 0 && (
        <a className="terms-link" href={termsHref}>
          <span>Fagbegreper</span>
          <small>Alle {termCount} begrepene i kapitlet, A til Å</small>
          <span aria-hidden>›</span>
        </a>
      )}
      {chapter.topics.length > 0 && <ChapterSearch topics={chapter.topics} compendiumUrl={compendiumUrl} />}
      {chapter.topics.length === 0 ? (
        <div className="wip-page">
          <h2>Work in progress</h2>
          <p>Delkapitlene og videoene til dette kapitlet er ikke klare ennå. Kom tilbake senere!</p>
        </div>
      ) : (
        <div className="grid">
          {chapter.topics.map((t, i) => {
            const n = t.videos.length
            const seen = seenIn(t.id, n)
            // Har du sett noen, men ikke alle, hopper kortet rett til første video du ikke har sett.
            const firstNew = seen > 0 && seen < n ? t.videos.findIndex((_, k) => !isSeen(t.id, k)) : 0
            const href = `#/${t.id}/feed${firstNew > 0 ? `/${firstNew + 1}` : ''}`
            const { num, text } = splitTitle(t.title)
            const hasPods = (t.podcasts?.length ?? 0) > 0
            const main = (
              <>
                {t.icon
                  ? <img className="topic-ic" src={`/content/${t.id}/${t.icon}`} alt="" width={56} height={56} loading="lazy" draggable={false} />
                  : <span className="num sm">{num}</span>}
                <div className="body">
                  <h2>{t.icon && <span className="sec-num">{num}</span>}{text}</h2>
                  {t.description && <p>{t.description}</p>}
                  <small>
                    <span>{n} {n === 1 ? 'video' : 'videoer'}</span>
                    {seen > 0 && (
                      <span className={`seen-tag${seen === n ? ' all' : ''}`}>
                        · {seen === n ? <><CheckIcon /> Alle sett</> : `${seen} av ${n} sett`}
                      </span>
                    )}
                    {n === 0 && <span className="badge">Work in progress</span>}
                  </small>
                </div>
                <span className="chev" aria-hidden>›</span>
              </>
            )
            const del = delBannerOf(chapter)
            const style = { '--i': Math.min(i, 10), '--banner': del ? `url(${del})` : undefined } as CSSProperties
            const cls = `card${n === 0 ? ' wip' : ''}${del ? ' has-banner del-banner' : ''}`
            // Kort med podkast: knappene ligger under beskrivelsen og kan ikke ligge inni selve lenken.
            return hasPods ? (
              <div key={t.id} className={`${cls} split`} style={style}>
                <a className="card-main" href={href}>{main}</a>
                <div className="card-pods"><PodButtons topic={t} banner={podBannerOf(chapter)} /></div>
              </div>
            ) : (
              <a key={t.id} className={cls} style={style} href={href}>{main}</a>
            )
          })}
        </div>
      )}
      {chapter.topics.length > 0 && <ChapterBadge chapter={chapter} />}
      {chapter.topics.length > 0 && <ChapterRating chapterKey={chapter.key} topics={chapter.topics} />}
      {nextChapter && (
        <a className="next-chapter" href={`#/kap/${nextChapter.key}`}>
          {nextChapter.icon && <img src={nextChapter.icon} alt="" draggable={false} />}
          <span className="nc-txt">
            <small>Neste kapittel</small>
            <strong>{nextChapter.label}{nextChapter.title ? `: ${nextChapter.title}` : ''}</strong>
          </span>
          <span className="chev" aria-hidden>›</span>
        </a>
      )}
    </div>
  )
}
