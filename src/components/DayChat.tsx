import { useEffect, useRef, useState } from 'react'
import { Boxes, Pause, Play, RotateCcw } from 'lucide-react'
import { cn } from '@/lib'
import { Face } from './Face'
import type { FaceName } from './Face'
import { prefersStill } from './motion'

type Line =
  | { kind: 'them'; from: FaceName; name: string; role: string; text: string }
  | { kind: 'you'; text: string }
  | { kind: 'record'; title: string; text: string; state: string; good?: boolean }

interface Moment { time: string; name: string; lines: Array<Line> }

const BISI = { kind: 'them', from: 'bisi', name: 'Bisi', role: 'Call desk' } as const
const SEYI = { kind: 'them', from: 'seyi', name: 'Seyi', role: 'Marketer' } as const
const BLESSING = { kind: 'them', from: 'blessing', name: 'Blessing', role: 'Rider' } as const
const MUSA = { kind: 'them', from: 'musa', name: 'Musa', role: 'Rider' } as const

/** One working day in a store's group chat, with what DukaOps has on record. */
const DAY: Array<Moment> = [
  { time: '8:40 AM', name: 'The customer who won’t pick', lines: [
    { ...BISI, text: 'Good morning. Grace is still not picking her calls.' },
    { kind: 'record', title: 'Grace Okon, ORD-1041', text: 'Called twice. Still on today’s call list.', state: 'No answer' },
    { kind: 'you', text: 'Okay. Try her again after lunch.' },
  ] },
  { time: '11:15 AM', name: 'Whose order was it?', lines: [
    { ...SEYI, text: 'That Ikeja order came from my ad.' },
    { kind: 'record', title: 'Chika Eze, ORD-1042', text: 'Came through the December promo link.', state: 'Counted for Seyi', good: true },
    { kind: 'you', text: 'It did. Well done, Seyi.' },
  ] },
  { time: '2:20 PM', name: 'The delivery nobody can prove', lines: [
    { ...BLESSING, text: 'I have delivered the Yaba parcel.' },
    { kind: 'record', title: 'Yaba parcel, ₦9,500', text: 'No customer code entered yet.', state: 'Out for delivery' },
    { ...BLESSING, text: 'Sorry, she just read me the code. I’ve put it in.' },
    { kind: 'record', title: 'Yaba parcel, ₦9,500', text: 'Code matched at 2:23 PM.', state: 'Delivered', good: true },
  ] },
  { time: '7:05 PM', name: 'The money that comes tomorrow', lines: [
    { ...MUSA, text: 'I’m far from the shop. I’ll bring the money tomorrow morning.' },
    { kind: 'record', title: 'Cash with Musa Bello', text: '5 deliveries, all from today.', state: '₦62,500' },
    { kind: 'you', text: 'No problem. ₦62,500, I can see it here.' },
    { kind: 'you', text: 'Good work today, everyone. Get home safe.' },
  ] },
]

const SCRIPT = DAY.flatMap((moment, at) => moment.lines.map((line, i) => ({ line, at, first: i === 0 })))
const PAUSE = { them: 1500, you: 1300, record: 900 }

/**
 * The day plays out by itself while it is on screen: people type, messages
 * land, the record answers. It can be paused, replayed, or started from any
 * moment, and it stops at the end of the day.
 */
export function DayChat({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const thread = useRef<HTMLDivElement>(null)
  // The whole day is there from the start for anyone without JavaScript.
  const [shown, setShown] = useState(SCRIPT.length)
  const [playing, setPlaying] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  const started = useRef(false)

  useEffect(() => {
    if (!box.current || prefersStill()) return
    setShown(0)
    const watcher = new IntersectionObserver(([entry]) => {
      setOnScreen(entry.isIntersecting)
      if (entry.isIntersecting && !started.current) { started.current = true; setPlaying(true) }
    }, { threshold: 0.35 })
    watcher.observe(box.current)
    return () => watcher.disconnect()
  }, [])

  const next = SCRIPT.at(shown)
  const over = shown >= SCRIPT.length
  const typing = playing && onScreen && !over && next?.line.kind !== 'record'

  useEffect(() => {
    if (!playing || !onScreen || over) return
    const { line, first } = SCRIPT[shown]
    const timer = window.setTimeout(() => setShown((n) => n + 1), PAUSE[line.kind] + (first && shown > 0 ? 900 : 0))
    return () => window.clearTimeout(timer)
  }, [playing, onScreen, over, shown])

  // Keep the newest message in view, inside the thread only.
  useEffect(() => {
    const el = thread.current
    if (el && started.current) el.scrollTo({ top: el.scrollHeight, behavior: prefersStill() ? 'auto' : 'smooth' })
  }, [shown, typing])

  const at = SCRIPT[Math.max(0, Math.min(shown, SCRIPT.length) - 1)].at
  const startFrom = (moment: number) => {
    started.current = true
    setShown(SCRIPT.findIndex((item) => item.at === moment) + 1)
    setPlaying(true)
  }

  return (
    <div ref={box} className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
      <div className="lg:self-center">
        {children}
        <ol className="mt-10 hidden border-t border-line lg:block" aria-label="Moments in the day">
          {DAY.map((moment, index) => (
            <li key={moment.time} className="border-b border-line">
              <button type="button" onClick={() => startFrom(index)} aria-current={index === at ? 'step' : undefined} className={cn('relative flex w-full items-baseline gap-5 py-3.5 text-left transition-colors duration-300', index === at ? 'text-ink' : 'text-soft hover:text-ink')}>
                <span className="w-20 shrink-0 text-base tabular-nums">{moment.time}</span>
                <span className={cn('text-lg', index === at && 'font-semibold')}>{moment.name}</span>
                <span className={cn('absolute -bottom-px left-0 h-0.5 bg-cobalt transition-[width] duration-700 ease-out-soft', index === at ? 'w-full' : 'w-0')} aria-hidden />
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="mx-auto w-full max-w-[34rem] overflow-hidden rounded-3xl border border-line bg-white shadow-[0_40px_80px_-48px_rgb(23_20_47/0.55)]">
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <span className="flex -space-x-2.5" aria-hidden>
            {(['bisi', 'seyi', 'blessing', 'musa'] as const).map((face) => <Face key={face} name={face} className="h-9 w-9 border-2 border-white max-sm:last:hidden" />)}
          </span>
          <span className="min-w-0 leading-tight"><span className="block font-semibold whitespace-nowrap">Your team</span><span className="block text-sm tabular-nums text-soft">{DAY[at].time}</span></span>
          <button type="button" onClick={() => { if (over) startFrom(0); else { started.current = true; setPlaying(!playing) } }} className="ml-auto inline-flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-cobalt hover:bg-fog">
            {over ? <RotateCcw className="h-4 w-4" aria-hidden /> : playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
            {over ? 'Replay' : playing ? 'Pause' : 'Play'}
          </button>
        </div>

        <div ref={thread} tabIndex={0} role="group" aria-label="A day of messages between a store owner and the team" className="h-[30rem] space-y-3 overflow-y-auto overscroll-contain bg-fog px-4 py-5 sm:h-[34rem] sm:px-5">
          {SCRIPT.slice(0, shown).map(({ line, at: moment, first }, index) => (
            <div key={index} className="space-y-3">
              {first && <p className="pt-2 text-center text-sm tabular-nums text-soft">{DAY[moment].time}</p>}
              <Message line={line} />
            </div>
          ))}
          {typing && <Typing you={next?.line.kind === 'you'} />}
        </div>
      </div>
    </div>
  )
}

function Message({ line }: { line: Line }) {
  if (line.kind === 'you') {
    return <p className="ml-auto w-fit max-w-[80%] origin-bottom-right animate-pop rounded-2xl rounded-br-md bg-cobalt px-4 py-2.5 leading-snug text-white"><span className="sr-only">You: </span>{line.text}</p>
  }
  if (line.kind === 'record') {
    return (
      <div className="ml-13 animate-rise rounded-2xl border border-line bg-white p-4 leading-snug [animation-duration:500ms]">
        <p className="flex items-center gap-2 text-sm text-soft"><span className="flex h-5 w-5 items-center justify-center rounded-md bg-cobalt text-white"><Boxes className="h-3 w-3" aria-hidden /></span>On record in DukaOps</p>
        <div className="mt-2.5 flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
          <p><span className="block font-semibold">{line.title}</span><span className="text-[0.9375rem] text-soft">{line.text}</span></p>
          <span className={cn('rounded-lg px-2.5 py-1 text-sm font-semibold whitespace-nowrap', line.good ? 'bg-in-soft text-in' : 'bg-out-soft text-out')}>{line.state}</span>
        </div>
      </div>
    )
  }
  return (
    <div className="flex origin-bottom-left animate-pop items-end gap-3">
      <Face name={line.from} />
      <div className="max-w-[80%] rounded-2xl rounded-bl-md border border-line bg-white px-4 py-2.5 leading-snug">
        <p className="text-sm"><span className="font-semibold">{line.name}</span> <span className="text-soft">{line.role}</span></p>
        <p className="mt-0.5">{line.text}</p>
      </div>
    </div>
  )
}

function Typing({ you }: { you: boolean }) {
  return (
    <p className={cn('flex w-fit gap-1.5 rounded-2xl px-4 py-4', you ? 'ml-auto bg-cobalt/85 text-white' : 'ml-13 border border-line bg-white text-soft')} aria-hidden>
      {[0, 160, 320].map((delay) => <span key={delay} style={{ animationDelay: `${delay}ms` }} className="h-2 w-2 animate-bounce rounded-full bg-current" />)}
    </p>
  )
}
