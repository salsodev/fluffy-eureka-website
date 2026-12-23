import { useState } from 'react'
import type { FormEvent } from 'react'
import { Check, MapPin } from 'lucide-react'
import { cn } from '@/lib'

const CODE = '4827'
const STAGES = ['To pack', 'Packing', 'Out for delivery', 'Done']

/** The rider's page in a phone browser: the customer's code closes the delivery. */
export function DeliveryCode() {
  const [code, setCode] = useState('')
  const [problem, setProblem] = useState('')
  const [done, setDone] = useState(false)
  const at = done ? 3 : 2

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (code === CODE) { setDone(true); setProblem('') }
    else setProblem(code.length < 4 ? 'Ask the customer for their 4-digit code.' : 'That code doesn’t match this parcel.')
  }

  return (
    <div role="group" aria-label="Try a delivery, with an example parcel">
      <div className="grid items-center gap-5 sm:grid-cols-[1fr_1.35fr] sm:gap-6">
        <div className="rounded-3xl rounded-bl-md bg-white p-5 text-ink sm:self-end">
          <p className="text-sm text-soft">Chika’s delivery message</p>
          <p className="mt-2 leading-snug">Your order is on its way. Give the rider this code when you have your parcel.</p>
          <p className="mt-3 font-display text-5xl font-bold tracking-[0.12em] tabular-nums">{CODE}</p>
        </div>

        <div className="rounded-[2.5rem] border-[10px] border-ink bg-white p-5 text-ink shadow-[0_50px_80px_-40px_rgb(23_20_47/0.8)] sm:p-6">
          <p className="text-sm text-soft">Deliver to</p>
          <h3 className="mt-0.5 text-2xl">Chika Eze</h3>
          <p className="mt-1 flex items-center gap-1.5 text-soft"><MapPin className="h-4 w-4 shrink-0" aria-hidden />12 Allen Avenue, Ikeja</p>
          <p className="mt-4 flex items-baseline justify-between rounded-xl bg-fog px-4 py-3"><span>Collect</span><span className="font-display text-2xl font-bold tabular-nums">₦11,500</span></p>
          {done ? (
            <div role="status" className="mt-5 flex min-h-[10.75rem] flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 animate-pop items-center justify-center rounded-full bg-in-soft text-in"><Check className="h-7 w-7" strokeWidth={3} aria-hidden /></span>
              <p className="mt-3 text-lg font-semibold">Delivered. Thank you.</p>
              <button type="button" onClick={() => { setDone(false); setCode('') }} className="mt-1 h-11 rounded-xl px-4 font-semibold text-cobalt hover:bg-fog">Try it again</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="mt-5 min-h-[10.75rem]">
              <label htmlFor="try-code" className="text-sm font-semibold">Customer’s delivery code</label>
              <input id="try-code" inputMode="numeric" autoComplete="off" maxLength={4} value={code} placeholder="0000" aria-invalid={Boolean(problem)} aria-describedby={problem ? 'try-code-problem' : undefined}
                onChange={(event) => { setCode(event.target.value.replace(/\D/g, '')); setProblem('') }}
                className={cn('mt-2 block h-14 w-full rounded-xl border-2 text-center text-2xl font-semibold tracking-[0.4em] tabular-nums placeholder:text-soft/40', problem ? 'border-[#a3200d]' : 'border-line focus:border-cobalt')} />
              {problem && <p id="try-code-problem" role="alert" className="mt-2 text-sm font-medium text-[#a3200d]">{problem}</p>}
              <button type="submit" className="mt-3 h-13 w-full rounded-xl bg-cobalt text-lg font-semibold text-white transition-[background-color,transform] hover:bg-cobalt-dark active:scale-[0.98]">Confirm delivered</button>
            </form>
          )}
        </div>
      </div>

      <ol className="mt-10 grid grid-cols-4 gap-2" aria-label="Where the parcel is">
        {STAGES.map((stage, index) => (
          <li key={stage} aria-current={index === at ? 'step' : undefined}>
            <span className={cn('block h-1.5 rounded-full transition-colors duration-500', index <= at ? 'bg-marigold' : 'bg-white/25')} />
            <span className={cn('mt-2.5 block text-sm leading-tight sm:text-base', index === at ? 'font-semibold' : 'text-white/75')}>{stage}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
