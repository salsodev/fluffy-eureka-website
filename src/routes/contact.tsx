import { Link, createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { Check, Copy, Mail, MessageCircle } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { ContactForm } from '@/components/ContactForm'
import { Faq } from '@/components/Faq'
import { Photo } from '@/components/Photo'
import { Heading, Hero } from '@/components/Section'
import { pageHead } from '@/lib'
import { site, whatsappLink } from '@/site.config'

export const Route = createFileRoute('/contact')({
  head: () => pageHead('Contact', 'Talk to the people building DukaOps, on WhatsApp or by email.', '/contact'),
  component: ContactPage,
})

const NEXT = [
  { name: 'You write to us', text: 'A few words about what you sell and what keeps going wrong is plenty.' },
  { name: 'A person replies', text: `Someone who works on DukaOps answers ${site.replyTime}, and may ask how your store runs today.` },
  { name: 'You try it with your orders', text: 'If it suits you, create your store for free and keep us on the chat while you set it up.' },
]

const QUESTIONS = [
  { question: 'What does it cost?', answer: <>Nothing during the pilot, with every feature included. <Link to="/pricing" className="text-link">See pricing</Link></> },
  { question: 'Can it do what I need?', answer: <>The quickest way to know is to try the working examples on our <Link to="/features" className="text-link">features page</Link>. If you’re still not sure, tell us how you sell.</> },
  { question: 'Do I have to talk to someone first?', answer: <>No. You can <a href={site.signUpUrl} className="text-link">create your store</a> with your email address and look around.</> },
]

function ContactPage() {
  return (
    <>
      <Hero className="grid grid-cols-1 gap-12 px-3 pb-3 sm:px-5 sm:pb-5 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:pt-32 lg:pr-5 lg:pl-20">
        <div className="flex animate-rise flex-col max-lg:px-3 sm:max-lg:px-7 lg:py-14">
          <h1 className="text-display leading-[0.95] tracking-[-0.04em]">Tell us about your store.</h1>
          <p className="mt-6 max-w-md text-lead text-white/85">You’ll be talking to the people who build DukaOps. We reply {site.replyTime}.</p>
          <ul className="mt-10 space-y-3 lg:mt-auto lg:pt-12">
            <Direct icon={MessageCircle} name="WhatsApp" value={site.whatsappDisplay} href={whatsappLink()} copy="Copy the WhatsApp number" external />
            <Direct icon={Mail} name="Email" value={site.email} href={`mailto:${site.email}`} copy="Copy the email address" />
          </ul>
        </div>
        <div className="animate-rise [animation-delay:120ms]"><ContactForm /></div>
      </Hero>

      <section className="wrap grid items-center gap-12 py-24 lg:grid-cols-[1fr_1.15fr] lg:gap-24 lg:py-36">
        <div className="aspect-square overflow-hidden rounded-3xl"><Photo name="call" alt="A woman in a headset, laughing on a call" /></div>
        <div>
          <Heading title="What happens after you write." />
          <ol className="mt-10">
            {NEXT.map((step, index) => (
              <li key={step.name} className="relative flex gap-6 pb-9 last:pb-0">
                {index < NEXT.length - 1 && <span className="absolute top-12 bottom-0 left-[1.4375rem] w-0.5 bg-line" aria-hidden />}
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cobalt font-display text-xl font-bold text-white" aria-hidden>{index + 1}</span>
                <div className="pt-1.5"><h3 className="text-2xl tracking-tight">{step.name}</h3><p className="mt-1.5 max-w-md text-soft">{step.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line bg-fog"><div className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.5fr] lg:gap-20 lg:py-28">
        <Heading title="Maybe it’s one of these." />
        <Faq items={QUESTIONS} />
      </div></section>
    </>
  )
}

function Direct({ icon: Icon, name, value, href, copy, external }: { icon: LucideIcon; name: string; value: string; href: string; copy: string; external?: boolean }) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2500)
    return () => window.clearTimeout(timer)
  }, [copied])

  return (
    <li className="flex items-center gap-3 rounded-2xl bg-white/10 p-3 sm:gap-4 sm:pr-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-cobalt"><Icon className="h-5 w-5" aria-hidden /></span>
      <p className="min-w-0 flex-1 leading-snug"><span className="block text-[0.9375rem] text-white/80">{name}</span><a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} className={`block text-[0.9375rem] font-semibold hover:underline sm:text-lg ${external ? 'whitespace-nowrap' : 'break-words'}`}>{value}</a></p>
      <button type="button" aria-label={copy} onClick={() => { void navigator.clipboard.writeText(value).then(() => setCopied(true), () => undefined) }} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors hover:bg-white/15">
        {copied ? <Check className="h-5 w-5 animate-pop" strokeWidth={3} aria-hidden /> : <Copy className="h-5 w-5" aria-hidden />}
      </button>
      <span role="status" className="sr-only">{copied ? 'Copied' : ''}</span>
    </li>
  )
}
