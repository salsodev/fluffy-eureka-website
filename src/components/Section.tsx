import type { ReactNode } from 'react'
import { cn } from '@/lib'
import { AskOnWhatsApp, CreateStore } from './Action'
import { Reveal } from './motion'
import { Photo } from './Photo'

export function Heading({ title, lead, className }: { title: string; lead?: ReactNode; className?: string }) {
  return (
    <Reveal className={cn('max-w-3xl', className)}>
      <h2 className="text-title leading-[1.02] tracking-[-0.025em]">{title}</h2>
      {lead && <p className="mt-5 max-w-2xl text-lead text-soft">{lead}</p>}
    </Reveal>
  )
}

/** The top of an inner page. */
export function PageTop({ title, lead, children }: { title: string; lead: ReactNode; children?: ReactNode }) {
  return (
    <header className={cn('wrap grid items-center gap-12 pt-14 pb-16 lg:gap-20 lg:pt-20 lg:pb-24', children && 'lg:grid-cols-[1.15fr_1fr]')}>
      <div className="max-w-4xl animate-rise">
        <h1 className="text-display leading-[0.97] tracking-[-0.035em]">{title}</h1>
        <p className="mt-7 max-w-2xl text-lead text-soft">{lead}</p>
      </div>
      {children}
    </header>
  )
}

/** The closing invitation, above the footer. */
export function PilotBand() {
  return (
    <section className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="on-dark mx-auto grid max-w-[88rem] overflow-hidden rounded-3xl bg-cobalt text-white lg:grid-cols-[1.2fr_1fr]">
        <Reveal className="px-6 py-16 sm:px-12 lg:px-20 lg:py-28">
          <h2 className="text-title leading-[1.02] tracking-[-0.025em]">Come and build it with us.</h2>
          <p className="mt-6 max-w-lg text-lead text-white/85">We are starting with a small number of stores. You get every feature free during the pilot, and a real person on WhatsApp who wants to hear how your day went.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <CreateStore inverse />
            <AskOnWhatsApp inverse message="Hi DukaOps, I would like to join the pilot." />
          </div>
        </Reveal>
        <div className="max-h-104 lg:max-h-none lg:min-h-[34rem]"><div className="h-full lg:relative"><Photo name="joy" alt="" sizes="(min-width: 64rem) 40rem, 100vw" className="object-[50%_25%] lg:absolute lg:inset-0" /></div></div>
      </div>
    </section>
  )
}
