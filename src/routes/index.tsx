import { Link, createFileRoute } from '@tanstack/react-router'
import { AskOnWhatsApp, CreateStore } from '@/components/Action'
import { Connections } from '@/components/Connections'
import { DayChat } from '@/components/DayChat'
import { DayClose } from '@/components/DayClose'
import { Faq } from '@/components/Faq'
import { HeroScene } from '@/components/HeroScene'
import { Reveal } from '@/components/motion'
import { OrderRoute } from '@/components/OrderRoute'
import { Photo } from '@/components/Photo'
import { Heading, PilotBand } from '@/components/Section'
import { pageHead } from '@/lib'
import { whatsappLink } from '@/site.config'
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
  { photo: 'fashion', alt: 'Two women in a fashion studio, one holding folded garments', name: 'Fashion', text: 'Every size and colour has its own stock, so “medium in blue” is never a guess.', className: 'lg:col-span-5 lg:row-span-2', position: 'object-[38%_50%]' },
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
        <div className="on-dark mx-auto grid max-w-[88rem] items-center gap-12 rounded-3xl bg-cobalt px-6 pt-14 pb-40 text-white sm:px-12 sm:pb-20 lg:grid-cols-[1.12fr_1fr] lg:gap-20 lg:px-20 lg:py-20">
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

      <section className="wrap py-24 lg:py-32">
        <DayChat>
          <Heading title="You know these messages." lead="They arrive all day, and each one asks you to take somebody’s word for it. Here is the same day with the record beside it." />
        </DayChat>
      </section>

      <section id="how-it-works" className="wrap scroll-mt-20 pb-28 lg:pb-40">
        <Heading title="One parcel, six pairs of hands." lead="Scroll along with Chika’s order. Each person does their part, and the next one always knows where things stand." className="mb-16 lg:mb-24" />
        <OrderRoute />
      </section>

      <section className="on-dark bg-ink text-white">
        <div className="wrap py-20 lg:py-28"><DayClose /></div>
      </section>

      <section className="wrap py-24 lg:py-36">
        <Heading title="Whatever you sell, it fits the way you sell it." />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[22rem_24rem] lg:gap-5">
          {STORES.map((store, index) => (
            <li key={store.name} className={store.className}>
              <Reveal delay={index * 90} className="h-full">
                <div className="group relative h-104 overflow-hidden rounded-3xl text-white lg:h-full">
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
        <Link to="/features" className="text-link mt-10 inline-block text-lg">See everything it does</Link>
      </section>

      <section className="border-y border-line bg-fog">
        <div className="wrap py-20 lg:py-28">
          <Heading title="Keep the tools you already use." lead="Connect your own accounts. Payments go straight to you, and DukaOps never holds your money." className="mb-12 lg:mb-14" />
          <Connections />
        </div>
      </section>

      <section className="wrap py-24 lg:py-32">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-6 lg:mb-14">
          <Heading title="Before you ask." lead="The questions store owners usually start with." />
          <Reveal><p className="max-w-xs text-soft">Not here? <a href={whatsappLink('Hi DukaOps, I have a question.')} target="_blank" rel="noreferrer" className="text-link">Ask us on WhatsApp</a> and a person will answer.</p></Reveal>
        </div>
        <Faq items={QUESTIONS} columns />
      </section>

      <PilotBand />
    </>
  )
}
