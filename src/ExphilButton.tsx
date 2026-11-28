/** Egen rad under søkefeltet, så søkefeltet beholder hele bredden. Fører til exphil-siden. */
export default function ExphilButton({ className = '' }: { className?: string }) {
  return (
    <a className={`exphil-link ${className}`.trim()} href="#/exphil" aria-label="Exphil: eksamensforberedelse i filosofi">
      <span className="exphil-phi" aria-hidden>Φ</span>
      <span className="exphil-name"><strong>Exphil</strong><small>Eksamensforberedelse i filosofi</small></span>
      <span className="chev" aria-hidden>›</span>
    </a>
  )
}
