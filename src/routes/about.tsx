import { createFileRoute } from '@tanstack/react-router'
import { Reveal } from '@/components/motion'
import { Photo } from '@/components/Photo'
import { PageTop, PilotBand } from '@/components/Section'
import { pageHead } from '@/lib'

export const Route = createFileRoute('/about')({
  head: () => pageHead('About', 'DukaOps gives pay-on-delivery stores a dependable record of every order, handover and payment.', '/about'),
  component: AboutPage,
})

const PRINCIPLES = [
  { name: 'Write it down', text: 'Most arguments in a store are about what happened. A record ends them kindly.', tint: 'bg-mint' },
  { name: 'Be fair to good people', text: 'Honest riders and marketers should be able to prove their work in seconds.', tint: 'bg-peach' },
  { name: 'Speak plainly', text: 'If a screen needs explaining, we have not finished it.', tint: 'bg-lilac' },
  { name: 'Your business is yours', text: 'You connect your own accounts and can take your records with you. We never hold your money.', tint: 'bg-butter' },
]

function AboutPage() {
  return (
    <>
      <PageTop tint="bg-peach" title="For the ones who sell all day and count at night." lead="DukaOps is for the store owner who answers messages, chases riders and still has to know if today made money.">
        <div className="aspect-[4/5] max-h-[36rem] w-full animate-open overflow-hidden rounded-[2rem] lg:justify-self-end"><Photo name="lagos" alt="A woman laughing in a bright Ankara dress on a Lagos street" eager className="object-[50%_25%]" /></div>
      </PageTop>

      <section className="wrap grid gap-8 py-24 lg:grid-cols-[1fr_1.35fr] lg:gap-20 lg:py-32">
        <Reveal><h2 className="text-title leading-[1.02] tracking-[-0.025em]">Why we are building this</h2></Reveal>
        <Reveal className="space-y-6 text-xl leading-relaxed text-soft sm:text-2xl sm:leading-relaxed">
          <p>Customers here like to see what they bought before they pay. It is a good way to shop. It is a hard way to run a store.</p>
          <p>The sale isn’t finished when someone says yes. It has to be confirmed, packed, carried across town, paid for at a door, and brought back to you.</p>
          <p className="font-medium text-ink">We think a store should be able to grow without its owner having to remember all of that.</p>
        </Reveal>
      </section>

      <section className="wrap pb-24 lg:pb-32">
        <Reveal><h2 className="text-title leading-[1.02] tracking-[-0.025em]">What we hold ourselves to</h2></Reveal>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:gap-5">
          {PRINCIPLES.map((item, index) => (
            <li key={item.name}><Reveal delay={index * 90} className="h-full"><div className={`h-full rounded-[2rem] p-8 sm:p-10 ${item.tint}`}><h3 className="text-3xl tracking-tight">{item.name}</h3><p className="mt-3 max-w-md text-lg text-ink/80">{item.text}</p></div></Reveal></li>
          ))}
        </ul>
      </section>

      <PilotBand />
    </>
  )
}
