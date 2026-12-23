import { Link, createFileRoute } from '@tanstack/react-router'
import { AskOnWhatsApp, CreateStore } from '@/components/Action'
import { Faq } from '@/components/Faq'
import { Goods } from '@/components/Goods'
import { HeroScene } from '@/components/HeroScene'
import { JobBoard } from '@/components/JobBoard'
import { Reveal } from '@/components/motion'
import { OrderRoute } from '@/components/OrderRoute'
import { Photo } from '@/components/Photo'
import { Heading, PilotBand, SplitHeading, Stage } from '@/components/Section'
import { StoreDay } from '@/components/StoreDay'
import { WorksWith } from '@/components/WorksWith'
import { pageHead } from '@/lib'
import { whatsappLink } from '@/site.config'

export const Route = createFileRoute('/')({
  head: () => pageHead(
    'DukaOps: from “I’ll take it” to cash in hand',
    'DukaOps helps Nigerian stores that sell on pay on delivery confirm, deliver and collect on every order, and see who is holding the parcel and the cash.',
    '/',
  ),
  component: HomePage,
})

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
        <div className="on-dark mx-auto max-w-[88rem] rounded-3xl bg-cobalt px-5 pt-32 pb-64 text-center text-white sm:px-12 sm:pt-40 lg:pt-36 lg:pb-96">
          <h1 className="animate-rise text-[clamp(3rem,1.2rem+6.6vw,7rem)] leading-[0.92] tracking-[-0.045em]"><span className="lg:block">From “I’ll take it”</span> <span className="lg:block">to cash in hand.</span></h1>
          <p className="mx-auto mt-7 max-w-2xl animate-rise text-lead text-white/85 [animation-delay:120ms]">Confirm, deliver and collect on every order, and always know who has the parcel and who has the money.</p>
          <div className="mt-8 flex animate-rise flex-wrap justify-center gap-3 [animation-delay:220ms]">
            <CreateStore inverse />
            <AskOnWhatsApp inverse />
          </div>
          <p className="mt-4 animate-rise text-white/75 [animation-delay:300ms]">Free for stores in the pilot. No card needed.</p>
        </div>
        <div className="-mt-52 px-3 sm:px-8 lg:-mt-84 lg:px-12"><HeroScene /></div>
      </section>

      <section className="pt-14 lg:pt-16" aria-label="Works with"><WorksWith /></section>

      <section id="how-it-works" className="scroll-mt-20 pt-24 lg:pt-36">
        <Reveal className="wrap text-center">
          <h2 className="text-title leading-[1.02] tracking-[-0.025em]">One parcel, six pairs of hands.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lead text-soft">Scroll along with Chika’s order. Each person does their part, and the next one always knows where things stand.</p>
        </Reveal>
        <div className="wrap mt-14 lg:mt-20"><OrderRoute /></div>
      </section>

      <section className="pt-28 lg:pt-36"><StoreDay /></section>

      <section className="pt-24 lg:pt-36">
        <SplitHeading title="Every job behind the order, in one place.">The orders, the calls, the riders, the shelves and the people. Pick a job to try it. <Link to="/features" className="text-link">See every feature</Link></SplitHeading>
        <Stage className="mt-10 lg:mt-14"><JobBoard /></Stage>
      </section>

      <section className="pt-24 lg:pt-36">
        <Heading title="Whatever you sell, it fits the way you sell it." className="wrap max-w-[80rem]" />
        <Stage className="mt-10 lg:mt-12"><Goods /></Stage>
      </section>

      <section className="wrap grid gap-10 py-24 lg:grid-cols-[1fr_1.45fr] lg:gap-20 lg:py-36">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Heading title="Before you ask." lead="The questions store owners usually start with." />
          <a href={whatsappLink('Hi DukaOps, I have a question.')} target="_blank" rel="noreferrer" className="group mt-9 flex items-center gap-4 rounded-3xl bg-fog p-4 pr-6 transition-colors hover:bg-sky">
            <span className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl"><Photo name="call" alt="" sizes="5rem" className="object-[45%_20%]" /></span>
            <span className="leading-snug"><span className="block text-lg font-semibold">Is yours not here?</span><span className="mt-0.5 block text-soft">Ask us on WhatsApp and a person will answer.</span></span>
          </a>
        </div>
        <Faq items={QUESTIONS} />
      </section>

      <PilotBand />
    </>
  )
}
