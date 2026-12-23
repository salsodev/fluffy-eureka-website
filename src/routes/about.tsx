import { createFileRoute } from '@tanstack/react-router'
import { Check, MessageCircle, Moon, PackageOpen, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Reveal } from '@/components/motion'
import { Photo } from '@/components/Photo'
import { Heading, Hero, PilotBand } from '@/components/Section'
import { cn, pageHead } from '@/lib'
import type { PhotoName } from '@/photos'

export const Route = createFileRoute('/about')({
  head: () => pageHead('About', 'DukaOps gives pay-on-delivery stores one place to run every order, handover and payment.', '/about'),
  component: AboutPage,
})

const DAY = [
  { time: '8 AM', icon: MessageCircle, text: 'Answer last night’s messages.' },
  { time: '11 AM', icon: Phone, text: 'Call to confirm. Call again.' },
  { time: '3 PM', icon: PackageOpen, text: 'Find out where the rider is.' },
  { time: '9 PM', icon: Moon, text: 'Count the money. Hope it adds up.' },
]

const PROMISES = [
  { name: 'We won’t hold your money.', text: 'Online payments go to your own account. Cash comes from your riders to you.' },
  { name: 'We won’t sell your information.', text: 'Or use your customers’ details for our own marketing.' },
  { name: 'We won’t surprise you with a bill.', text: 'You’ll hear the price and the date before anything is charged.' },
]

function AboutPage() {
  return (
    <>
      <Hero className="pb-44 text-center sm:pb-48 lg:pt-48 lg:pb-56">
        <div className="mx-auto max-w-5xl animate-rise">
          <h1 className="text-display leading-[0.95] tracking-[-0.04em]">For the ones who sell all day and count at night.</h1>
          <p className="mx-auto mt-7 max-w-2xl text-lead text-white/85">We’re building DukaOps for store owners who do every job in the business, and still have to know if today made money.</p>
        </div>
      </Hero>

      <section className="wrap relative -mt-32 lg:-mt-36" aria-label="An ordinary day for a store owner">
        <ol className="grid animate-rise overflow-hidden rounded-3xl bg-white shadow-[0_50px_90px_-50px_rgb(23_20_47/0.55)] ring-1 ring-ink/8 [animation-delay:160ms] sm:grid-cols-2 lg:grid-cols-4">
          {DAY.map((moment, index) => (
            <li key={moment.time} className={cn('border-line p-6 max-sm:not-first:border-t sm:p-8 sm:even:border-l lg:not-first:border-l', index > 1 && 'sm:max-lg:border-t')}>
              <span className={cn('flex h-12 w-12 items-center justify-center rounded-xl', index === 3 ? 'bg-ink text-marigold' : 'bg-sky text-cobalt')}><moment.icon className="h-5 w-5" aria-hidden /></span>
              <p className="mt-6 font-display text-3xl font-bold tracking-tight">{moment.time}</p>
              <p className="mt-1.5 text-lg leading-snug text-soft">{moment.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap grid items-center gap-12 py-24 lg:grid-cols-[1.1fr_1fr] lg:gap-24 lg:py-40">
        <div className="grid grid-cols-[1.35fr_1fr] items-end gap-3 sm:gap-5">
          <Reveal className="aspect-[4/5] overflow-hidden rounded-3xl"><Photo name="parcels" alt="A seller carrying a stack of boxes" className="object-[50%_20%]" /></Reveal>
          <div className="space-y-3 sm:space-y-5">
            <Reveal delay={120} className="aspect-square overflow-hidden rounded-3xl"><Photo name="open" alt="A customer smiling as she opens her parcel" sizes="(min-width: 64rem) 18rem, 40vw" /></Reveal>
            <Reveal delay={220} className="aspect-[4/5] overflow-hidden rounded-3xl"><Photo name="food" alt="A smiling food seller at her market stall" sizes="(min-width: 64rem) 18rem, 40vw" className="object-[45%_50%]" /></Reveal>
          </div>
        </div>
        <Reveal>
          <h2 className="text-title leading-[1.02] tracking-[-0.025em]">“Pay when you see it” is good for buyers. We’re making it good for sellers.</h2>
          <div className="mt-7 max-w-xl space-y-5 text-lead text-soft">
            <p>Customers here like to see what they bought before they pay. That’s fair. But it means your sale isn’t finished when someone says yes.</p>
            <p>It still has to be confirmed, packed, carried across town, paid for at a door, and brought back to you.</p>
            <p className="font-semibold text-ink">You shouldn’t have to hold all of that in your head.</p>
          </div>
        </Reveal>
      </section>

      <section className="px-3 sm:px-5"><div className="mx-auto max-w-[88rem] rounded-3xl bg-fog px-3 py-20 sm:px-8 lg:px-16 lg:py-28">
        <div className="max-sm:px-3"><Heading title="What we hold ourselves to." /></div>
        <ul className="mt-10 grid gap-3 sm:gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-12">
          <Value className="bg-cobalt text-white lg:col-span-7" name="Write it down" text="Most arguments in a store are about what happened. A record ends them kindly.">
            <div className="rounded-2xl bg-white p-5 text-ink">
              {[['Confirmed by phone', '10:12 AM'], ['Out with Musa', '1:40 PM'], ['Delivered, code matched', '3:26 PM']].map(([what, when]) => <p key={what} className="flex items-center gap-3 border-line py-2.5 not-first:border-t"><Check className="h-4 w-4 shrink-0 text-cobalt" strokeWidth={3} aria-hidden /><span className="flex-1 leading-snug font-medium">{what}</span><span className="text-sm whitespace-nowrap text-soft">{when}</span></p>)}
            </div>
          </Value>
          <Value className="lg:col-span-5" photo="ride" name="Be fair to good people" text="Honest riders and marketers should be able to prove their work in seconds." />
          <Value className="lg:col-span-5" photo="team" name="Speak plainly" text="If a screen needs explaining, we have not finished it." />
          <Value className="bg-ink text-white lg:col-span-7" name="Start with the work" text="Open DukaOps and it should tell you what to do next, not make you look for it.">
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {[['3', 'to confirm'], ['2', 'to pack'], ['1', 'to send again']].map(([n, what]) => <p key={what} className="rounded-2xl bg-white/10 p-4 leading-tight sm:p-5"><span className="block font-display text-4xl font-bold text-marigold sm:text-5xl">{n}</span><span className="mt-2 block text-[0.9375rem] text-white/85">{what}</span></p>)}
            </div>
          </Value>
        </ul>
      </div></section>

      <section className="wrap py-24 lg:py-36">
        <h2 className="sr-only">What we won’t do</h2>
        <ul className="divide-y divide-line border-y border-line">
          {PROMISES.map((item) => (
            <li key={item.name} className="grid gap-x-16 gap-y-3 py-9 lg:grid-cols-[1.5fr_1fr] lg:items-center lg:py-11">
              <h3 className="text-title leading-[1.02] tracking-[-0.025em]">{item.name}</h3><p className="text-lead text-soft">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <PilotBand />
    </>
  )
}

/** One belief: over a photo, or beside a small piece of the product. */
function Value({ name, text, photo, className, children }: { name: string; text: string; photo?: PhotoName; className?: string; children?: ReactNode }) {
  return (
    <li className={cn('relative flex min-h-104 flex-col justify-between gap-10 overflow-hidden rounded-3xl p-6 sm:p-9 lg:min-h-112', photo && 'justify-end text-white', className)}>
      {photo && <><Photo name={photo} alt="" sizes="(min-width: 64rem) 34rem, 94vw" className="absolute inset-0" /><div className="absolute inset-0 bg-linear-to-t from-ink/95 via-ink/40 via-50% to-transparent" /></>}
      <div className="relative"><h3 className="text-3xl tracking-tight sm:text-4xl">{name}</h3><p className="mt-3 max-w-md text-lead text-white/85">{text}</p></div>
      {children}
    </li>
  )
}
