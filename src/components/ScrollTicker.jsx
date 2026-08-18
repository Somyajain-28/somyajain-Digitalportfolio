import { useEffect, useState } from 'react'
import './ScrollTicker.css'

/**
 * Signature element: a thin "NAV line" fixed to the top of the viewport.
 * As the visitor scrolls through the page, it fills like a fund's NAV
 * chart ticking upward — a small, quiet nod to the subject matter
 * (fund analytics) rather than a generic progress bar.
 */
export default function ScrollTicker() {
  const [pct, setPct] = useState(0)

  useEffect(() => {
    function onScroll() {
      const h = document.documentElement
      const scrollable = h.scrollHeight - h.clientHeight
      const p = scrollable > 0 ? (h.scrollTop / scrollable) * 100 : 0
      setPct(p)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // A number that reads like a NAV ticking up as you move through the page
  const nav = (100 + pct * 1.482).toFixed(2)

  return (
    <div className="scroll-ticker" aria-hidden="true">
      <div className="scroll-ticker__track">
        <div className="scroll-ticker__fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="scroll-ticker__readout">
        <span className="mono-tag">NAV {nav}</span>
      </div>
    </div>
  )
}
