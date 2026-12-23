import { Link, createFileRoute } from '@tanstack/react-router'
import { Check } from 'lucide-react'
import { AskOnWhatsApp, CreateStore } from '@/components/Action'
import { Faq } from '@/components/Faq'
import { Photo } from '@/components/Photo'
import { Heading, Hero, PilotBand, SplitHeading, Stage } from '@/components/Section'
import { JOBS } from '@/jobs'
import { pageHead } from '@/lib'
import { whatsappLink } from '@/site.config'

export const Route = createFileRoute('/pricing')({
  head: () => pageHead('Pricing', 'DukaOps is free for stores in the pilot, with every feature included. Nothing is charged without notice.', '/pricing'),
  component: PricingPage,
})

const PROMISES = ['No card to start', 'Every feature included', 'Room for 5 staff and 2 locations', 'Help from us on WhatsApp', 'Your records are yours to export']

const STAGES = [
  { when: 'Now', title: 'You use everything, free', text: 'Run your real orders on DukaOps and tell us what gets in your way.' },
  { when: 'Before the pilot ends', title: 'We tell you the price', text: 'You’ll hear what your plan costs and the date of the first bill, before anything is charged.' },
  { when: 'Then', title: 'You decide', text: 'Carry on if it earns its place. If not, export your records and stop.' },
]

const QUESTIONS = [
  { question: 'How will plans be priced?', answer: 'By the number of locations and staff a store has, so a single shop does not pay for the needs of a chain.' },
  { question: 'Are payment and courier fees included?', answer: 'No. You connect your own Paystack, Flutterwave, Monnify, OPay or Terminal Africa account, and their charges are between you and them. DukaOps does not hold your money.' },
  { question: 'How many people can I add?', answer: <>A new store has room for 5 staff and 2 locations. Riders don’t count, because they work from a link. If you need more room, <a href={whatsappLink('Hi DukaOps, I need room for more staff or locations.')} target="_blank" rel="noreferrer" className="text-link">tell us on WhatsApp</a>.</> },
  { question: 'Do I need a card to start?', answer: 'No. Create a store with your email address.' },
]

function PricingPage() {
  return (
    <>
      <Hero className="pb-64 text-center lg:pt-44 lg:pb-72">
        <div className="mx-auto max-w-4xl animate-rise">
          <h1 className="text-display leading-[0.95] tracking-[-0.04em]">Free, while we earn your trust.</h1>
          <p className="mx-auto mt-7 max-w-2xl text-lead text-white/85">Stores in the pilot get all of DukaOps and pay nothing. You’ll hear from us before that changes.</p>
        </div>
      </Hero>

      <section className="wrap relative -mt-52" aria-label="The pilot plan">
        <div className="grid animate-rise overflow-hidden rounded-3xl bg-white shadow-[0_50px_90px_-50px_rgb(23_20_47/0.55)] ring-1 ring-ink/8 [animation-delay:160ms] lg:grid-cols-[1fr_1.25fr]">
          <div className="flex flex-col p-7 sm:p-12">
            <h2 className="text-2xl tracking-tight">Pilot</h2>
            <p className="mt-5 flex items-baseline gap-3"><span className="font-display text-[clamp(5rem,3rem+7vw,8.5rem)] leading-[0.85] font-bold tracking-[-0.05em]">₦0</span><span className="text-lg leading-tight text-soft">for the whole<br />pilot</span></p>
            <ul className="mt-9 space-y-3">
              {PROMISES.map((item) => <li key={item} className="flex gap-3 text-lg"><Check className="mt-1 h-5 w-5 shrink-0 text-cobalt" strokeWidth={3} aria-hidden />{item}</li>)}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3 lg:mt-auto lg:pt-12"><CreateStore className="max-sm:w-full" /><AskOnWhatsApp className="max-sm:w-full" message="Hi DukaOps, I have a question about pricing." /></div>
          </div>
          <div className="bg-fog p-3 sm:p-6">
            <h3 className="px-4 pt-5 font-sans text-lg font-semibold">All seven jobs are included</h3>
            <ul className="mt-3">
              {JOBS.map((job) => (
                <li key={job.id}><Link to="/features" hash={job.id} className="group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-white">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-cobalt transition-colors group-hover:bg-cobalt group-hover:text-white"><job.icon className="h-5 w-5" aria-hidden /></span>
                  <span className="leading-snug"><span className="block font-semibold">{job.name}</span><span className="block text-[0.9375rem] text-soft">{job.text}</span></span>
                </Link></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="pt-24 lg:pt-40">
        <SplitHeading title="No surprises, in three steps.">We haven’t set a price yet, and we won’t pretend we have. This is what will happen, in order.</SplitHeading>
        <Stage className="mt-10 grid overflow-hidden bg-fog lg:mt-14 lg:grid-cols-[1.45fr_1fr]">
          <ol className="px-6 py-12 sm:px-12 lg:px-16 lg:py-20">
            {STAGES.map((stage, index) => (
              <li key={stage.when} className="relative flex gap-6 pb-12 last:pb-0">
                {index < STAGES.length - 1 && <span className="absolute top-6 bottom-0 left-[0.6875rem] w-0.5 bg-cobalt/25" aria-hidden />}
                <span className={index === 0 ? 'relative mt-1.5 h-6 w-6 shrink-0 rounded-full bg-cobalt ring-6 ring-cobalt/15' : 'relative mt-1.5 h-6 w-6 shrink-0 rounded-full border-4 border-cobalt bg-white'} aria-hidden />
                <div><p className="text-lg text-cobalt">{stage.when}</p><h3 className="mt-1 text-3xl tracking-tight sm:text-4xl">{stage.title}</h3><p className="mt-3 max-w-lg text-lead text-soft">{stage.text}</p></div>
              </li>
            ))}
          </ol>
          <div className="relative h-80 max-lg:order-first sm:h-96 lg:h-auto"><Photo name="owner" alt="A store owner smiling at her laptop" sizes="(min-width: 64rem) 36rem, 96vw" className="absolute inset-0 object-[50%_30%]" /></div>
        </Stage>
      </section>

      <section className="wrap grid gap-10 py-24 lg:grid-cols-[1fr_1.45fr] lg:gap-20 lg:py-40">
        <Heading title="And about the money." lead="What people ask before they start." />
        <Faq items={QUESTIONS} />
      </section>

      <PilotBand />
    </>
  )
}
