import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Mail, MessageCircle } from 'lucide-react'
import { site, whatsappLink } from '@/site.config'
import { pageHead } from '@/lib'

export const Route = createFileRoute('/contact')({
  head: () => pageHead('Contact', 'Talk to the people building DukaOps, on WhatsApp or by email.', '/contact'),
  component: ContactPage,
})

const fieldClass = 'mt-2 block w-full rounded-md border-2 border-rule bg-white px-4 py-3 text-lg text-ink placeholder:text-ink/40 focus:border-ballpoint focus:outline-none'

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
      setProblem('Add your name and your message first.')
      return false
    }
    setProblem('')
    return true
  }

  return (
    <div className="mx-auto max-w-6xl px-5 pt-14 pb-24 sm:px-8 lg:pt-20">
      <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h1 className="text-step-5 leading-none font-black tracking-tight sm:text-step-6">Talk to a person.</h1>
          <p className="mt-7 max-w-[44ch] text-step-1 leading-relaxed text-ink/75">
            Ask about the pilot, tell us how your store works, or tell us what’s getting in your way. We reply {site.replyTime}.
          </p>
          <ul className="mt-10 space-y-5 text-lg">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 font-semibold hover:text-ballpoint">
                <MessageCircle className="h-6 w-6 text-ballpoint" aria-hidden />WhatsApp {site.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 font-semibold hover:text-ballpoint">
                <Mail className="h-6 w-6 text-ballpoint" aria-hidden />{site.email}
              </a>
            </li>
          </ul>
        </div>

        <form className="rounded-sm border-2 border-ink bg-white p-6 sm:p-10" onSubmit={(event) => event.preventDefault()} noValidate>
          <h2 className="text-step-2 font-bold">Write us a note</h2>
          <p className="mt-2 text-ink/70">It opens in WhatsApp or your email app, ready to send.</p>
          <div className="mt-8 space-y-6">
            <label className="block text-lg font-semibold">
              Your name
              <input className={fieldClass} value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
            </label>
            <label className="block text-lg font-semibold">
              Your store <span className="font-normal text-ink/60">(optional)</span>
              <input className={fieldClass} value={business} onChange={(event) => setBusiness(event.target.value)} autoComplete="organization" />
            </label>
            <label className="block text-lg font-semibold">
              Your message
              <textarea className={`${fieldClass} min-h-36 resize-y`} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="What do you sell, and how do you deliver today?" />
            </label>
          </div>
          {problem && <p className="mt-5 font-semibold text-stamp" role="alert">{problem}</p>}
          <div className="mt-8 flex flex-wrap gap-4">
            <button type="button" className="inline-flex h-13 items-center gap-2 rounded-md bg-ballpoint px-6 text-lg font-bold text-white hover:bg-ballpoint-dark" onClick={() => { if (ready()) window.open(whatsappLink(text()), '_blank', 'noreferrer') }}>
              <MessageCircle className="h-5 w-5" aria-hidden />Send on WhatsApp
            </button>
            <button type="button" className="inline-flex h-13 items-center gap-2 rounded-md border-2 border-ink px-6 text-lg font-bold hover:bg-ink hover:text-white" onClick={() => { if (ready()) window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('About DukaOps')}&body=${encodeURIComponent(text())}` }}>
              <Mail className="h-5 w-5" aria-hidden />Send by email
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
