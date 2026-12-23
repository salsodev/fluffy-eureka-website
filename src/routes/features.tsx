import { createFileRoute } from '@tanstack/react-router'
import { CallAnswers } from '@/components/features/CallAnswers'
import { DeliveryCode } from '@/components/features/DeliveryCode'
import { Job } from '@/components/features/Job'
import { MarketerPay } from '@/components/features/MarketerPay'
import { OrderForm } from '@/components/features/OrderForm'
import { ProfitSteps } from '@/components/features/ProfitSteps'
import { RoleMenus } from '@/components/features/RoleMenus'
import { StockGrid } from '@/components/features/StockGrid'
import { Hero, PilotBand } from '@/components/Section'
import { JOBS } from '@/jobs'
import { pageHead } from '@/lib'

export const Route = createFileRoute('/features')({
  head: () => pageHead(
    'Features',
    'Order forms, phone confirmation, rider and courier delivery, cash hand-ins, stock, purchasing, marketer results and staff roles in one system.',
    '/features',
  ),
  component: FeaturesPage,
})

function FeaturesPage() {
  return (
    <>
      <Hero className="pb-10 sm:pb-12 lg:pt-44">
        <div className="grid animate-rise gap-x-16 gap-y-7 lg:grid-cols-[1.6fr_1fr] lg:items-end">
          <h1 className="text-display leading-[0.95] tracking-[-0.04em]">Your whole store, working together.</h1>
          <p className="text-lead text-white/85">Seven jobs, usually spread over chats, notebooks and memory. Here they share one record. Every example on this page works, so try them.</p>
        </div>
        <ul className="mt-12 grid animate-rise grid-cols-2 gap-2 [animation-delay:140ms] sm:grid-cols-4 lg:mt-20 lg:grid-cols-7 lg:gap-3">
          {JOBS.map((job) => (
            <li key={job.id} className="max-sm:last:col-span-2"><a href={`#${job.id}`} className="flex h-full items-center gap-3 rounded-2xl bg-white/10 p-4 leading-tight font-semibold transition-colors duration-200 hover:bg-white hover:text-ink lg:min-h-34 lg:flex-col lg:items-start lg:justify-between"><job.icon className="h-5 w-5 shrink-0 lg:h-6 lg:w-6" aria-hidden />{job.name}</a></li>
          ))}
        </ul>
      </Hero>

      <Job id="orders" title="An order form that already knows the delivery price." lead="Customers pick a state, see the full amount, and the order lands in your list. No more “how much to Ibadan?”"
        person={{ photo: 'order', alt: 'A customer smiling at her phone' }}
        points={[
          { name: 'One link, anywhere', text: 'Put it in your bio, your ads or a chat, or place the form on a website.' },
          { name: 'Online stores too', text: 'Orders from Shopify, WooCommerce and Wix join the same list.' },
          { name: 'Offers', text: 'Discount codes, automatic discounts, combos and free delivery above an amount.' },
          { name: 'Online payment', text: 'Through your own Paystack, Flutterwave, Monnify or OPay account.' },
        ]}><OrderForm /></Job>

      <Job id="confirmation" flip title="Ask before the rider leaves." lead="A short call saves a wasted trip. Tap what the customer said, and the order and the stock follow."
        person={{ photo: 'call', alt: 'A call agent in a headset, laughing' }}
        points={[
          { name: 'Call list', text: 'Every order waiting for a call, with the number ready to dial.' },
          { name: 'Notes', text: 'What the customer said stays on the order for the next person.' },
          { name: 'Stock set aside', text: 'Confirmed items are held, so they can’t be sold twice.' },
          { name: 'Your own rule', text: 'Call every order, or let them go straight through.' },
        ]}><CallAnswers /></Job>

      <Job id="delivery" tone="cobalt" title="Delivered means the customer said so." lead="Your rider opens the parcel in their phone’s browser. The customer’s code closes it. Go on, be the rider."
        person={{ photo: 'ride', alt: 'A delivery rider on a motorbike holding a parcel' }}
        points={[
          { name: 'No app for riders', text: 'Riders and couriers work from a link.' },
          { name: 'If the code is lost', text: 'Send it again, or let staff confirm with a reason that stays on record.' },
          { name: 'Failed attempts', text: 'Recorded with why, so the order can be tried again or brought back.' },
          { name: 'Any courier', text: 'Your riders, a local company, or a booking through Terminal Africa.' },
        ]}><DeliveryCode /></Job>

      <Job id="cash" title="See what you made, not just what you sold." lead="DukaOps follows the cash from each rider’s hand to yours, then takes off everything it cost to earn."
        points={[
          { name: 'Who is holding cash', text: 'What each rider and courier has, and for how long.' },
          { name: 'Pay-in deadlines', text: 'Set how long a courier may hold cash and be told when they pass it.' },
          { name: 'Expenses', text: 'Rent, salaries, packaging and courier bills count too.' },
          { name: 'Any period', text: 'Profit and loss for the days you choose.' },
        ]}><ProfitSteps /></Job>

      <Job id="stock" flip title="Medium in blue? You’ll know." lead="Every size and colour is counted at every place you keep goods. Orders, returns and transfers change the count for you."
        person={{ photo: 'pack', alt: 'A man packing a parcel' }}
        points={[
          { name: 'Locations', text: 'Separate stock for each shop and store, with transfers between them.' },
          { name: 'Buying', text: 'Purchase orders, goods received and supplier returns.' },
          { name: 'Low stock', text: 'Set a level for each item and be told when it falls below.' },
          { name: 'Expiry dates', text: 'Follow batches, and sell the soonest to expire first.' },
        ]}><StockGrid /></Job>

      <Job id="marketers" tone="ink" title="Pay for orders that landed." lead="Commission is earned on delivery, never on a promise. Move the slider and see what each result is worth."
        person={{ photo: 'desk', alt: 'A woman on a phone call at her desk', position: 'object-[50%_30%]' }}
        points={[
          { name: 'Campaign links', text: 'Each campaign’s orders are counted for the marketer who brought them.' },
          { name: 'Ad spend', text: 'Spend needs proof and a manager’s approval before it counts.' },
          { name: 'Claims', text: 'A marketer can claim an order with evidence. A manager decides.' },
          { name: 'Payouts', text: 'The marketer confirms each payment arrived.' },
        ]}><MarketerPay /></Job>

      <Job id="team" title="Everyone sees their own work." lead="Give people a role and DukaOps shows them what it needs. The rest stays with you."
        points={[
          { name: 'Your own roles', text: 'Use ours, change them, or make new ones.' },
          { name: 'Locations', text: 'Limit staff to the places where they work.' },
          { name: 'Two-step sign-in', text: 'Ask everyone for it, or only some.' },
          { name: 'Activity log', text: 'Who did what, and when, across the store.' },
        ]}><RoleMenus /></Job>

      <div className="h-24 lg:h-36" />
      <PilotBand />
    </>
  )
}
