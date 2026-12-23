import { createFileRoute } from '@tanstack/react-router'
import { AskOnWhatsApp, CreateStore } from '@/components/Action'
import { PaperSlip } from '@/components/PaperSlip'
import { pageHead } from '@/lib'

export const Route = createFileRoute('/features')({
  head: () => pageHead(
    'Features',
    'Order forms, confirmation calls, riders and couriers, delivery codes, cash hand-ins, stock, suppliers, marketers and team roles: everything DukaOps does, by the job it helps with.',
    '/features',
  ),
  component: FeaturesPage,
})

type Group = {
  job: string
  lead: string
  points: Array<string>
  slip: { title: string; rows: Array<[string, string]>; tint?: 'white' | 'carbon' | 'canary' }
}

const GROUPS: Array<Group> = [
  {
    job: 'Selling',
    lead: 'Take orders wherever your customers find you.',
    points: [
      'Order forms with their own links for your ads, bio and WhatsApp status, or placed on your website.',
      'Delivery priced from the customer’s state, with free delivery above an amount if you want it.',
      'Discount codes, automatic offers and bundle deals, limited to parts of the country if you like.',
      'Card and transfer payments through your own Paystack, Flutterwave, Monnify or OPay account.',
      'Orders from Shopify, WooCommerce and Wix arrive in the same list as the rest.',
    ],
    slip: { title: 'Today’s orders', rows: [['Chika Eze, Ikeja', '₦11,500'], ['Tunde Bello, Yaba', '₦7,000'], ['Grace Okon, Uyo', '₦23,000'], ['Femi Ade, Ibadan', '₦9,500']] },
  },
  {
    job: 'Confirming',
    lead: 'Call before you pack, so fewer parcels come back.',
    points: [
      'One list of orders waiting for a call, with the customer’s number a tap away.',
      'Confirmed, no answer or rejected, with what the customer said written down.',
      'Or skip the call: orders can go straight through, or wait for a manager’s approval instead.',
    ],
    slip: { title: 'To call', tint: 'carbon', rows: [['0803 555 7500', 'confirmed'], ['0812 330 1188', 'no answer'], ['0706 991 2040', 'call back 4pm'], ['0905 114 7722', 'confirmed']] },
  },
  {
    job: 'Delivering',
    lead: 'Know which rider has which parcel, and what happened at the door.',
    points: [
      'Hand parcels to your own riders, small courier companies or Terminal Africa bookings.',
      'Riders and couriers get a parcel link on their phone. No app to install.',
      'The customer gets a four-digit code. Without it, nobody can mark the parcel delivered.',
      'Failed attempts are recorded with their reason, and returned parcels go back on the shelf.',
    ],
    slip: { title: 'Musa’s parcels', rows: [['ORD-0012 Ikeja', 'delivered'], ['ORD-0015 Ojota', 'delivered'], ['ORD-0016 Maryland', 'not home'], ['ORD-0019 Ogba', 'on the way']] },
  },
  {
    job: 'Collecting the money',
    lead: 'Count the cash once, against a list.',
    points: [
      'What each rider and courier holds, delivery by delivery, until it’s handed in.',
      'A pay-in deadline for couriers, and a reminder when it’s passed.',
      'Courier fees they kept are booked as delivery costs, so the profit stays honest.',
      'Profit for any period: sales less the cost of goods, delivery, ad spend and expenses.',
    ],
    slip: { title: 'Hand-in, Musa', tint: 'canary', rows: [['ORD-0012', '₦11,500'], ['ORD-0015', '₦8,000'], ['ORD-0021', '₦14,000'], ['Received', '₦33,500']] },
  },
  {
    job: 'Stock and buying',
    lead: 'Never sell what you don’t have.',
    points: [
      'Products with sizes and colours; every combination has its own stock.',
      'Stock at each shop or store, with transfers between them and agents in other towns.',
      'Purchase orders to suppliers, goods received, and a list of what needs reordering.',
      'Batches and expiry dates for food, drinks and cosmetics, with the soonest sold first.',
    ],
    slip: { title: 'Low on stock', rows: [['Ankara tee, small', '3 left'], ['Ankara tee, large', '1 left'], ['Hair oil 100ml', '6 left'], ['Shea butter', 'reorder']] },
  },
  {
    job: 'Your marketers',
    lead: 'Pay marketers for the results you can see.',
    points: [
      'Each campaign has its own link, and the orders it brings are counted for it.',
      'Ad spend needs proof and someone else’s approval when the store pays for ads.',
      'Marketers can claim an order they brought; a manager accepts or declines it.',
      'Pay per delivered order or by percentage, with payouts the marketer confirms they received.',
    ],
    slip: { title: 'December promo', tint: 'carbon', rows: [['Ad spend', '₦40,000'], ['Orders', '31'], ['Delivered', '24'], ['Cost per delivered', '₦1,667']] },
  },
  {
    job: 'Your team',
    lead: 'Everyone sees their part, and no more.',
    points: [
      'Roles you set yourself, from built-in starting points.',
      'Staff work at the locations you choose.',
      'An activity log of who did what, and when.',
      'Two-step sign-in for the whole team, or for chosen people.',
    ],
    slip: { title: 'Team', rows: [['Ada', 'owner'], ['Bisi', 'calls'], ['Kunle', 'packing, Ikeja'], ['Seyi', 'marketer']] },
  },
]

function FeaturesPage() {
  return (
    <>
      <header className="mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 lg:pt-20">
        <h1 className="max-w-4xl text-step-5 leading-none font-black tracking-tight text-balance sm:text-step-6">
          Everything between the ad and the cash.
        </h1>
        <p className="mt-7 max-w-[56ch] text-step-1 leading-relaxed text-ink/75">
          DukaOps is organised around the jobs your team already does every day. Here is what it does for each one.
        </p>
        <nav aria-label="Jobs on this page" className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
          {GROUPS.map((group) => (
            <a key={group.job} href={`#${slug(group.job)}`} className="text-lg font-semibold text-ballpoint underline decoration-rule decoration-2 underline-offset-4 hover:decoration-ballpoint">{group.job}</a>
          ))}
        </nav>
      </header>

      {GROUPS.map((group, index) => (
        <section key={group.job} id={slug(group.job)} className="scroll-mt-20 border-t border-rule">
          <div className={`mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-24 ${index % 2 === 1 ? 'lg:[&>figure]:order-first' : ''}`}>
            <div>
              <h2 className="text-step-4 leading-tight font-extrabold tracking-tight">{group.job}</h2>
              <p className="mt-3 text-step-1 font-semibold text-ink/85">{group.lead}</p>
              <ul className="mt-7 space-y-3.5">
                {group.points.map((point) => (
                  <li key={point} className="max-w-[56ch] border-l-3 border-rule pl-4 text-lg leading-relaxed text-ink/80">{point}</li>
                ))}
              </ul>
            </div>
            <PaperSlip {...group.slip} tilt={index % 2 === 0 ? 'right' : 'left'} className="mx-auto" />
          </div>
        </section>
      ))}

      <section className="border-t-2 border-ink">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-20 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="max-w-2xl text-step-4 leading-[1.1] font-extrabold tracking-tight text-balance">Try it with your own orders.</h2>
            <p className="mt-4 max-w-[52ch] text-lg text-ink/75">Free for founding stores. Setting up asks for your store, your first location, and how you confirm and deliver.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
            <CreateStore />
            <AskOnWhatsApp />
          </div>
        </div>
      </section>
    </>
  )
}

function slug(text: string) {
  return text.toLowerCase().replace(/[^a-z]+/g, '-')
}
