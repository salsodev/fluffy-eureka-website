import { createFileRoute } from '@tanstack/react-router'
import { Check } from 'lucide-react'
import { AskOnWhatsApp, CreateStore } from '@/components/Action'
import { Faq } from '@/components/Faq'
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
    <>
      <section className="wrap grid gap-14 pt-16 pb-20 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-20 lg:pt-24 lg:pb-28">
        <div>
          <h1 className="text-display leading-[1.04] tracking-[-0.03em]">Free during the pilot.</h1>
          <p className="mt-6 max-w-xl text-lead text-slate">We are working with a small number of stores before setting a price. Pilot stores use every feature at no charge, and nothing is billed without notice.</p>
        </div>
        <div className="rounded-lg border border-line">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line p-6 sm:p-8">
            <div><h2 className="text-xl">Pilot plan</h2><p className="mt-1 text-slate">For stores that sell on pay on delivery</p></div>
            <p className="text-4xl font-semibold tracking-tight">₦0</p>
          </div>
          <ul className="grid gap-x-8 gap-y-3.5 p-6 sm:grid-cols-2 sm:p-8">
            {INCLUDED.map((item) => <li key={item} className="flex gap-3"><Check className="mt-1 h-4.5 w-4.5 shrink-0 text-brand" aria-hidden />{item}</li>)}
          </ul>
          <div className="flex flex-wrap gap-3 border-t border-line p-6 sm:p-8">
            <CreateStore />
            <AskOnWhatsApp message="Hi DukaOps, I have a question about pricing." />
          </div>
        </div>
      </section>
      <section className="border-t border-line">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_1.5fr] lg:gap-16 lg:py-28">
          <Heading title="Pricing questions" />
          <Faq items={QUESTIONS} />
        </div>
      </section>
    </>
  )
}
