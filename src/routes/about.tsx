import { createFileRoute } from '@tanstack/react-router'
import { AskOnWhatsApp, CreateStore } from '@/components/Action'
import { pageHead } from '@/lib'

export const Route = createFileRoute('/about')({
  head: () => pageHead('About', 'Why DukaOps exists: pay on delivery runs on trust, and trust needs proof.', '/about'),
  component: AboutPage,
})

const BELIEFS = [
  {
    title: 'Proof, not trust.',
    text: 'Good riders and honest marketers lose nothing when their work is written down. Everyone else stops being a mystery.',
  },
  {
    title: 'Plain words.',
    text: 'If a screen needs a training session, it’s our fault. DukaOps says “order item”, not “line”, and “handed in”, not “remitted”.',
  },
  {
    title: 'Built with the stores that use it.',
    text: 'Founding stores talk to us directly. What gets in their way is what we build next.',
  },
]

function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-14 pb-24 sm:px-8 lg:pt-20">
      <h1 className="max-w-4xl text-step-5 leading-none font-black tracking-tight text-balance sm:text-step-6">
        Pay on delivery runs on trust. Trust needs proof.
      </h1>

      <div className="mt-12 max-w-[62ch] space-y-6 text-step-1 leading-relaxed text-ink/80">
        <p>
          Most online shopping in Nigeria is paid for at the door. Customers like it because they see what they bought before they pay. Sellers live with what it costs them: orders that are never confirmed, parcels that come back, and cash that takes days to come home.
        </p>
        <p>
          Every one of those losses happens between two people. An order passes from the ad to the person who calls, to the packer, to the rider, to the customer, and back to you as cash. When nobody writes the handovers down, nobody can say where it went wrong.
        </p>
        <p>
          DukaOps writes them down. Not to catch anyone out, but so the business can grow past the point where the owner checks everything personally.
        </p>
      </div>

      <section className="mt-20 border-t-2 border-ink pt-12">
        <h2 className="text-step-4 font-extrabold tracking-tight">What we believe</h2>
        <dl className="mt-10 grid gap-10 md:grid-cols-3">
          {BELIEFS.map((belief) => (
            <div key={belief.title}>
              <dt className="text-step-2 font-bold">{belief.title}</dt>
              <dd className="mt-3 text-lg leading-relaxed text-ink/75">{belief.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-20 flex flex-col items-start gap-8 rounded-sm bg-canary px-7 py-12 sm:px-12 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="max-w-xl text-step-4 leading-tight font-extrabold tracking-tight">Become a founding store.</h2>
          <p className="mt-4 max-w-[50ch] text-lg leading-relaxed">Free while we pilot, with a person on WhatsApp and a say in what we build.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
          <CreateStore tone="ink" />
          <AskOnWhatsApp message="Hi DukaOps, I’d like to be a founding store." />
        </div>
      </section>
    </div>
  )
}
