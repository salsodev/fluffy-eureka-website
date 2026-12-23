import { Link, createFileRoute } from '@tanstack/react-router'
import { AskOnWhatsApp, CreateStore } from '@/components/Action'
import { Connections } from '@/components/Connections'
import { DayClose } from '@/components/DayClose'
import { Faq } from '@/components/Faq'
import { HeroScene } from '@/components/HeroScene'
import { Reveal } from '@/components/motion'
import { OrderRoute } from '@/components/OrderRoute'
import { Photo } from '@/components/Photo'
import { Heading, PilotBand, SplitHeading, Stage } from '@/components/Section'
import { StoreMorning } from '@/components/StoreMorning'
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
      <section className="px-3 pt-3 sm:px-5 sm:pt-5">
        <div className="on-dark mx-auto grid max-w-[88rem] rounded-3xl bg-cobalt text-white lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col justify-center px-6 pt-32 pb-12 sm:px-12 sm:pt-40 lg:py-36 lg:pr-32 lg:pl-20">
            <h1 className="animate-rise text-[clamp(3rem,1.5rem+5.6vw,6rem)] leading-[0.92] tracking-[-0.045em]">From “I’ll take it” to cash in hand.</h1>
            <p className="mt-7 max-w-lg animate-rise text-lead text-white/85 [animation-delay:120ms]">Confirm, deliver and collect on every order, and always know who has the parcel and who has the money.</p>
            <div className="mt-9 flex animate-rise flex-wrap gap-3 [animation-delay:220ms]">
              <CreateStore inverse />
              <AskOnWhatsApp inverse />
            </div>
            <p className="mt-5 animate-rise text-white/75 [animation-delay:300ms]">Free for stores in the pilot. No card needed.</p>
          </div>
          <HeroScene />
        </div>
      </section>

      <section className="pt-48 lg:pt-36">
        <SplitHeading title="Open your store. See what needs you.">DukaOps starts your day with the work that is waiting. Do it here, and the order, the stock and the money stay in step.</SplitHeading>
        <Stage className="mt-10 bg-fog p-3 sm:p-8 lg:mt-14 lg:p-16"><StoreMorning /></Stage>
      </section>

      <section id="how-it-works" className="scroll-mt-20 pt-24 lg:pt-40">
        <SplitHeading title="One parcel, six pairs of hands.">Scroll along with Chika’s order. Each person does their part, and the next one always knows where things stand.</SplitHeading>
        <div className="wrap mt-14 lg:mt-24"><OrderRoute /></div>
      </section>

      <section className="pt-28 lg:pt-44">
        <Stage className="on-dark bg-ink px-5 py-16 text-white sm:px-12 lg:px-20 lg:py-24"><DayClose /></Stage>
      </section>

      <section className="pt-24 lg:pt-40">
        <SplitHeading title="Whatever you sell, it fits the way you sell it.">Clothes, creams, food or furniture: the sizes, dates and delivery prices work the way your goods do. <Link to="/features" className="text-link">See every feature</Link></SplitHeading>
        <Stage className="mt-10 lg:mt-14">
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12 lg:grid-rows-[23rem_25rem]">
            {STORES.map((store, index) => (
              <li key={store.name} className={store.className}>
                <Reveal delay={index * 90} className="h-full">
                  <div className="group relative h-104 overflow-hidden rounded-3xl text-white lg:h-full">
                    <Photo name={store.photo} alt={store.alt} sizes="(min-width: 64rem) 48rem, (min-width: 40rem) 48vw, 96vw" className={`absolute inset-0 transition-transform duration-700 ease-out-soft group-hover:scale-105 ${store.position ?? ''}`} />
                    <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/35 via-45% to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                      <h3 className="text-3xl tracking-tight lg:text-4xl">{store.name}</h3>
                      <p className="mt-1.5 max-w-sm leading-snug text-white/90">{store.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Stage>
      </section>

      <section className="pt-24 lg:pt-40">
        <SplitHeading title="Keep the tools you already use.">Connect your own accounts. Payments go straight to you, and DukaOps never holds your money.</SplitHeading>
        <Stage className="mt-10 bg-fog px-4 py-12 sm:px-10 lg:mt-14 lg:px-16 lg:py-20"><Connections /></Stage>
      </section>

      <section className="wrap grid gap-10 py-24 lg:grid-cols-[1fr_1.45fr] lg:gap-20 lg:py-40">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Heading title="Before you ask." lead="The questions store owners usually start with." />
          <a href={whatsappLink('Hi DukaOps, I have a question.')} target="_blank" rel="noreferrer" className="group mt-9 flex items-center gap-4 rounded-3xl bg-fog p-4 pr-6 transition-colors hover:bg-sky">
            <span className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl"><Photo name="desk" alt="" sizes="5rem" className="object-[55%_30%]" /></span>
            <span className="leading-snug"><span className="block text-lg font-semibold">Is yours not here?</span><span className="mt-0.5 block text-soft">Ask us on WhatsApp and a person will answer.</span></span>
          </a>
        </div>
        <Faq items={QUESTIONS} />
      </section>

      <PilotBand />
    </>
  )
}
