import { createFileRoute } from '@tanstack/react-router'
import { Panel, Rows } from '@/components/Product'
import type { Row } from '@/components/Product'
import { PageTop, PilotBand } from '@/components/Section'
import { pageHead } from '@/lib'

export const Route = createFileRoute('/features')({
  head: () => pageHead(
    'Features',
    'Order forms, phone confirmation, rider and courier delivery, cash hand-ins, stock, purchasing, marketer results and staff roles in one system.',
    '/features',
  ),
  component: FeaturesPage,
})

interface Area {
  id: string
  name: string
  title: string
  lead: string
  points: Array<{ name: string; text: string }>
  panel: { title: string; note?: string; rows: Array<Row> }
}

const AREAS: Array<Area> = [
  {
    id: 'orders', name: 'Orders', title: 'Take orders from every channel into one list',
    lead: 'Orders from your forms, your online store and your staff are handled the same way from the moment they arrive.',
    points: [
      { name: 'Order forms', text: 'Each form has its own link for ads and social pages, and can be placed on a website.' },
      { name: 'Shipping prices', text: 'Set prices by state, by weight or by order amount, including free delivery above a figure you choose.' },
      { name: 'Offers', text: 'Discount codes, automatic discounts and bundles, for the whole country or selected states.' },
      { name: 'Online payment', text: 'Accept cards and transfers through your own Paystack, Flutterwave, Monnify or OPay account.' },
    ],
    panel: { title: 'Orders', note: 'Today', rows: [
      { name: 'Chika Eze', detail: 'ORD-1042, Ikeja', value: '₦11,500', state: 'Awaiting confirmation', tone: 'out' },
      { name: 'Grace Okon', detail: 'ORD-1041, Uyo', value: '₦23,000', state: 'Ready for delivery', tone: 'info' },
      { name: 'Femi Adeyemi', detail: 'ORD-1039, Ibadan', value: '₦9,500', state: 'Delivered', tone: 'in' },
    ] },
  },
  {
    id: 'confirmation', name: 'Confirmation', title: 'Confirm before you pack',
    lead: 'A short call before packing can save a wasted trip. DukaOps keeps the call list and every answer.',
    points: [
      { name: 'Call list', text: 'Every order waiting for a call, with the number ready to dial.' },
      { name: 'Recorded answers', text: 'Confirmed, no answer or rejected, with a note of what the customer said.' },
      { name: 'Your own rule', text: 'Send orders straight through, require a call, or require a manager’s approval.' },
      { name: 'Stock set aside', text: 'Confirmed items are held for the order so they cannot be sold twice.' },
    ],
    panel: { title: 'Confirmations', note: '3 waiting', rows: [
      { name: 'Tunde Bello', detail: '2 attempts, last at 11:40 AM', state: 'No answer', tone: 'out' },
      { name: 'Ngozi Umeh', detail: 'Not called yet', state: 'To call', tone: 'info' },
      { name: 'Ibrahim Sani', detail: 'Not called yet', state: 'To call', tone: 'info' },
    ] },
  },
  {
    id: 'delivery', name: 'Delivery', title: 'See every parcel, and who has it',
    lead: 'Send parcels with your own riders, local couriers or a Terminal Africa booking, and follow them all in one place.',
    points: [
      { name: 'No app for riders', text: 'Riders and couriers work from a link in their phone’s browser.' },
      { name: 'Delivery codes', text: 'Riders close a delivery with a four-digit code sent to the customer. Staff can confirm without it only by giving a reason.' },
      { name: 'Failed attempts', text: 'Each one is recorded with its reason, so the order can be tried again or returned.' },
      { name: 'Courier comparison', text: 'Price lists by area and a 90-day record of how each courier has performed.' },
    ],
    panel: { title: 'Dispatch', note: 'Lagos', rows: [
      { name: 'SHP-2207', detail: 'Musa Bello, to Ikeja', state: 'Out for delivery', tone: 'info' },
      { name: 'SHP-2205', detail: 'Swift Parcels, to Ibadan', state: 'Delivered', tone: 'in' },
      { name: 'SHP-2201', detail: 'Blessing Udo, customer not home', state: 'Not delivered', tone: 'out' },
    ] },
  },
  {
    id: 'cash', name: 'Cash and profit', title: 'Account for every naira collected',
    lead: 'Cash is recorded against the person carrying it at the moment of delivery, and stays there until your staff receive it.',
    points: [
      { name: 'Balances by person', text: 'What each rider and courier holds, listed by delivery and by age.' },
      { name: 'Pay-in deadlines', text: 'Set how long a courier may hold cash and be told when they pass it.' },
      { name: 'Courier fees', text: 'Fees a courier keeps from the cash are booked as delivery costs.' },
      { name: 'Real profit', text: 'Sales less cost of goods, delivery, advertising and other expenses, for any period.' },
    ],
    panel: { title: 'Hand-ins', note: 'Today', rows: [
      { name: 'Tunde Ajayi', detail: '9 deliveries, 2:10 PM', value: '₦128,000', state: 'Received', tone: 'in' },
      { name: 'Musa Bello', detail: '8 deliveries, 10:35 AM', value: '₦113,000', state: 'Received', tone: 'in' },
      { name: 'Swift Parcels', detail: '7 deliveries, 3 days old', value: '₦84,000', state: 'Overdue', tone: 'out' },
    ] },
  },
  {
    id: 'stock', name: 'Stock and buying', title: 'Keep stock right at every location',
    lead: 'Sales, returns, transfers and deliveries from suppliers all update the same count.',
    points: [
      { name: 'Variants', text: 'Each size and colour has its own price, SKU and stock.' },
      { name: 'Locations', text: 'Separate stock for each shop, store and out-of-town agent, with transfers between them.' },
      { name: 'Purchasing', text: 'Raise purchase orders, receive goods against them, and see what needs reordering.' },
      { name: 'Expiry dates', text: 'Track batches for food, cosmetics and medicine. The soonest to expire is sold first.' },
    ],
    panel: { title: 'Inventory', note: 'Main location', rows: [
      { name: 'Ankara tee, small', detail: '2 set aside', value: '48', state: 'In stock', tone: 'in' },
      { name: 'Shea butter, 250 ml', detail: '20 on the way', value: '6', state: 'Low', tone: 'out' },
      { name: 'Hair oil, 100 ml', detail: 'Nothing on order', value: '0', state: 'Out of stock', tone: 'plain' },
    ] },
  },
  {
    id: 'marketers', name: 'Marketers', title: 'Pay marketers on delivered orders',
    lead: 'Results are counted from the orders themselves, so commission is not based on a screenshot.',
    points: [
      { name: 'Campaign links', text: 'Every campaign has its own link, and its orders are counted automatically.' },
      { name: 'Ad spend', text: 'When the store pays for ads, spend needs proof and a manager’s approval before it counts.' },
      { name: 'Claims', text: 'A marketer can claim an order with evidence. A manager reviews it and decides.' },
      { name: 'Commission', text: 'A fixed amount or a percentage per delivered order, with payouts the marketer confirms.' },
    ],
    panel: { title: 'December promo', note: 'Seyi Martins', rows: [
      { name: 'Ad spend', detail: 'Approved', value: '₦40,000' },
      { name: 'Orders', detail: '24 delivered', value: '31' },
      { name: 'Cost per delivered order', value: '₦1,667' },
    ] },
  },
  {
    id: 'team', name: 'Team', title: 'Give each person the access their job needs',
    lead: 'Start from a built-in role or create your own, then choose the locations each person works at.',
    points: [
      { name: 'Roles', text: 'Decide who can confirm orders, record cash, approve spend or change settings.' },
      { name: 'Locations', text: 'Limit staff to the shops or stores where they work.' },
      { name: 'Two-step sign-in', text: 'Require it for everyone, or only for the people who handle money.' },
      { name: 'Activity log', text: 'See who did what and when, across the whole store.' },
    ],
    panel: { title: 'Team', note: '4 people', rows: [
      { name: 'Ada Okafor', detail: 'All locations', state: 'Owner' },
      { name: 'Bisi Alade', detail: 'All locations', state: 'Call desk' },
      { name: 'Kunle Ojo', detail: 'Main location', state: 'Packing' },
      { name: 'Seyi Martins', detail: 'Own campaigns only', state: 'Marketer' },
    ] },
  },
]

function FeaturesPage() {
  return (
    <>
      <PageTop title="One system for the whole pay-on-delivery cycle." lead="DukaOps covers each stage of an order and the stock, people and money behind it. Use all of it, or begin with orders and delivery." />

      <div className="border-t border-line">
      <div className="wrap grid gap-14 lg:grid-cols-[11rem_1fr] lg:gap-20">
        <nav aria-label="Features on this page" className="hidden lg:block">
          <ul className="sticky top-16 space-y-3 py-20">
            {AREAS.map((area) => <li key={area.id}><a href={`#${area.id}`} className="text-slate hover:text-brand">{area.name}</a></li>)}
          </ul>
        </nav>

        <div className="divide-y divide-line">
          {AREAS.map((area) => (
            <section key={area.id} id={area.id} className="scroll-mt-16 py-16 lg:py-20">
              <h2 className="max-w-2xl text-title leading-[1.12] tracking-tight">{area.title}</h2>
              <p className="mt-4 max-w-2xl text-lead text-slate">{area.lead}</p>
              <div className="mt-10"><Panel {...area.panel} label={`${area.panel.title} in DukaOps, with example data`}><Rows rows={area.panel.rows} /></Panel></div>
              <dl className="mt-10 grid gap-x-12 gap-y-7 sm:grid-cols-2">
                {area.points.map((point) => (
                  <div key={point.name}><dt className="font-semibold">{point.name}</dt><dd className="mt-1 text-slate">{point.text}</dd></div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </div>
      </div>

      <PilotBand />
    </>
  )
}
