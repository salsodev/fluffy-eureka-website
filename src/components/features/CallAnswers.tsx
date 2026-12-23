import { useState } from 'react'
import { cn } from '@/lib'

const ANSWERS = [
  { name: 'Confirmed', said: '“Yes, bring it tomorrow after 2.”', order: 'Moves to packing', stock: '2 tees held for Chika', next: 'Pack for delivery' },
  { name: 'No answer', said: 'It rang and rang.', order: 'Stays on the call list', stock: 'Not held yet', next: 'Call again later. This attempt is counted' },
  { name: 'Rejected', said: '“I have changed my mind.”', order: 'Cancelled, with your note', stock: 'Free for the next customer', next: 'No rider leaves the shop' },
]

/** One confirmation call, and what each answer does to the order. */
export function CallAnswers() {
  const [at, setAt] = useState(0)
  const answer = ANSWERS[at]
  return (
    <div role="group" aria-label="Try a confirmation call, with an example order" className="rounded-3xl bg-white p-5 shadow-[0_50px_80px_-60px_rgb(23_20_47/0.7)] sm:p-10">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-1">
        <div><h3 className="text-3xl tracking-tight">Chika Eze</h3><p className="mt-1 text-soft">2 Ankara tees, Ikeja</p></div>
        <p className="font-display text-2xl font-bold tabular-nums">₦11,500</p>
      </div>
      <div className="mt-7 grid grid-cols-3 gap-2" role="group" aria-label="What did the customer say?">
        {ANSWERS.map((item, index) => <button key={item.name} type="button" aria-pressed={index === at} onClick={() => setAt(index)} className={cn('h-14 rounded-xl border-2 text-[0.9375rem] font-semibold transition-colors sm:text-lg', index === at ? 'border-cobalt bg-cobalt text-white' : 'border-line hover:border-soft')}>{item.name}</button>)}
      </div>
      <div aria-live="polite" className="mt-9">
        <div key={answer.name} className="animate-rise [animation-duration:400ms]">
          <p className="min-h-[2.3em] font-display text-3xl leading-[1.15] font-bold tracking-tight text-balance sm:text-4xl">{answer.said}</p>
          <dl className="mt-7 divide-y divide-line border-t border-line">
            {([['The order', answer.order], ['The stock', answer.stock], ['What’s next', answer.next]] as const).map(([name, text]) => (
              <div key={name} className="grid gap-x-6 py-4 sm:grid-cols-[7rem_1fr]"><dt className="text-soft">{name}</dt><dd className="font-semibold">{text}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
