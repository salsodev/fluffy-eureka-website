import { createFileRoute } from '@tanstack/react-router'
import { AskOnWhatsApp, CreateStore } from '@/components/Action'
import { Faq } from '@/components/Faq'
import { pageHead } from '@/lib'

export const Route = createFileRoute('/pricing')({
  head: () => pageHead('Pricing', 'DukaOps is free for founding stores while we pilot. Nothing is charged without notice.', '/pricing'),
  component: PricingPage,
})

const INCLUDED = [
  'Order forms, confirmations and deliveries',
  'Riders, couriers, delivery codes and cash hand-ins',
  'Stock at every location, suppliers and purchase orders',
  'Marketers, campaigns, ad spend and claims',
  'Your team, with roles you set',
  'A person to talk to on WhatsApp',
]

const QUESTIONS = [
  {
    question: 'What happens when the pilot ends?',
    answer: 'Before anything is charged you’ll be told your plan’s price and the date of the first bill, with time to decide. Nothing is charged without notice, and your records stay yours either way.',
  },
  {
    question: 'How will plans be priced?',
    answer: 'By how many locations and staff a store has, so a one-shop business doesn’t pay for a chain’s set-up.',
  },
  {
    question: 'Do payment providers or couriers charge through DukaOps?',
    answer: 'No. You connect your own Paystack, Flutterwave, Monnify or OPay account, and your own Terminal Africa account. Their fees are between you and them, and DukaOps never holds your money.',
  },
  {
    question: 'Is there a limit on orders?',
    answer: 'Not during the pilot. Take as many orders as your business brings in.',
  },
]

function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-14 pb-24 sm:px-8 lg:pt-20">
      <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <h1 className="text-step-6 leading-none font-black tracking-tight sm:text-step-7">Free while we pilot.</h1>
          <p className="mt-8 max-w-[48ch] text-step-1 leading-relaxed text-ink/75">
            We’re working closely with a small number of founding stores before DukaOps has a price. They use all of it, free, and help decide what it should cost.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <CreateStore />
            <AskOnWhatsApp message="Hi DukaOps, I have a question about pricing." />
          </div>
        </div>

        <div className="rotate-1 drop-shadow-[0_10px_14px_rgb(27_30_51/0.22)]">
        <div className="perforated ruled-paper rounded-sm bg-canary py-6 pr-6 pl-10">
          <p className="h-8 text-lg font-extrabold">Founding store</p>
          <p className="flex h-16 items-end font-hand text-step-5 leading-none text-ballpoint">₦0</p>
          <ul className="mt-2">
            {INCLUDED.map((item) => (
              <li key={item} className="leading-8">{item}</li>
            ))}
          </ul>
          <p className="mt-8 leading-8 text-ink/75">No card. No trial clock.</p>
        </div>
        </div>
      </div>

      <div className="mt-24 grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <h2 className="text-step-4 leading-tight font-extrabold tracking-tight">After the pilot</h2>
        <Faq items={QUESTIONS} />
      </div>
    </div>
  )
}
