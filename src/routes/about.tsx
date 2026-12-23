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
  { name: 'Write it down', text: 'Most arguments in a store are about what happened. A record ends them kindly.' },
  { name: 'Be fair to good people', text: 'Honest riders and marketers should be able to prove their work in seconds.' },
  { name: 'Speak plainly', text: 'If a screen needs explaining, we have not finished it.' },
  { name: 'Your business is yours', text: 'You connect your own accounts and can take your records with you. We never hold your money.' },
]

function AboutPage() {
  return (
    <>
      <PageTop title="For the ones who sell all day and count at night." lead="DukaOps is for the store owner who answers messages, chases riders and still has to know if today made money.">
        <div className="aspect-[4/5] max-h-[40rem] w-full max-w-[32rem] animate-open overflow-hidden rounded-3xl lg:justify-self-end"><Photo name="portrait" alt="A smiling woman in an orange jacket with her arms folded" eager className="object-[50%_20%]" /></div>
      </PageTop>

      <section className="border-t border-line"><div className="wrap grid gap-8 py-24 lg:grid-cols-[1fr_1.35fr] lg:gap-20 lg:py-32">
        <Reveal><h2 className="text-title leading-[1.02] tracking-[-0.025em]">Why we are building this</h2></Reveal>
        <Reveal className="space-y-6 text-xl leading-relaxed text-soft sm:text-2xl sm:leading-relaxed">
          <p>Customers here like to see what they bought before they pay. It is a good way to shop. It is a hard way to run a store.</p>
          <p>The sale isn’t finished when someone says yes. It has to be confirmed, packed, carried across town, paid for at a door, and brought back to you.</p>
          <p className="font-medium text-ink">We think a store should be able to grow without its owner having to remember all of that.</p>
        </Reveal>
      </div></section>

      <section className="border-t border-line bg-fog">
        <div className="wrap py-24 lg:py-32">
          <Reveal><h2 className="text-title leading-[1.02] tracking-[-0.025em]">What we hold ourselves to</h2></Reveal>
          <dl className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((item, index) => (
              <Reveal key={item.name} delay={index * 90} className="border-t-2 border-ink pt-5"><dt className="font-display text-2xl font-bold tracking-tight">{item.name}</dt><dd className="mt-3 text-soft">{item.text}</dd></Reveal>
            ))}
          </dl>
        </div>
      </section>

      <div className="h-3 sm:h-5" />
      <PilotBand />
    </>
  )
}
