import { Link, createFileRoute } from '@tanstack/react-router'
import { AskOnWhatsApp, CreateStore } from '@/components/Action'
import { Faq } from '@/components/Faq'
import { Ledger } from '@/components/Ledger'
import { OrderDocket } from '@/components/OrderDocket'
import { Heading, Section } from '@/components/Section'
import { pageHead } from '@/lib'

export const Route = createFileRoute('/')({
  head: () => pageHead(
    'DukaOps: track every pay-on-delivery order, from the ad to the cash',
    'For Nigerian stores that sell on pay on delivery. DukaOps records every order’s confirmation call, rider, delivery code and cash hand-in, so you know where every naira is.',
    '/',
  ),
  component: HomePage,
})

/** The four places money slips away between an ad and your account. */
const LEAKS = [
  {
    scene: 'Orders nobody called back.',
    story: 'The ad worked and the order came in. Nobody confirmed it, and by evening the customer had bought from someone else.',
    fix: 'Every new order lands in one list to call. No answer? It comes back for another try instead of sinking in a chat.',
  },
  {
    scene: '“Customer not reachable.”',
    story: 'The parcel rode around Lagos all day and came back. Nobody can say who tried, when, or why it failed.',
    fix: 'Each attempt is written down with its reason, and the parcel is counted back onto the shelf when it returns.',
  },
  {
    scene: 'Cash that stays with the rider.',
    story: 'Delivered on Tuesday. Handed in on Friday, or part of it. You find out when you count.',
    fix: 'What each rider and courier is holding is listed, delivery by delivery, until it is handed in to you.',
  },
  {
    scene: 'Ad results nobody checked.',
    story: 'The marketer says the campaign did well. The only numbers are the ones they sent you.',
    fix: 'Each campaign has its own link that counts its own orders, and ad spend needs a screenshot and someone else’s approval.',
  },
]

const JOURNEY = [
  { who: 'The ad', what: 'Each campaign gets its own link, so every order it brings is counted for the marketer who ran it.' },
  { who: 'The order form', what: 'The customer orders on your form. Delivery is priced from where they live, and stock is checked before you promise anything.' },
  { who: 'The call', what: 'Your team confirms by phone. Orders nobody answered for wait in their own list.' },
  { who: 'The shelf', what: 'Confirmed stock is set aside so it can’t be sold twice, then packed at the location that has it.' },
  { who: 'The rider', what: 'Musa, or a courier company, takes the parcel. The cash he should bring back is written against his name.' },
  { who: 'The door', what: 'Chika reads out a four-digit code from her delivery message. Without it, nobody can mark the order delivered.' },
  { who: 'The hand-in', what: 'Musa hands the cash in. What is still out, and with whom, is plain to see.' },
  { who: 'What you kept', what: 'Ad spend, delivery costs and what the goods cost you come off the sale. The profit you see is the real one.' },
]

const PROOFS = [
  { claim: 'The rider says it was delivered.', proof: 'The customer’s code says so too.' },
  { claim: 'The marketer says they spent ₦40,000.', proof: 'A screenshot and a manager’s approval say so too.' },
  { claim: 'The marketer says this order was theirs.', proof: 'Their campaign link, or a claim you accepted, says so too.' },
  { claim: 'The courier says the cash is on its way.', proof: 'The hand-in, delivery by delivery, says so too.' },
]

const INSIDE = [
  ['Products with sizes and colours', 'Every combination is its own item with its own stock.'],
  ['Stock in more than one place', 'Shops, stores and agents in other towns, with transfers between them.'],
  ['Buying from suppliers', 'Purchase orders, goods received, and what each supplier is owed.'],
  ['Returns', 'Goods come back into stock, and refunds are recorded against the order.'],
  ['Discounts and shipping prices', 'Codes, automatic offers, and delivery prices for each part of the country.'],
  ['Online payments', 'Paystack, Flutterwave, Monnify and OPay, checked before an order is marked paid.'],
  ['Courier bookings', 'Terminal Africa prices and bookings, or your own small couriers and their price lists.'],
  ['Your online store', 'Orders from Shopify, WooCommerce or Wix arrive with the rest.'],
  ['Your team', 'Roles you set yourself, and the locations each person works at.'],
  ['Emails to customers', 'Order received, shipped, and the delivery code, sent in your store’s name.'],
] as const

const QUESTIONS = [
  {
    question: 'Do my riders need to download an app?',
    answer: 'No. Each rider or courier gets a link to their parcels that opens in any phone browser. They mark a delivery done by entering the customer’s code.',
  },
  {
    question: 'Do I need a website?',
    answer: 'No. DukaOps gives you order forms with their own links, ready to put in your ads, your bio or your WhatsApp status. If you do have a website, the form can sit on it too.',
  },
  {
    question: 'Does it work with Paystack, Shopify or WooCommerce?',
    answer: 'Yes. Connect your own Paystack, Flutterwave, Monnify or OPay account to take payments on your forms, and orders from Shopify, WooCommerce or Wix come into the same list.',
  },
  {
    question: 'Can my marketers see everything?',
    answer: 'No. A marketer sees their own forms, campaigns, orders and pay. Managers see everyone’s.',
  },
  {
    question: 'Must every order be confirmed by phone?',
    answer: 'You choose. Orders can go straight through, wait for a confirmation call, or wait for a manager’s approval.',
  },
  {
    question: 'What happens to my records?',
    answer: 'They are yours. You can export your products, customers, suppliers and stock to Excel at any time.',
  },
  {
    question: 'What will it cost after the pilot?',
    answer: (
      <>
        Nothing is charged without notice. Before billing starts you’ll be told your plan’s price and the date of the first bill. <Link to="/pricing" className="text-link">How pricing will work</Link>
      </>
    ),
  },
]

function HomePage() {
  return (
    <>
      {/* The promise, and the proof object beside it. */}
      <section className="mx-auto grid max-w-6xl items-center gap-16 px-5 pt-10 pb-20 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:pt-16 lg:pb-28">
        <div>
          <h1 className="text-step-5 leading-none font-black tracking-tight text-balance sm:text-step-6">
            Every order traced, from the ad to the cash in your hand.
          </h1>
          <p className="mt-8 max-w-[34ch] text-step-1 leading-snug font-semibold">
            The order was confirmed. The rider said delivered. So where is the money?
          </p>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-ink/75">
            DukaOps writes down every handover of every pay-on-delivery order, so you can answer that question in seconds, and so can your team.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <CreateStore />
            <AskOnWhatsApp />
          </div>
          <p className="mt-6 text-base text-ink/65">Free for founding stores. No card.</p>
        </div>
        <OrderDocket className="lg:ml-auto" />
      </section>

      {/* The hook: where it goes wrong today. */}
      <div className="border-t-2 border-ink">
        <Section>
          <Heading
            title="Where the money goes missing."
            lead={
              <>
                More than half of online sales in Nigeria are paid on delivery (<a className="text-link" href="https://www.dhl.com/discover/en-ng/e-commerce-advice/e-commerce-sector-guides/nigerian-e-commerce-and-the-online-marketplace-edge-" target="_blank" rel="noreferrer">DHL</a>). Every one of them changes hands four or five times before the cash is yours. These are the gaps.
              </>
            }
          />
          <div className="mt-14 grid gap-x-14 gap-y-12 md:grid-cols-2">
            {LEAKS.map((leak) => (
              <article key={leak.scene} className="border-t border-rule pt-6">
                <h3 className="text-step-2 font-bold">{leak.scene}</h3>
                <p className="mt-3 text-lg leading-relaxed text-ink/75">{leak.story}</p>
                <p className="mt-4 border-l-3 border-ballpoint pl-4 text-lg leading-relaxed font-medium">{leak.fix}</p>
              </article>
            ))}
          </div>
        </Section>
      </div>

      {/* One order, start to finish: a real sequence, so it is numbered. */}
      <div className="bg-rule/35">
        <Section id="how-it-works">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Heading title="Follow one order." lead="Chika sees your ad on Instagram and orders two Ankara tees. This is everything that happens next, and what DukaOps writes down at each step." />
            </div>
            <ol className="divide-y divide-rule border-y border-ink/20 bg-white">
              {JOURNEY.map((step, index) => (
                <li key={step.who} className="grid grid-cols-[2.5rem_1fr] gap-x-4 px-5 py-6 sm:grid-cols-[3rem_9rem_1fr] sm:gap-x-6 sm:px-7">
                  <span className="font-hand text-3xl leading-none text-ballpoint" aria-hidden>{index + 1}</span>
                  <h3 className="text-lg font-bold">{step.who}</h3>
                  <p className="col-start-2 mt-1 max-w-[52ch] leading-relaxed text-ink/75 sm:col-start-3 sm:mt-0">{step.what}</p>
                </li>
              ))}
            </ol>
          </div>
        </Section>
      </div>

      {/* Proof over trust. */}
      <Section>
        <Heading
          title="Whoever is paid on a number never writes it down alone."
          lead="You can’t stand behind every rider and every marketer. So nothing that decides someone’s pay is taken on their word only."
        />
        <div className="mt-12"><Ledger rows={PROOFS} /></div>
      </Section>

      {/* Everything else, plainly. */}
      <div className="border-t border-rule">
        <Section>
          <Heading title="And the rest of the shop, in the same place." />
          <dl className="mt-12 grid gap-x-14 sm:grid-cols-2">
            {INSIDE.map(([name, text]) => (
              <div key={name} className="border-t border-rule py-5">
                <dt className="text-lg font-bold">{name}</dt>
                <dd className="mt-1 leading-relaxed text-ink/75">{text}</dd>
              </div>
            ))}
          </dl>
          <Link to="/features" className="text-link mt-10 inline-block text-lg">See everything DukaOps does</Link>
        </Section>
      </div>

      {/* The founding-store offer, on the yellow copy. */}
      <section className="px-5 sm:px-8">
        <div className="mx-auto max-w-6xl rotate-[-0.6deg] rounded-sm bg-canary px-7 py-14 sm:px-14 sm:py-16">
          <div className="rotate-[0.6deg]">
            <h2 className="max-w-3xl text-step-4 leading-[1.1] font-extrabold tracking-tight text-balance sm:text-step-5">
              We’re starting with a small number of founding stores.
            </h2>
            <ul className="mt-8 grid max-w-4xl gap-x-12 gap-y-4 text-lg leading-relaxed sm:grid-cols-2">
              <li><strong>Free while we pilot.</strong> No card, no trial clock.</li>
              <li><strong>A person on WhatsApp.</strong> Not a ticket queue.</li>
              <li><strong>Your records stay yours.</strong> Export them whenever you like.</li>
              <li><strong>You shape what comes next.</strong> Tell us what gets in your way; we build it.</li>
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <CreateStore tone="ink" />
              <AskOnWhatsApp message="Hi DukaOps, I’d like to be a founding store." />
            </div>
          </div>
        </div>
      </section>

      {/* The questions people ask before signing up. */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Heading title="Questions stores ask us." lead="Something else on your mind? Ask us on WhatsApp; a person answers." />
          <Faq items={QUESTIONS} />
        </div>
      </Section>

      {/* The last ask. */}
      <section className="border-t-2 border-ink">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-20 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:py-24">
          <h2 className="max-w-2xl text-step-4 leading-[1.1] font-extrabold tracking-tight text-balance sm:text-step-5">
            Know where your next ₦11,500 is.
          </h2>
          <CreateStore />
        </div>
      </section>
    </>
  )
}
