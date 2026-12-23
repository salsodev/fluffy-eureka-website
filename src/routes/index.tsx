import { Link, createFileRoute } from '@tanstack/react-router'
import { AskOnWhatsApp, CreateStore } from '@/components/Action'
import { Excuses } from '@/components/Excuses'
import { Faq } from '@/components/Faq'
import { HeroScene } from '@/components/HeroScene'
import { Reveal } from '@/components/motion'
import { OrderRoute } from '@/components/OrderRoute'
import { Photo } from '@/components/Photo'
import { CashScreen } from '@/components/Product'
import { Heading, PilotBand } from '@/components/Section'
import { pageHead } from '@/lib'
import type { PhotoName } from '@/photos'

export const Route = createFileRoute('/')({
  head: () => pageHead(
    'DukaOps: from “I’ll take it” to cash in hand',
    'DukaOps helps Nigerian stores that sell on pay on delivery confirm, deliver and collect on every order, and see who is holding the parcel and the cash.',
    '/',
  ),
  component: HomePage,
})

const STORES: Array<{ photo: PhotoName; alt: string; name: string; text: string; className: string; position?: string }> = [
  { photo: 'fashion', alt: 'A smiling trader in a stall of cloth and handmade bags', name: 'Fashion', text: 'Every size and colour has its own stock, so “medium in blue” is never a guess.', className: 'lg:col-span-5 lg:row-span-2' },
  { photo: 'beauty', alt: 'A woman painting her nails at a table with a mirror', name: 'Beauty', text: 'Follow batches and expiry dates, and sell the oldest first.', className: 'lg:col-span-7', position: 'object-[50%_30%]' },
  { photo: 'food', alt: 'A smiling food seller at her market stall', name: 'Food', text: 'Price delivery by state and know what is running low.', className: 'lg:col-span-3', position: 'object-[50%_45%]' },
  { photo: 'parcels', alt: 'A seller carrying a stack of boxes', name: 'Home and gifts', text: 'Send from any shop or store you keep goods in.', className: 'lg:col-span-4', position: 'object-[50%_25%]' },
]

const QUESTIONS = [
  { question: 'Do my riders need an app?', answer: 'No. They open a link in their phone’s browser, see the parcel, and enter the customer’s code when it is delivered.' },
  { question: 'What if the customer loses the code?', answer: 'Send it again. If that is not possible, your staff can confirm the delivery with a reason, and the reason stays on the record.' },
  { question: 'I only sell on Instagram and WhatsApp. Is this for me?', answer: 'Yes. DukaOps gives you order forms with their own links to drop in your bio, your ads or a chat. If you also run Shopify, WooCommerce or Wix, those orders come in too.' },
  { question: 'Can customers pay online?', answer: 'Yes. Connect your own Paystack, Flutterwave, Monnify or OPay account. The money goes to you, never through us.' },
  { question: 'What can my marketers see?', answer: 'Only their own forms, campaigns, results and pay. Managers see everyone’s.' },
  { question: 'What will it cost after the pilot?', answer: <>We have not set a price yet. You will hear it from us, with a date, before anything is charged. <Link to="/pricing" className="text-link">More on pricing</Link></> },
]

function HomePage() {
  return (
    <>
      <section className="px-3 sm:px-5">
        <div className="on-dark mx-auto grid max-w-[88rem] items-center gap-12 rounded-[2rem] bg-cobalt px-6 pt-14 pb-40 text-white sm:px-12 sm:pb-20 lg:grid-cols-[1.12fr_1fr] lg:gap-20 lg:px-20 lg:py-20">
          <div>
            <h1 className="animate-rise text-display leading-[0.93] tracking-[-0.04em]">From “I’ll take it” to cash in hand.</h1>
            <p className="mt-7 max-w-xl animate-rise text-lead text-white/85 [animation-delay:120ms]">For stores that sell first and get paid at the door. DukaOps helps you confirm, deliver and collect on every order, and shows you who has the parcel and who has the money.</p>
            <div className="mt-9 flex animate-rise flex-wrap gap-3 [animation-delay:220ms]">
              <CreateStore inverse />
              <AskOnWhatsApp inverse />
            </div>
          </div>
          <HeroScene />
        </div>
      </section>

      <section className="wrap grid gap-14 py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-24 lg:py-36">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Heading title="You know these messages." lead="Every seller does. The hard part is that you can’t argue with them, because nothing was written down. DukaOps writes it down." />
        </div>
        <Excuses />
      </section>

      <section id="how-it-works" className="wrap scroll-mt-20 pb-28 lg:pb-40">
        <Heading title="One parcel, six pairs of hands." lead="Scroll along with Chika’s order. Each person does their part, and the next one always knows where things stand." className="mb-16 lg:mb-24" />
        <OrderRoute />
      </section>

      <section className="px-3 sm:px-5">
        <div className="mx-auto max-w-[88rem] rounded-[2rem] bg-butter px-4 py-16 sm:px-12 lg:px-20 lg:py-24">
          <div className="grid gap-6 px-2 sm:px-0 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
            <Heading title="End the day knowing what is still out there." />
            <Reveal><p className="text-lead text-ink/80">No calling round to add it up. Every naira collected at a door sits against a name until it reaches you.</p></Reveal>
          </div>
          <Reveal className="mt-12"><CashScreen /></Reveal>
          <p className="mt-5 px-2 text-sm text-ink/70 sm:px-0">The cash screen in DukaOps, with example names and amounts.</p>
        </div>
      </section>

      <section className="wrap py-24 lg:py-36">
        <Heading title="Whatever you sell, it fits the way you sell it." />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[22rem_24rem] lg:gap-5">
          {STORES.map((store, index) => (
            <li key={store.name} className={store.className}>
              <Reveal delay={index * 90} className="h-full">
                <div className="group relative h-104 overflow-hidden rounded-[2rem] text-white lg:h-full">
                  <Photo name={store.photo} alt={store.alt} sizes="(min-width: 64rem) 45rem, (min-width: 40rem) 46vw, 92vw" className={`absolute inset-0 transition-transform duration-700 ease-out-soft group-hover:scale-105 ${store.position ?? ''}`} />
                  <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/35 via-45% to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <h3 className="text-3xl tracking-tight">{store.name}</h3>
                    <p className="mt-1.5 max-w-sm leading-snug text-white/90">{store.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-14 flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
          <p className="max-w-2xl text-lead text-soft">Works with <strong className="font-semibold text-ink">Paystack, Flutterwave, Monnify, OPay, Shopify, WooCommerce, Wix</strong> and <strong className="font-semibold text-ink">Terminal Africa</strong>.</p>
          <Link to="/features" className="text-link text-lg">See everything it does</Link>
        </Reveal>
      </section>

      <section className="px-3 sm:px-5">
        <div className="mx-auto grid max-w-[88rem] gap-12 rounded-[2rem] bg-sky px-5 py-16 sm:px-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:px-20 lg:py-24">
          <Heading title="Before you ask." lead="Something else? Send us a WhatsApp message. A person answers." />
          <Faq items={QUESTIONS} />
        </div>
      </section>

      <div className="h-3 sm:h-5" />
      <PilotBand />
    </>
  )
}
