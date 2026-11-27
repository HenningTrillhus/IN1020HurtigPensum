import { useEffect, type RefObject } from 'react'

/**
 * Låser siden bak et åpent vindu (kalkulator, fremdrift). Å sette overflow: hidden på siden holder ikke på telefon:
 * har vinduet ikke noe å rulle, ruller fingeren siden bak i stedet. Derfor stoppes rullingen her, bortsett fra inne i
 * deler av vinduet som faktisk kan rulle i den retningen du drar (for eksempel lista med faner eller selve innholdet).
 */
export function useScrollLock(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const html = document.documentElement
    html.classList.add('scroll-locked')

    // Nærmeste forelder (opp til vinduet) som kan rulle i retningen, og som har noe å rulle.
    const scrollable = (start: Element | null, vertical: boolean): HTMLElement | null => {
      let el: Element | null = start
      while (el && el !== root.parentElement) {
        if (el instanceof HTMLElement) {
          const cs = getComputedStyle(el)
          const o = vertical ? cs.overflowY : cs.overflowX
          const room = vertical ? el.scrollHeight > el.clientHeight + 1 : el.scrollWidth > el.clientWidth + 1
          if ((o === 'auto' || o === 'scroll') && room) return el
        }
        el = el.parentElement
      }
      return null
    }
    // delta > 0: innholdet skal flytte seg nedover (fingeren drar ned), så det må finnes noe over.
    const canScroll = (el: HTMLElement, vertical: boolean, delta: number) =>
      vertical
        ? (delta > 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1)
        : (delta > 0 ? el.scrollLeft > 0 : el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
    const isField = (t: EventTarget | null) => t instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)

    let sx = 0, sy = 0
    const onStart = (e: TouchEvent) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY }
    const onMove = (e: TouchEvent) => {
      if (isField(e.target) || e.touches.length !== 1) return
      const dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy
      const vertical = Math.abs(dy) >= Math.abs(dx)
      const el = scrollable(e.target as Element, vertical)
      if ((!el || !canScroll(el, vertical, vertical ? dy : dx)) && e.cancelable) e.preventDefault()
    }
    const onWheel = (e: WheelEvent) => {
      const vertical = Math.abs(e.deltaY) >= Math.abs(e.deltaX)
      const el = scrollable(e.target as Element, vertical)
      if (!el || !canScroll(el, vertical, vertical ? -e.deltaY : -e.deltaX)) e.preventDefault()
    }
    root.addEventListener('touchstart', onStart, { passive: true })
    root.addEventListener('touchmove', onMove, { passive: false })
    root.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      root.removeEventListener('touchstart', onStart)
      root.removeEventListener('touchmove', onMove)
      root.removeEventListener('wheel', onWheel)
      html.classList.remove('scroll-locked')
    }
  }, [ref])
}
