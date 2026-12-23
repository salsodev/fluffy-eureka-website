import { createFileRoute } from '@tanstack/react-router'
import { Check } from 'lucide-react'
import { AskOnWhatsApp, CreateStore } from '@/components/Action'
import { Faq } from '@/components/Faq'
import { Photo } from '@/components/Photo'
import { Heading } from '@/components/Section'
import { pageHead } from '@/lib'

export const Route = createFileRoute('/pricing')({
  head: () => pageHead('Pricing', 'DukaOps is free for stores in the pilot, with every feature included. Nothing is charged without notice.', '/pricing'),
  component: PricingPage,
})

const INCLUDED = [
  'Order forms and phone confirmation',
  'Rider and courier delivery',
  'Cash balances by rider',
  'Stock, transfers and purchasing',
  'Campaigns, ad spend and commission',
  'Staff roles and activity log',
  'Profit and performance reports',
  'Direct support on WhatsApp',
]

const QUESTIONS = [
  { question: 'What happens when the pilot ends?', answer: 'You will be told the price of your plan and the date of your first bill before anything is charged. If you decide not to continue, you can export your records and stop.' },
  { question: 'How will plans be priced?', answer: 'By the number of locations and staff a store has, so a single shop does not pay for the needs of a chain.' },
  { question: 'Are payment and courier fees included?', answer: 'No. You connect your own Paystack, Flutterwave, Monnify, OPay or Terminal Africa account, and their charges are between you and them. DukaOps does not hold your money.' },
  { question: 'Do I need a card to start?', answer: 'No. Create a store with your email address.' },
]

function PricingPage() {
  return (
    <div className="space-y-3 px-3 pb-3 sm:space-y-5 sm:px-5 sm:pb-5">
      <section className="mx-auto grid max-w-[88rem] gap-3 sm:gap-5 lg:grid-cols-[1.35fr_1fr]">
        <div className="on-dark animate-rise rounded-3xl bg-ink px-6 text-white py-14 sm:px-12 lg:px-20 lg:py-20">
          <h1 className="text-display leading-[0.95] tracking-[-0.035em]">₦0 while we pilot.</h1>
          <p className="mt-7 max-w-xl text-lead text-white/80">We would rather earn your trust before we name a price. Pilot stores get everything, free, and hear from us before anything changes.</p>
          <ul className="mt-9 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {INCLUDED.map((item) => <li key={item} className="flex gap-3 font-medium"><Check className="mt-0.5 h-5 w-5 shrink-0 text-marigold" strokeWidth={3} aria-hidden />{item}</li>)}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <CreateStore inverse />
            <AskOnWhatsApp inverse message="Hi DukaOps, I have a question about pricing." />
          </div>
        </div>
        <div className="max-h-120 animate-open overflow-hidden rounded-3xl lg:relative lg:max-h-none"><Photo name="parcels" alt="A seller smiling as she carries a stack of boxes" eager sizes="(min-width: 64rem) 38rem, 95vw" className="object-[50%_20%] lg:absolute lg:inset-0" /></div>
      </section>
      <section className="mx-auto grid max-w-[80rem] gap-10 px-2 py-20 sm:px-5 lg:grid-cols-[1fr_1.5fr] lg:gap-20 lg:py-28">
        <Heading title="And after the pilot?" />
        <Faq items={QUESTIONS} />
      </section>
    </div>
  )
}
