/** Liten knapp til exphil-siden. Står i verktøyraden på forsiden, ved siden av bland og kalkulator. */
export default function ExphilButton({ className = '' }: { className?: string }) {
  return (
    <a
      className={`theme-toggle exphil-toggle ${className}`.trim()} href="#/exphil"
      aria-label="Exphil: eksamensforberedelse i filosofi" title="Exphil"
    >
      <span aria-hidden>Φ</span><span className="exphil-label">Exphil</span>
    </a>
  )
}
