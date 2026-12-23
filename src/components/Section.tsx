import type { ReactNode } from 'react'
import { cn } from '@/lib'

/** A page section with the site's width and spacing. */
export function Section({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cn('mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 lg:py-28', className)}>
      {children}
    </section>
  )
}

/** A section's heading and its one-paragraph lead. */
export function Heading({ title, lead, className }: { title: string; lead?: ReactNode; className?: string }) {
  return (
    <div className={cn('max-w-3xl', className)}>
      <h2 className="text-step-4 leading-[1.1] font-extrabold tracking-tight text-balance sm:text-step-5">{title}</h2>
      {lead && <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-ink/75 sm:text-step-1 sm:leading-relaxed">{lead}</p>}
    </div>
  )
}
