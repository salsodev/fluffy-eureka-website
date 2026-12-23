import type { ReactNode } from 'react'
import { cn } from '@/lib'
import { AskOnWhatsApp, CreateStore } from './Action'

/** A section's heading and its short lead. */
export function Heading({ title, lead, className }: { title: string; lead?: ReactNode; className?: string }) {
  return (
    <div className={cn('max-w-2xl', className)}>
      <h2 className="text-title leading-[1.12] tracking-tight">{title}</h2>
      {lead && <p className="mt-4 text-lead text-slate">{lead}</p>}
    </div>
  )
}

/** The top of an inner page. */
export function PageTop({ title, lead, children }: { title: string; lead: ReactNode; children?: ReactNode }) {
  return (
    <header className="wrap pt-16 pb-14 lg:pt-24 lg:pb-20">
      <h1 className="max-w-4xl text-display leading-[1.04] tracking-[-0.03em]">{title}</h1>
      <p className="mt-6 max-w-2xl text-lead text-slate">{lead}</p>
      {children}
    </header>
  )
}

/** The closing invitation, above the footer on every selling page. */
export function PilotBand() {
  return (
    <section className="on-navy bg-navy text-white">
      <div className="wrap grid gap-10 py-20 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:py-24">
        <div>
          <h2 className="max-w-xl text-title leading-[1.12] tracking-tight">Join the pilot and run your next orders through DukaOps.</h2>
          <p className="mt-5 max-w-xl text-lead text-white/75">We are taking a small number of stores first. Every feature is included at no charge during the pilot, with direct support from the people building it.</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <CreateStore inverse />
          <AskOnWhatsApp inverse message="Hi DukaOps, I would like to join the pilot." />
        </div>
      </div>
    </section>
  )
}
