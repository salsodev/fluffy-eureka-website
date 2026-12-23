import { createFileRoute } from '@tanstack/react-router'
import { PageTop, PilotBand } from '@/components/Section'
import { pageHead } from '@/lib'

export const Route = createFileRoute('/about')({
  head: () => pageHead('About', 'DukaOps gives pay-on-delivery stores a dependable record of every order, handover and payment.', '/about'),
  component: AboutPage,
})

const PRINCIPLES = [
  { name: 'Records before opinions', text: 'When an order goes wrong, the answer should be in the system: who had it, when, and what they reported.' },
  { name: 'Checks that protect honest people', text: 'A second confirmation settles disputes quickly, and shows that good riders and marketers did their work.' },
  { name: 'Plain language', text: 'Screens use the words a store already uses, so new staff can learn them quickly.' },
  { name: 'Your business stays yours', text: 'You connect your own payment and courier accounts, and you can export your records. We never hold your money.' },
]

function AboutPage() {
  return (
    <>
      <PageTop title="We build the operating record for pay-on-delivery stores." lead="Customers in Nigeria often prefer to pay when they receive their order. DukaOps makes that dependable for the store on the other side of the sale." />

      <section className="border-t border-line">
        <div className="wrap grid gap-8 py-20 lg:grid-cols-[1fr_1.5fr] lg:gap-16 lg:py-24">
          <h2 className="text-title leading-[1.12] tracking-tight">Why DukaOps exists</h2>
          <div className="max-w-prose space-y-5 text-lead text-slate">
            <p>A pay-on-delivery sale is only complete when the cash reaches the store. Before that, the order depends on a marketer, a call agent, a packer and a rider, each with a part of the picture.</p>
            <p>Many stores hold that picture together with chats, notebooks and the owner’s memory. It works at ten orders a day. It becomes hard to manage at a hundred.</p>
            <p>DukaOps keeps one record that everyone adds to as they work. The owner can see the state of the business without calling round for it, and the team can act on the same facts.</p>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-mist">
        <div className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.5fr] lg:gap-16 lg:py-24">
          <h2 className="text-title leading-[1.12] tracking-tight">How we work</h2>
          <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {PRINCIPLES.map((item) => <div key={item.name}><dt className="text-lg font-semibold">{item.name}</dt><dd className="mt-2 text-slate">{item.text}</dd></div>)}
          </dl>
        </div>
      </section>

      <PilotBand />
    </>
  )
}
