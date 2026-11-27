import { useMemo, useState, type ReactNode } from 'react'
import { Field, Head, Stat } from './calcparts'

const group = (s: string, n = 4) => s.replace(new RegExp(`\\B(?=(.{${n}})+$)`, 'g'), ' ')

// ---------- Flyttall (IEEE 754) ----------

type Fmt = { bits: number; exp: number; man: number; bias: number; name: string }
const F32: Fmt = { bits: 32, exp: 8, man: 23, bias: 127, name: '32 bit (float)' }
const F64: Fmt = { bits: 64, exp: 11, man: 52, bias: 1023, name: '64 bit (double)' }

/** Tolker teksten som et tall: norsk komma, 1e-3, og ordene NaN og uendelig. null = tomt, 'feil' = ugyldig. */
function parseFloatText(text: string): number | null | 'feil' {
  const t = text.trim().toLowerCase().replace(/\s/g, '').replace(',', '.')
  if (!t) return null
  if (t === 'nan') return NaN
  if (t === 'inf' || t === '+inf' || t === 'uendelig' || t === '∞') return Infinity
  if (t === '-inf' || t === '-uendelig' || t === '-∞') return -Infinity
  if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/.test(t)) return 'feil'
  const x = Number(t)
  return Number.isFinite(x) || /e/.test(t) ? x : 'feil'
}

/** Bitmønsteret til et tall, som ett stort heltall. */
function toBits(x: number, f: Fmt): bigint {
  const dv = new DataView(new ArrayBuffer(8))
  if (f.bits === 32) { dv.setFloat32(0, x); return BigInt(dv.getUint32(0)) }
  dv.setFloat64(0, x)
  return dv.getBigUint64(0)
}
function fromBits(b: bigint, f: Fmt): number {
  const dv = new DataView(new ArrayBuffer(8))
  if (f.bits === 32) { dv.setUint32(0, Number(b)); return dv.getFloat32(0) }
  dv.setBigUint64(0, b)
  return dv.getFloat64(0)
}

function Float() {
  const [fmt, setFmt] = useState<Fmt>(F32)
  const [text, setText] = useState('0,1')
  const [hex, setHex] = useState('')
  const [mode, setMode] = useState<'tall' | 'bit'>('tall')

  const parsed = useMemo(() => parseFloatText(text), [text])
  let bits: bigint | null = null
  let err = ''
  if (mode === 'tall') {
    if (parsed === 'feil') err = 'Skriv et tall som 0,1, -5,75 eller 1e-3.'
    else if (parsed !== null) bits = toBits(parsed, fmt)
  } else {
    const h = hex.trim().replace(/\s/g, '').replace(/^0x/i, '')
    if (h) {
      if (!/^[0-9a-f]+$/i.test(h) || h.length > fmt.bits / 4) err = `Skriv opptil ${fmt.bits / 4} heksadesimale siffer (0–9 og A–F).`
      else bits = BigInt('0x' + h)
    }
  }

  let out: ReactNode = null
  if (bits !== null) {
    const man = bits & ((1n << BigInt(fmt.man)) - 1n)
    const e = Number((bits >> BigInt(fmt.man)) & ((1n << BigInt(fmt.exp)) - 1n))
    const s = Number(bits >> BigInt(fmt.bits - 1)) & 1
    const eMax = (1 << fmt.exp) - 1
    const sBits = String(s)
    const eBits = e.toString(2).padStart(fmt.exp, '0')
    const mBits = man.toString(2).padStart(fmt.man, '0')
    const value = fromBits(bits, fmt)
    const hexOut = bits.toString(16).toUpperCase().padStart(fmt.bits / 4, '0')
    let kind: string
    let real: string
    if (e === eMax) { kind = man === 0n ? 'Uendelig' : 'Not a number (NaN)'; real = '–' }
    else if (e === 0) { kind = man === 0n ? 'Null' : 'Veldig lite tall (subnormalt)'; real = String(1 - fmt.bias) }
    else { kind = 'Vanlig tall'; real = String(e - fmt.bias) }
    const trim = (x: string) => (x.includes('.') ? x.replace(/0+$/, '').replace(/\.$/, '') : x)
    const exact = Number.isFinite(value) ? (fmt.bits === 32 ? String(value) : trim(value.toPrecision(21))).replace('.', ',') : String(value)
    out = (
      <>
        <div className="calc-result">
          <Head
            label={`Slik ligger tallet lagret (${fmt.bits} bit)`}
            help={<>Tre felt: <b>fortegn</b> (1 bit), <b>eksponent</b> ({fmt.exp} bit) og <b>mantisse</b> ({fmt.man} bit). Verdien er (−1)<sup>fortegn</sup> · 1,mantisse · 2<sup>eksponent − {fmt.bias}</sup>. Det ledende ettallet lagres ikke.</>}
          />
          <div className="mono big fl-bits">
            <span className="fl-s" title="Fortegn">{sBits}</span>{' '}
            <span className="fl-e" title="Eksponent">{group(eBits)}</span>{' '}
            <span className="fl-m" title="Mantisse">{group(mBits)}</span>
          </div>
          <div className="fl-legend"><span className="fl-s">fortegn</span><span className="fl-e">eksponent</span><span className="fl-m">mantisse</span></div>
        </div>
        <div className="calc-grid">
          <Stat label="Heksadesimalt" value={hexOut} copy={hexOut} />
          <Stat label="Type" value={kind} />
          <Stat label="Fortegn" value={s === 1 ? 'Negativt' : 'Positivt'} />
          <Stat label={`Eksponent (lagret − ${fmt.bias})`} value={`${e} − ${fmt.bias} = ${real}`} />
          <Stat label="Verdien som faktisk er lagret" value={exact} sub={mode === 'tall' && parsed !== null && parsed !== 'feil' && Number.isFinite(parsed) && value !== parsed ? 'Ikke nøyaktig det du skrev: avrundet til nærmeste tall som finnes.' : undefined} copy={Number.isFinite(value) ? String(value) : undefined} />
        </div>
        {mode === 'tall' && parsed !== null && parsed !== 'feil' && Number.isFinite(parsed) && value !== parsed && (
          <p className="calc-note">Rekken av ettall og nuller etter kommaet i binær går ikke opp. Derfor blir <b>{String(parsed).replace('.', ',')}</b> avrundet, og du får en liten avrundingsfeil.</p>
        )}
      </>
    )
  }

  return (
    <div className="calc-pane">
      <p className="calc-hint">Se hvordan et flyttall ligger i minnet, eller hvilket tall et bitmønster er.</p>
      <div className="calc-seg" role="group" aria-label="Retning">
        <button className={mode === 'tall' ? 'on' : ''} onClick={() => setMode('tall')}>Tall til bit</button>
        <button className={mode === 'bit' ? 'on' : ''} onClick={() => setMode('bit')}>Bit til tall</button>
      </div>
      <div className="calc-seg" role="group" aria-label="Størrelse">
        {[F32, F64].map(f => <button key={f.bits} className={fmt.bits === f.bits ? 'on' : ''} onClick={() => setFmt(f)}>{f.name}</button>)}
      </div>
      {mode === 'tall' ? (
        <Field label="Tall" help="Et desimaltall med komma eller punktum. Du kan også skrive 1e-3 (0,001), NaN eller uendelig.">
          <input className={`calc-input mono${err ? ' bad' : ''}`} value={text} onChange={e => setText(e.target.value)} aria-label="Tall" spellCheck={false} />
        </Field>
      ) : (
        <Field label="Bitmønster som heksadesimalt" help="Heksadesimale siffer (0–9 og A–F). Hvert siffer er fire bit. 3DCCCCCD er 0,1 i 32 bit.">
          <input className={`calc-input mono${err ? ' bad' : ''}`} value={hex} placeholder={fmt.bits === 32 ? '3DCCCCCD' : '3FB999999999999A'} onChange={e => setHex(e.target.value)} aria-label="Heksadesimalt bitmønster" spellCheck={false} autoCapitalize="off" />
        </Field>
      )}
      {err && <p className="calc-err">{err}</p>}
      {out}
    </div>
  )
}

// ---------- Tegn: Unicode, UTF-8 og UTF-16 ----------

const CTRL: Record<number, string> = { 0: 'NUL', 9: 'tabulator', 10: 'linjeskift (LF)', 13: 'vognretur (CR)', 27: 'Escape', 32: 'mellomrom', 127: 'DEL' }

function utf8(cp: number): number[] {
  if (cp < 0x80) return [cp]
  if (cp < 0x800) return [0xc0 | (cp >> 6), 0x80 | (cp & 63)]
  if (cp < 0x10000) return [0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63)]
  return [0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63)]
}
function utf16(cp: number): number[] {
  if (cp < 0x10000) return [cp]
  const c = cp - 0x10000
  return [0xd800 + (c >> 10), 0xdc00 + (c & 0x3ff)]
}
const hex2 = (n: number, w = 2) => n.toString(16).toUpperCase().padStart(w, '0')

function Chars() {
  const [text, setText] = useState('Hæ 😀')
  const t = text.trim()
  // «U+00E6» eller «0x00E6» gir tegnet med den koden.
  const fromCode = /^(u\+|0x)[0-9a-f]{1,6}$/i.test(t) ? parseInt(t.replace(/^(u\+|0x)/i, ''), 16) : null
  const bad = fromCode !== null && (fromCode > 0x10ffff || (fromCode >= 0xd800 && fromCode <= 0xdfff))
  const cps = bad ? [] : fromCode !== null ? [fromCode] : Array.from(text).map(c => c.codePointAt(0)!)
  const shown = cps.slice(0, 12)
  const total = cps.reduce((n, cp) => n + utf8(cp).length, 0)

  return (
    <div className="calc-pane">
      <p className="calc-hint">Skriv et tegn eller en tekst. Eller skriv en kode som U+00E6, så får du tegnet.</p>
      <Field label="Tegn" help="Hvert tegn har et kodepunkt i Unicode, skrevet U+ og heksadesimalt. UTF-8 bruker 1 til 4 byte per tegn, UTF-16 bruker 2 eller 4.">
        <input className={`calc-input${bad ? ' bad' : ''}`} value={text} onChange={e => setText(e.target.value)} aria-label="Tegn" spellCheck={false} autoCapitalize="off" autoCorrect="off" />
      </Field>
      {bad && <p className="calc-err">Det er ikke et gyldig kodepunkt. Området går til U+10FFFF, og U+D800 til U+DFFF er forbudt alene.</p>}
      {shown.length > 0 && (
        <>
          <div className="calc-scroll">
            <table className="calc-table chars">
              <thead><tr><th>Tegn</th><th>Kodepunkt</th><th>UTF-8 (byte)</th><th>UTF-16</th></tr></thead>
              <tbody>
                {shown.map((cp, i) => {
                  const u8 = utf8(cp), u16 = utf16(cp)
                  const ch = CTRL[cp] ?? (cp < 32 ? 'kontrolltegn' : String.fromCodePoint(cp))
                  return (
                    <tr key={i}>
                      <td className={CTRL[cp] || cp < 32 ? 'small' : 'glyph'}>{ch}</td>
                      <td className="mono">U+{hex2(cp, 4)}<br /><span className="dim">{cp}</span></td>
                      <td className="mono">{u8.map(b => hex2(b)).join(' ')}<br /><span className="dim">{u8.map(b => b.toString(2).padStart(8, '0')).join(' ')}</span></td>
                      <td className="mono">{u16.map(b => hex2(b, 4)).join(' ')}{u16.length === 2 && <><br /><span className="dim">surrogatpar</span></>}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          {cps.length > shown.length && <p className="calc-note">Viser de {shown.length} første av {cps.length} tegn.</p>}
          <p className="calc-note">
            Til sammen <b>{cps.length} {cps.length === 1 ? 'tegn' : 'tegn'}</b> og <b>{total} byte</b> i UTF-8.
            {cps.some(c => c > 127) && ' Tegn over 127 trenger mer enn én byte, så lengden i byte er ikke lik lengden i tegn.'}
            {cps.every(c => c < 128) && ' Alle tegnene er vanlig ASCII, så hvert er én byte.'}
          </p>
        </>
      )}
    </div>
  )
}

export { Float, Chars }
