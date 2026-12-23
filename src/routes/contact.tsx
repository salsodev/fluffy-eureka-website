import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Photo } from '@/components/Photo'
import { site, whatsappLink } from '@/site.config'
import { pageHead } from '@/lib'

export const Route = createFileRoute('/contact')({
  head: () => pageHead('Contact', 'Talk to the people building DukaOps, on WhatsApp or by email.', '/contact'),
  component: ContactPage,
})

const fieldClass = 'mt-2 block w-full rounded-2xl border-2 border-soft/50 bg-white px-4 py-3.5 text-base font-normal text-ink focus:border-cobalt'

function ContactPage() {
  const [name, setName] = useState('')
  const [business, setBusiness] = useState('')
  const [message, setMessage] = useState('')
  const [problem, setProblem] = useState('')

  const text = () => [
    `Hi DukaOps, I'm ${name.trim()}${business.trim() ? ` from ${business.trim()}` : ''}.`,
    message.trim(),
  ].join('\n\n')

  const ready = () => {
    if (!name.trim() || !message.trim()) {
      setProblem('Enter your name and a message before sending.')
      return false
    }
    setProblem('')
    return true
  }

  return (
    <div className="mx-auto grid max-w-[92rem] gap-3 px-3 pb-3 sm:gap-5 sm:px-5 sm:pb-5 lg:grid-cols-2">
      <div className="flex animate-rise flex-col overflow-hidden rounded-[2rem] bg-peach">
        <div className="px-6 pt-14 sm:px-12 lg:px-16 lg:pt-20">
          <h1 className="text-display leading-[0.95] tracking-[-0.035em]">Tell us about your store.</h1>
          <p className="mt-6 max-w-lg text-lead text-ink/80">What do you sell? Who delivers it? What keeps going wrong? We read every message and reply {site.replyTime}.</p>
          <p className="mt-8 text-lg font-semibold"><a href={whatsappLink()} target="_blank" rel="noreferrer" className="underline decoration-2 underline-offset-4 hover:text-cobalt">WhatsApp {site.whatsappDisplay}</a></p>
          <p className="mt-2 text-lg font-semibold"><a href={`mailto:${site.email}`} className="underline decoration-2 underline-offset-4 hover:text-cobalt">{site.email}</a></p>
        </div>
        <div className="mt-12 min-h-80 flex-1 px-3 pb-3 lg:relative lg:min-h-96"><Photo name="desk" alt="A woman on a phone call at her desk" eager className="max-h-96 rounded-[1.5rem] object-[60%_30%] lg:absolute lg:inset-x-3 lg:bottom-3 lg:h-[calc(100%-0.75rem)] lg:max-h-none lg:w-[calc(100%-1.5rem)]" /></div>
      </div>

      <form className="rounded-[2rem] bg-sky px-6 py-12 sm:px-12 lg:px-16 lg:py-20" onSubmit={(event) => event.preventDefault()} noValidate>
        <h2 className="text-4xl tracking-tight">Send a message</h2>
        <p className="mt-2 text-soft">Your message opens in WhatsApp or your email app, ready to send.</p>
        <div className="mt-7 space-y-5">
          <label className="block font-semibold">Your name
            <input className={fieldClass} value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" aria-describedby={problem ? 'contact-problem' : undefined} />
          </label>
          <label className="block font-semibold">Store name <span className="font-normal text-soft">(optional)</span>
            <input className={fieldClass} value={business} onChange={(event) => setBusiness(event.target.value)} autoComplete="organization" />
          </label>
          <label className="block font-semibold">Message
            <textarea className={`${fieldClass} min-h-36 resize-y`} value={message} onChange={(event) => setMessage(event.target.value)} aria-describedby={problem ? 'contact-problem' : undefined} />
          </label>
        </div>
        {problem && <p id="contact-problem" className="mt-5 font-medium text-[#a3200d]" role="alert">{problem}</p>}
        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" className="h-14 rounded-full bg-cobalt px-7 text-lg font-semibold text-white transition-colors hover:bg-cobalt-dark" onClick={() => { if (ready()) window.open(whatsappLink(text()), '_blank', 'noreferrer') }}>Send on WhatsApp</button>
          <button type="button" className="h-14 rounded-full border-2 border-ink/20 px-7 text-lg font-semibold transition-colors hover:border-ink" onClick={() => { if (ready()) window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('About DukaOps')}&body=${encodeURIComponent(text())}` }}>Send by email</button>
        </div>
      </form>
    </div>
  )
}
