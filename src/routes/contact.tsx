import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { site, whatsappLink } from '@/site.config'
import { pageHead } from '@/lib'

export const Route = createFileRoute('/contact')({
  head: () => pageHead('Contact', 'Talk to the people building DukaOps, on WhatsApp or by email.', '/contact'),
  component: ContactPage,
})

const fieldClass = 'mt-2 block w-full rounded-md border border-slate/60 bg-white px-3.5 py-3 text-base font-normal text-ink placeholder:text-slate focus:border-brand'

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
    <div className="wrap grid gap-14 pt-16 pb-24 lg:grid-cols-[1fr_1.05fr] lg:gap-20 lg:pt-24 lg:pb-32">
      <div>
        <h1 className="text-display leading-[1.04] tracking-[-0.03em]">Talk to our team.</h1>
        <p className="mt-6 max-w-lg text-lead text-slate">Ask about joining the pilot, or tell us how your store works today and we will show you how DukaOps fits. We reply {site.replyTime}.</p>
        <dl className="mt-10 max-w-lg divide-y divide-line border-y border-line">
          <div className="flex flex-wrap justify-between gap-x-6 py-4"><dt className="text-slate">WhatsApp</dt><dd><a href={whatsappLink()} target="_blank" rel="noreferrer" className="text-link">{site.whatsappDisplay}</a></dd></div>
          <div className="flex flex-wrap justify-between gap-x-6 py-4"><dt className="text-slate">Email</dt><dd><a href={`mailto:${site.email}`} className="text-link">{site.email}</a></dd></div>
        </dl>
      </div>

      <form className="rounded-lg border border-line p-6 sm:p-9" onSubmit={(event) => event.preventDefault()} noValidate>
        <h2 className="text-2xl tracking-tight">Send a message</h2>
        <p className="mt-2 text-slate">Your message opens in WhatsApp or your email app, ready to send.</p>
        <div className="mt-7 space-y-5">
          <label className="block font-medium">Your name
            <input className={fieldClass} value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" aria-describedby={problem ? 'contact-problem' : undefined} />
          </label>
          <label className="block font-medium">Store name <span className="font-normal text-slate">(optional)</span>
            <input className={fieldClass} value={business} onChange={(event) => setBusiness(event.target.value)} autoComplete="organization" />
          </label>
          <label className="block font-medium">Message
            <textarea className={`${fieldClass} min-h-36 resize-y`} value={message} onChange={(event) => setMessage(event.target.value)} aria-describedby={problem ? 'contact-problem' : undefined} />
          </label>
        </div>
        {problem && <p id="contact-problem" className="mt-5 font-medium text-[#b42318]" role="alert">{problem}</p>}
        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" className="h-12 rounded-md bg-brand px-6 font-semibold text-white hover:bg-brand-dark" onClick={() => { if (ready()) window.open(whatsappLink(text()), '_blank', 'noreferrer') }}>Send on WhatsApp</button>
          <button type="button" className="h-12 rounded-md border border-line px-6 font-semibold hover:border-slate" onClick={() => { if (ready()) window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('About DukaOps')}&body=${encodeURIComponent(text())}` }}>Send by email</button>
        </div>
      </form>
    </div>
  )
}
