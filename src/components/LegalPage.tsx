import type { ReactNode } from 'react'
import { site } from '@/site.config'
import { Hero } from './Section'

/** A legal page: long reading, with a reminder that it is a draft until reviewed. */
export function LegalPage({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <article>
      <Hero className="pb-14 lg:pt-44 lg:pb-20">
        <h1 className="text-display leading-[0.95] tracking-[-0.04em]">{title}</h1>
        <p className="mt-6 max-w-2xl text-lead text-white/85">{lead}</p>
      </Hero>
      <div className="mx-auto max-w-[68ch] px-5 py-16 lg:py-24">
        <p className="text-soft">Last updated {site.legalUpdated}</p>
        <p className="mt-6 rounded-2xl bg-out-soft px-5 py-4 text-ink"><strong className="font-semibold">Draft for review.</strong> A qualified lawyer must check this text, and the details in square brackets must be completed, before the site goes live.</p>
        <div className="prose-site">{children}</div>
      </div>
    </article>
  )
}
