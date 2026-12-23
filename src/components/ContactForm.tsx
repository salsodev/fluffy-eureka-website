import { useRef, useState } from 'react'
import { cn } from '@/lib'
import { site, whatsappLink } from '@/site.config'

const TOPICS = ['Getting started', 'Riders and cash', 'Stock', 'Marketers and ads', 'Connecting my online store', 'Something else']
const field = 'mt-2 block w-full rounded-xl border-2 bg-fog px-4 text-base font-normal transition-colors placeholder:text-soft/80 hover:border-soft/40 focus:border-cobalt focus:bg-white focus:outline-none'

/** Writes the message, then opens WhatsApp or the visitor's email app with it. Nothing is sent from here. */
export function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0])
  const [name, setName] = useState('')
  const [store, setStore] = useState('')
  const [more, setMore] = useState('')
  const [problem, setProblem] = useState(false)
  const nameBox = useRef<HTMLInputElement>(null)

  const text = [`Hi DukaOps, I’m ${name.trim()}${store.trim() ? `. I sell ${store.trim()}` : ''}.`, `About: ${topic}`, more.trim()].filter(Boolean).join('\n\n')
  const send = (go: () => void) => {
    if (!name.trim()) { setProblem(true); nameBox.current?.focus(); return }
    go()
  }

  return (
    <form noValidate onSubmit={(event) => { event.preventDefault(); send(() => window.open(whatsappLink(text), '_blank', 'noreferrer')) }} className="rounded-3xl bg-white p-5 text-ink sm:p-10">
      <fieldset>
        <legend className="font-display text-2xl font-bold tracking-tight sm:text-3xl">What can we help with?</legend>
        <div className="mt-5 flex flex-wrap gap-2">
          {TOPICS.map((item) => (
            <label key={item} className={cn('flex h-11 cursor-pointer items-center rounded-xl border-2 px-4 text-[0.9375rem] font-medium transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-cobalt', item === topic ? 'border-cobalt bg-cobalt text-white' : 'border-line hover:border-soft')}>
              <input type="radio" name="topic" value={item} checked={item === topic} onChange={() => setTopic(item)} className="sr-only" />{item}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <label className="block font-semibold">Your name
          <input ref={nameBox} value={name} maxLength={60} autoComplete="name" aria-invalid={problem} aria-describedby={problem ? 'name-problem' : undefined} onChange={(event) => { setName(event.target.value); setProblem(false) }} className={cn(field, 'h-14', problem ? 'border-[#a3200d]' : 'border-transparent')} />
          {problem && <span id="name-problem" role="alert" className="mt-2 block text-sm font-medium text-[#a3200d]">Add your name so we know who we’re talking to.</span>}
        </label>
        <label className="block font-semibold">What you sell <span className="font-normal text-soft">(optional)</span>
          <input value={store} maxLength={80} onChange={(event) => setStore(event.target.value)} placeholder="Shoes and bags, in Lagos" className={cn(field, 'h-14 border-transparent')} />
        </label>
        <label className="block font-semibold sm:col-span-2">Your message <span className="font-normal text-soft">(optional)</span>
          <textarea value={more} maxLength={1000} onChange={(event) => setMore(event.target.value)} placeholder="What keeps going wrong? How many orders do you get in a week?" className={cn(field, 'min-h-32 resize-y border-transparent py-3.5')} />
        </label>
      </div>
      <div className="mt-7 grid gap-3 sm:grid-cols-[1.4fr_1fr]">
        <button type="submit" className="h-15 rounded-xl bg-cobalt px-6 text-lg font-semibold text-white transition-[background-color,transform] hover:bg-cobalt-dark active:scale-[0.98]">Send on WhatsApp</button>
        <button type="button" onClick={() => send(() => { window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('About DukaOps')}&body=${encodeURIComponent(text)}` })} className="h-15 rounded-xl border-2 border-ink/15 px-6 text-lg font-semibold transition-colors hover:border-ink">Send by email</button>
      </div>
      <p className="mt-4 text-[0.9375rem] text-soft">Your app opens with the message written. You press send.</p>
    </form>
  )
}
