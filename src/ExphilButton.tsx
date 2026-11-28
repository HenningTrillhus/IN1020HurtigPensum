/** Egen rad under søkefeltet, så søkefeltet beholder hele bredden. Fører til exphil-siden. */
export default function ExphilButton({ className = '' }: { className?: string }) {
  return (
    <a className={`exphil-link ${className}`.trim()} href="#/exphil" aria-label="Exphil: eksamensforberedelse i filosofi">
      <img className="exphil-icon" src="/chapter-icons/exphil.png" alt="" width={36} height={36} draggable={false} />
      <span className="exphil-name"><strong>Exphil</strong><small>Eksamensforberedelse i filosofi</small></span>
      <span className="chev" aria-hidden>›</span>
    </a>
  )
}
