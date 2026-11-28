import { useEffect, useState } from 'react'

export interface Exam {
  /** Lokal tid, f.eks. 2026-12-16T15:00 */
  date: string
  label?: string
  /** Side med tid og sted. */
  url?: string
}

const DAY = 24 * 60 * 60 * 1000

/** Hele kalenderdøgn fra i dag til eksamensdagen (0 = i dag). */
export function daysUntil(exam: Date, now = new Date()): number {
  const a = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const b = new Date(exam.getFullYear(), exam.getMonth(), exam.getDate()).getTime()
  return Math.round((b - a) / DAY)
}

const HOUR = 60 * 60 * 1000

export default function ExamCountdown({ exam }: { exam: Exam }) {
  // Tiden går: oppdateres hvert minutt, så timene teller ned mens siden står åpen.
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 60 * 1000)
    return () => window.clearInterval(t)
  }, [])

  const when = new Date(exam.date)
  if (Number.isNaN(when.getTime())) return null
  const days = daysUntil(when, now)
  if (days < 0) return null // eksamen er over

  const date = when.toLocaleDateString('nb-NO', { day: 'numeric', month: 'long', year: 'numeric' })
  const time = when.toLocaleTimeString('nb-NO', { hour: '2-digit', minute: '2-digit' }).replace('.', ':')

  // Under 100 timer igjen: timene står først, og dagene i parentes under. Siste timen telles i minutter.
  const left = when.getTime() - now.getTime()
  const inHours = left > 0 && left < 100 * HOUR
  const hours = Math.floor(left / HOUR)
  const minutes = Math.max(1, Math.ceil(left / 60000))
  const lastHour = inHours && hours < 1
  const num = !inHours ? (days === 0 ? 'I dag' : days) : lastHour ? minutes : hours
  const label = !inHours
    ? (days === 0 ? 'Eksamen er i dag' : days === 1 ? 'dag til eksamen' : 'dager til eksamen')
    : lastHour
      ? (minutes === 1 ? 'minutt til eksamen' : 'minutter til eksamen')
      : (hours === 1 ? 'time til eksamen' : 'timer til eksamen')

  return (
    <section className="exam" aria-label="Nedtelling til eksamen">
      <div className="exam-num" aria-hidden>{num}</div>
      <div className="exam-text">
        <strong>{label}</strong>
        {inHours && !lastHour && <small className="exam-days">({days === 0 ? 'i dag' : `${days} ${days === 1 ? 'dag' : 'dager'}`})</small>}
        <small>
          {date} kl. {time}
          {exam.url && <> · <a href={exam.url} target="_blank" rel="noreferrer">Tid og sted</a></>}
        </small>
      </div>
    </section>
  )
}
