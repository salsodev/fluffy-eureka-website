import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import type { PhotoName } from '@/photos'
import { cn } from '@/lib'
import { Photo } from './Photo'
import { prefersStill } from './motion'

interface Stop { photo: PhotoName; alt: string; title: string; text: string; status: string; tint: string }

/** The people one order passes through, in order. */
const STOPS: Array<Stop> = [
  { photo: 'order', alt: 'A customer smiling at her phone', title: 'Chika sees your ad and orders', text: 'She orders on your form, with delivery already priced for Ikeja. The campaign that brought her gets the credit.', status: '₦11,500 order received', tint: 'bg-sky' },
  { photo: 'call', alt: 'A call agent in a headset, laughing', title: 'Bisi calls to confirm', text: 'She gets a yes, notes “tomorrow after 2”, and the tees are set aside so nobody else can buy them.', status: 'Confirmed for tomorrow', tint: 'bg-peach' },
  { photo: 'pack', alt: 'A man packing a parcel', title: 'Kunle packs it', text: 'He sees exactly what goes in the box, and which of your locations it leaves from.', status: 'Packed, 2 items', tint: 'bg-mint' },
  { photo: 'ride', alt: 'A delivery rider on a motorbike holding a parcel', title: 'Musa takes it out', text: 'The parcel opens in his phone’s browser, so there is no app to install. The ₦11,500 he should collect is on record.', status: 'Out for delivery', tint: 'bg-butter' },
  { photo: 'open', alt: 'A customer smiling as she opens her parcel', title: 'Chika opens the door', text: 'She checks her tees, pays, and gives Musa her four-digit code. The code closes the delivery, not his word.', status: 'Delivered, code matched', tint: 'bg-lilac' },
  { photo: 'owner', alt: 'A store owner smiling at her laptop', title: 'You get your money', text: 'Musa hands in the cash and you tick it off. Take away the ad, the delivery and the goods, and see what you made.', status: '₦11,500 handed in', tint: 'bg-mint' },
]

/**
 * One order passed from person to person. A line draws itself between them
 * as you scroll, and the parcel rides it, going behind each photo and out
 * the other side with the next person.
 */
export function OrderRoute() {
  const box = useRef<HTMLOListElement>(null)
  const line = useRef<SVGPathElement>(null)
  const parcel = useRef<HTMLSpanElement>(null)
  const [path, setPath] = useState('')
  const [reached, setReached] = useState(STOPS.length)

  // The line joins the middles of the photos, wherever the layout puts them.
  useEffect(() => {
    const list = box.current
    if (!list) return
    const measure = () => {
      const frame = list.getBoundingClientRect()
      const at = [...list.querySelectorAll('[data-stop]')].map((node) => {
        const r = node.getBoundingClientRect()
        return { x: r.left - frame.left + r.width / 2, y: r.top - frame.top + r.height / 2 }
      })
      // On a phone the photos are stacked: the line keeps to a lane left of the words.
      const stacked = at.length > 1 && Math.abs(at[0].x - at[1].x) < 40
      if (stacked) for (const p of at) p.x = 26
      setPath(at.map((p, i) => {
        if (i === 0) return `M${p.x} ${p.y}`
        const q = at[i - 1]
        const mid = (p.y + q.y) / 2
        return `C${q.x} ${mid} ${p.x} ${mid} ${p.x} ${p.y}`
      }).join(' '))
    }
    measure()
    const watcher = new ResizeObserver(measure)
    watcher.observe(list)
    return () => watcher.disconnect()
  }, [])

  useEffect(() => {
    const list = box.current
    const route = line.current
    const mover = parcel.current
    if (!path || !list || !route || !mover || prefersStill()) return
    const total = route.getTotalLength()
    const stops = path.split(/[MC]/).filter(Boolean).map((part) => Number(part.trim().split(' ').at(-1)))
    route.style.strokeDasharray = `${total}`
    let frame = 0

    const draw = () => {
      frame = 0
      const target = window.innerHeight * 0.62 - list.getBoundingClientRect().top
      // The line only ever goes down, so find the length at which it reaches the target.
      let low = 0
      let high = total
      for (let i = 0; i < 14; i++) {
        const half = (low + high) / 2
        if (route.getPointAtLength(half).y < target) low = half
        else high = half
      }
      const here = route.getPointAtLength(low)
      route.style.strokeDashoffset = `${total - low}`
      mover.style.transform = `translate(${here.x}px, ${here.y}px)`
      setReached(stops.filter((y) => target >= y - 60).length)
    }
    const request = () => { if (!frame) frame = requestAnimationFrame(draw) }
    draw()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [path])

  return (
    <ol ref={box} className="relative isolate space-y-16 lg:space-y-28">
      <li className="pointer-events-none absolute inset-0 -z-10" role="presentation" aria-hidden>
        <svg className="h-full w-full overflow-visible" fill="none">
          <path d={path} stroke="var(--color-line)" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 16" />
          <path ref={line} d={path} stroke="var(--color-marigold)" strokeWidth="8" strokeLinecap="round" />
        </svg>
        <span ref={parcel} className="absolute top-0 left-0 motion-reduce:hidden">
          <span className="absolute -top-7 -left-7 flex h-14 w-14 rotate-[-8deg] items-center justify-center rounded-xl bg-orange shadow-[0_10px_20px_-6px_rgb(23_20_47/0.5)]">
            <span className="absolute inset-y-0 w-3 bg-white/45" />
          </span>
        </span>
      </li>

      {STOPS.map((stop, index) => {
        const here = index < reached
        const flip = index % 2 === 1
        return (
          <li key={stop.title} className="grid items-center gap-7 lg:grid-cols-2 lg:gap-24">
            <div className={cn('relative w-full max-w-[27rem]', flip ? 'lg:order-2 lg:justify-self-end' : '')}>
              <div data-stop className={cn('aspect-square overflow-hidden rounded-[2rem] transition-transform duration-700 ease-out-soft', stop.tint, here ? 'scale-100' : 'scale-[0.94]')}>
                <Photo name={stop.photo} alt={stop.alt} sizes="(min-width: 64rem) 27rem, 92vw" />
              </div>
              <p className={cn('absolute -bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-white py-2.5 pr-5 pl-2.5 font-semibold shadow-[0_14px_30px_-12px_rgb(23_20_47/0.5)] transition-all duration-500 ease-out-soft', here ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-3 scale-90 opacity-0')}>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cobalt text-white"><Check className="h-4 w-4" strokeWidth={3} aria-hidden /></span>
                {stop.status}
              </p>
            </div>
            <div className={cn('relative max-w-md pt-3 pl-17 lg:p-0', flip && 'lg:justify-self-end')}>
              <h3 className="text-3xl leading-tight tracking-tight sm:text-4xl">{stop.title}</h3>
              <p className="mt-3 text-lead text-soft">{stop.text}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
