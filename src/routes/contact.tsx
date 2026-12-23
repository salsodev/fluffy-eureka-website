import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Photo } from '@/components/Photo'
import { site, whatsappLink } from '@/site.config'
import { pageHead } from '@/lib'

export const Route = createFileRoute('/contact')({
  head: () => pageHead('Contact', 'Talk to the people building DukaOps, on WhatsApp or by email.', '/contact'),
  component: ContactPage,
})

const fieldClass = 'mt-2 block w-full rounded-xl border border-soft/60 bg-white px-4 py-3.5 text-base font-normal text-ink focus:border-cobalt'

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
    <div className="wrap grid gap-14 pt-14 pb-24 lg:grid-cols-[1fr_1.05fr] lg:gap-20 lg:pt-20 lg:pb-32">
      <div className="animate-rise">
        <h1 className="text-display leading-[0.97] tracking-[-0.035em]">Tell us about your store.</h1>
        <p className="mt-6 max-w-lg text-lead text-soft">What do you sell? Who delivers it? What keeps going wrong? We read every message and reply {site.replyTime}.</p>
        <dl className="mt-9 max-w-lg border-t border-line">
          <div className="flex flex-wrap justify-between gap-x-6 border-b border-line py-4"><dt className="text-soft">WhatsApp</dt><dd><a href={whatsappLink()} target="_blank" rel="noreferrer" className="text-link">{site.whatsappDisplay}</a></dd></div>
          <div className="flex flex-wrap justify-between gap-x-6 border-b border-line py-4"><dt className="text-soft">Email</dt><dd><a href={`mailto:${site.email}`} className="text-link">{site.email}</a></dd></div>
        </dl>
        <div className="mt-10 aspect-[16/9] max-w-lg overflow-hidden rounded-3xl"><Photo name="desk" alt="A woman on a phone call at her desk" eager className="object-[50%_35%]" /></div>
      </div>

      <form className="self-start rounded-3xl border border-line bg-white p-6 shadow-[0_40px_80px_-52px_rgb(23_20_47/0.5)] sm:p-10" onSubmit={(event) => event.preventDefault()} noValidate>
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
          <button type="button" className="h-14 rounded-xl bg-cobalt px-7 text-lg font-semibold text-white transition-colors hover:bg-cobalt-dark" onClick={() => { if (ready()) window.open(whatsappLink(text()), '_blank', 'noreferrer') }}>Send on WhatsApp</button>
          <button type="button" className="h-14 rounded-xl border-2 border-ink/20 px-7 text-lg font-semibold transition-colors hover:border-ink" onClick={() => { if (ready()) window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('About DukaOps')}&body=${encodeURIComponent(text())}` }}>Send by email</button>
        </div>
      </form>
    </div>
  )
}
