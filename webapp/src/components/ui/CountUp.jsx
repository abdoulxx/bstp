import { useEffect, useRef, useState } from 'react'

const formatSpaced = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

/**
 * Animates a numeric count-up on mount. Non-integer / composite values
 * (e.g. "3/4", "62%", "4,2 M") are rendered as-is, unanimated.
 */
export default function CountUp({ value, className }) {
  const isPlainInt = typeof value === 'number' || /^\d+$/.test(String(value))
  const [display, setDisplay] = useState(isPlainInt ? 0 : value)
  const raf = useRef(null)

  useEffect(() => {
    if (!isPlainInt) {
      setDisplay(value)
      return
    }
    const target = parseInt(value, 10)
    const duration = 900
    const t0 = performance.now()
    const step = (t) => {
      const p = Math.min(1, (t - t0) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(Math.round(target * eased))
      if (p < 1) raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  return <span className={className}>{isPlainInt ? formatSpaced(display) : display}</span>
}
