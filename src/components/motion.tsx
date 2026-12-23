import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode, RefObject } from 'react'
import { cn } from '@/lib'

export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** True once the element has come into view (and stays true). */
export function useSeen<T extends Element>(amount = 0.25): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen(true); watcher.disconnect() }
    }, { threshold: amount })
    watcher.observe(ref.current)
    return () => watcher.disconnect()
  }, [amount])
  return [ref, seen]
}

/** Lets a piece arrive once as it scrolls into view. */
export function Reveal({ from = 'below', delay = 0, className, children }: { from?: 'below' | 'left' | 'right'; delay?: number; className?: string; children: ReactNode }) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.2)
  return (
    <div ref={ref} data-in={seen} style={{ '--delay': `${delay}ms` } as CSSProperties} className={cn('reveal', from === 'left' && 'reveal-left', from === 'right' && 'reveal-right', className)}>
      {children}
    </div>
  )
}

/** Naira that counts up the first time it is seen. */
export function CountUp({ to, className }: { to: number; className?: string }) {
  const [ref, seen] = useSeen<HTMLSpanElement>(0.6)
  const [value, setValue] = useState(to)
  useEffect(() => {
    if (!seen || prefersStill()) return
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1300)
      setValue(Math.round((to * (1 - (1 - t) ** 4)) / 500) * 500)
      if (t < 1) frame = requestAnimationFrame(tick)
      else setValue(to)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [seen, to])
  return <span ref={ref} className={cn('tabular-nums', className)}>₦{value.toLocaleString('en-NG')}</span>
}
