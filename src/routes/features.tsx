import { createFileRoute } from '@tanstack/react-router'
import { FeatureStory } from '@/components/FeatureStory'
import type { Area } from '@/components/FeatureStory'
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

const AREAS: Array<Area> = [
  {
    id: 'orders', name: 'Orders', photo: 'order', alt: 'A customer smiling at her phone',
    title: 'Every order in one place, wherever it came from',
    lead: 'Your form, your online store or a chat with your staff: they all land in the same list.',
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
    id: 'confirmation', name: 'Confirmation', photo: 'call', alt: 'A call agent in a headset, laughing',
    title: 'A quick call saves a long trip',
    lead: 'See who to call, what they said last time, and what to do next.',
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
    id: 'delivery', name: 'Delivery', photo: 'ride', alt: 'A delivery rider on a motorbike holding a parcel',
    title: 'Know who has the parcel right now',
    lead: 'Your own riders, a small courier or a Terminal Africa booking, all followed the same way.',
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
    id: 'cash', name: 'Cash and profit', photo: 'owner', alt: 'A store owner smiling at her laptop',
    title: 'Bring all the money home',
    lead: 'The moment a rider collects, the amount sits against their name until you receive it.',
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
    id: 'stock', name: 'Stock and buying', photo: 'pack', alt: 'A man packing a parcel',
    title: 'Only sell what you really have',
    lead: 'Sales, returns, transfers and new deliveries all change the same count.',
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
    id: 'marketers', name: 'Marketers', photo: 'desk', alt: 'A woman on a phone call at her desk',
    title: 'Pay marketers for orders that landed',
    lead: 'Results come from the orders themselves, so nobody has to take a screenshot’s word for it.',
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
    id: 'team', name: 'Team', photo: 'team', alt: 'Two colleagues working together at a laptop',
    title: 'Trust your team with the right things',
    lead: 'Everyone gets the screens their job needs, at the locations where they work.',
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
      <PageTop title="Less chasing. More selling." lead="What DukaOps does for each person in your store, from the first order to the last naira." />
      <FeatureStory areas={AREAS} />
      <div className="h-16 lg:h-24" />
      <PilotBand />
    </>
  )
}
