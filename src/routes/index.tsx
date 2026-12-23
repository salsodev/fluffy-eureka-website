import { Link, createFileRoute } from '@tanstack/react-router'
import { AskOnWhatsApp, CreateStore } from '@/components/Action'
import { Faq } from '@/components/Faq'
import { OrderWalkthrough } from '@/components/OrderWalkthrough'
import { CashScreen } from '@/components/Product'
import { Heading, PilotBand } from '@/components/Section'
import { pageHead } from '@/lib'

export const Route = createFileRoute('/')({
  head: () => pageHead(
    'DukaOps: order, delivery and cash control for pay-on-delivery stores',
    'DukaOps tracks every pay-on-delivery order from confirmation to cash hand-in, with stock, riders, couriers and marketers in one system. Built for stores in Nigeria.',
    '/',
  ),
  component: HomePage,
})

const GAPS = [
  { problem: 'Orders go unconfirmed', cost: 'New orders sit in chats and inboxes until the customer has bought elsewhere.', answer: 'One call list for every new order. Unanswered calls stay on it until someone gets through.' },
  { problem: 'Deliveries fail without a reason', cost: 'Parcels come back and nobody can say who tried, or what went wrong.', answer: 'Every attempt is recorded with its reason, and returned items are counted back into stock.' },
  { problem: 'Cash stays with riders', cost: 'You learn how much is outstanding only when you sit down to count it.', answer: 'A running balance for each rider and courier, delivery by delivery, until it is handed in.' },
  { problem: 'Ad results go unchecked', cost: 'Marketers are paid on figures they reported themselves.', answer: 'Orders are counted from each campaign’s own link, and claimed spend needs proof and approval.' },
]

const CHECKS = [
  { report: 'Order delivered', by: 'Rider or courier', check: 'The customer’s four-digit code' },
  { report: 'Cash collected', by: 'Rider or courier', check: 'A hand-in recorded by your staff' },
  { report: 'Ad spend', by: 'Marketer', check: 'Proof of spend and a manager’s approval' },
  { report: 'Order brought in', by: 'Marketer', check: 'The campaign link, or a manager’s decision' },
  { report: 'Commission paid', by: 'Manager', check: 'The marketer confirms receiving it' },
]

const AREAS = [
  { area: 'Selling', items: ['Order forms for ads, social pages and websites', 'Shipping prices by state', 'Discount codes and bundle offers', 'Returns and refunds'] },
  { area: 'Stock and buying', items: ['Stock at every location', 'Transfers between locations', 'Purchase orders and goods received', 'Batches and expiry dates'] },
  { area: 'Running the business', items: ['Profit after delivery and ad costs', 'Sales, delivery and stock reports', 'Staff roles and locations', 'A log of who did what'] },
]

const PARTNERS = [
  { use: 'Payments', names: 'Paystack, Flutterwave, Monnify, OPay' },
  { use: 'Online stores', names: 'Shopify, WooCommerce, Wix' },
  { use: 'Courier booking', names: 'Terminal Africa' },
]

const QUESTIONS = [
  { question: 'Do riders need to install an app?', answer: 'No. A rider or courier opens a link in their phone’s browser, sees the parcel, and closes the delivery with the customer’s code.' },
  { question: 'What if a customer has lost their code?', answer: 'You can send it again. If that is not possible, your staff can confirm the delivery themselves with a reason, and the reason stays on the record.' },
  { question: 'Do I need a website?', answer: 'No. Each order form has its own link that you can use in ads, on your social pages or in WhatsApp. If you have a website, the form can be placed on it.' },
  { question: 'Does every order have to be confirmed by phone?', answer: 'No. You decide whether orders go straight through, wait for a call, or wait for a manager’s approval.' },
  { question: 'What can my marketers see?', answer: 'Their own forms, campaigns, results and pay. Managers see everyone’s.' },
  { question: 'Can I take my records out?', answer: 'Yes. Products, customers, suppliers and stock levels can be exported to a spreadsheet at any time.' },
  { question: 'What will it cost after the pilot?', answer: <>Pricing has not been set. You will be told your price and first billing date before anything is charged. <Link to="/pricing" className="text-link">Read about pricing</Link></> },
]

function HomePage() {
  return (
    <>
      <section className="wrap pt-14 pb-14 lg:pt-24 lg:pb-20">
        <h1 className="max-w-4xl text-display leading-[1.04] tracking-[-0.03em]">Know where every order is, and who is holding the cash.</h1>
        <div className="mt-7 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <p className="max-w-2xl text-lead text-slate">DukaOps runs pay-on-delivery stores from the first confirmation call to the final hand-in. Orders, riders, stock and marketers are in one system, with a record behind every step.</p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <CreateStore />
            <AskOnWhatsApp />
          </div>
        </div>
      </section>

      {/* The product, answering the headline. */}
      <div className="bg-linear-to-b from-white from-30% to-mist to-30% pb-16 lg:pb-24">
        <div className="wrap">
          <CashScreen />
          <p className="mt-4 text-sm text-slate">The cash screen in DukaOps, with example data.</p>
        </div>
      </div>

      <section className="wrap py-20 lg:py-28">
        <Heading
          title="Pay on delivery loses money between people, not in the sale."
          lead={<>More than half of online sales in Nigeria are paid on delivery, <a className="text-link" href="https://www.dhl.com/discover/en-ng/e-commerce-advice/e-commerce-sector-guides/nigerian-e-commerce-and-the-online-marketplace-edge-" target="_blank" rel="noreferrer">according to DHL</a>. Each of those orders passes through several people before you are paid.</>}
        />
        <div className="mt-12 border-t border-ink lg:mt-16">
          <div className="hidden grid-cols-[1fr_1.3fr_1.3fr] gap-10 border-b border-line py-3 text-slate md:grid" aria-hidden>
            <span>The gap</span><span>What it costs you</span><span>With DukaOps</span>
          </div>
          {GAPS.map((gap) => (
            <div key={gap.problem} className="grid gap-2 border-b border-line py-6 md:grid-cols-[1fr_1.3fr_1.3fr] md:gap-10">
              <h3 className="text-lg leading-snug">{gap.problem}</h3>
              <p className="text-slate">{gap.cost}</p>
              <p className="font-medium">{gap.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-16 bg-mist">
        <div className="wrap py-20 lg:py-28">
          <Heading title="Follow one order from start to settled." lead="Choose a stage to see what DukaOps has on record at that point." />
          <div className="mt-12 lg:mt-16"><OrderWalkthrough /></div>
        </div>
      </section>

      <section className="wrap py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <Heading title="No one confirms their own work." lead="When a figure decides what someone is paid or owes, a second person or a second source has to confirm it." />
          <table className="w-full self-start text-left">
            <caption className="sr-only">What is reported, who reports it, and what confirms it</caption>
            <thead className="border-b border-ink text-slate max-sm:sr-only">
              <tr><th scope="col" className="py-3 pr-6 font-normal">Reported</th><th scope="col" className="py-3 pr-6 font-normal">By</th><th scope="col" className="py-3 font-normal">Confirmed by</th></tr>
            </thead>
            <tbody>
              {CHECKS.map((row) => (
                <tr key={row.report} className="border-b border-line align-top max-sm:grid max-sm:grid-cols-[1fr_auto] max-sm:gap-x-4 max-sm:py-4">
                  <th scope="row" className="font-semibold sm:py-4 sm:pr-6">{row.report}</th>
                  <td className="text-slate sm:py-4 sm:pr-6">{row.by}</td>
                  <td className="max-sm:col-span-2 sm:py-4"><span className="text-slate sm:hidden">Confirmed by: </span>{row.check}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap py-20 lg:py-28">
          <Heading title="The rest of the store runs here too." />
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {AREAS.map((group) => (
              <div key={group.area} className="border-t border-ink pt-5">
                <h3 className="text-lg">{group.area}</h3>
                <ul className="mt-4 space-y-2.5 text-slate">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
          <Link to="/features" className="text-link mt-10 inline-block">See all features</Link>

          <dl className="mt-16 grid gap-8 border-t border-line pt-8 md:grid-cols-3 md:gap-10">
            {PARTNERS.map((partner) => (
              <div key={partner.use}><dt className="text-slate">{partner.use}</dt><dd className="mt-1 text-lg font-medium">{partner.names}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_1.5fr] lg:gap-16 lg:py-28">
          <Heading title="Common questions" />
          <Faq items={QUESTIONS} />
        </div>
      </section>

      <PilotBand />
    </>
  )
}
