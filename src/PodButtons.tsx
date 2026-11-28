import type { CSSProperties } from 'react'
import type { Topic } from './types'
import { fmtTime, trackFor, usePlayer } from './player'
import { PauseIcon, PlayIcon } from './Icons'

/** Rad med podkastikoner for et tema. Trykk for å starte, trykk igjen for å pause. */
export default function PodButtons({ topic, compact = false, banner }: { topic: Topic; compact?: boolean; banner?: string }) {
  const player = usePlayer()
  const list = topic.podcasts ?? []
  if (list.length === 0) return null

  return (
    <div className={`pod-row${compact ? ' compact' : ''}`} role="group" aria-label="Podkaster">
      {list.map(p => {
        const track = trackFor(topic, p)
        const pb = p.banner ? `${import.meta.env.BASE_URL}${p.banner}` : banner
        const current = player.track?.key === track.key
        const playing = current && player.playing
        const pct = current && player.duration > 0 ? (player.time / player.duration) * 100 : 0
        if (!compact) {
          return (
            <button
              key={p.file}
              className={`pod-card${pb ? ' has-banner' : ''}${current ? ' current' : ''}${playing ? ' playing' : ''}`}
              style={pb ? ({ '--banner': `url(${pb})` } as CSSProperties) : undefined}
              onClick={e => { e.preventDefault(); e.stopPropagation(); player.toggle(track) }}
              aria-label={`${playing ? 'Pause' : 'Spill av'} podkast: ${p.title}`}
              aria-pressed={playing}
            >
              <span className="pod-ring" style={{ '--pp': `${pct}%` } as CSSProperties}>
                <span className="pod-img">
                  <img src={track.iconSrc} alt="" draggable={false} />
                  <span className="pod-ov">{playing ? <PauseIcon /> : <PlayIcon />}</span>
                </span>
              </span>
              <span className="pod-body">
                <span className="pod-eyebrow">
                  {playing ? 'Spiller nå' : current ? 'Pauset' : 'Podkast'}
                  {p.duration != null && <span>· {fmtTime(p.duration)}</span>}
                </span>
                {p.description && <span className="pod-text">{p.description}</span>}
              </span>
            </button>
          )
        }
        return (
          <div key={p.file} className="pod-item">
            <button
              className={`pod${current ? ' current' : ''}${playing ? ' playing' : ''}`}
              onClick={e => { e.preventDefault(); e.stopPropagation(); player.toggle(track) }}
              aria-label={`${playing ? 'Pause' : 'Spill av'} podkast: ${p.title}`}
              aria-pressed={playing}
              title={p.title}
            >
              <span className="pod-ring" style={{ '--pp': `${pct}%` } as CSSProperties}>
                <span className="pod-img">
                  <img src={track.iconSrc} alt="" draggable={false} />
                  <span className="pod-ov">{playing ? <PauseIcon /> : <PlayIcon />}</span>
                </span>
              </span>
            </button>
          </div>
        )
      })}
    </div>
  )
}
