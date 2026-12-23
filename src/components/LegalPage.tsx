import type { ReactNode } from 'react'
import { site } from '@/site.config'

/** A legal page: long reading, with a reminder that it is a draft until reviewed. */
export function LegalPage({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <article className="wrap grid gap-10 pt-16 pb-24 lg:grid-cols-[1fr_1.9fr] lg:gap-16 lg:pt-24">
      <header>
        <h1 className="text-title leading-[1.02] tracking-[-0.025em]">{title}</h1>
        <p className="mt-4 text-soft">Last updated {site.legalUpdated}</p>
      </header>
      <div className="max-w-[68ch]">
        <p className="text-lead">{lead}</p>
        <p className="mt-6 rounded-2xl bg-out-soft px-5 py-4 text-ink"><strong className="font-semibold">Draft for review.</strong> A qualified lawyer must check this text, and the details in square brackets must be completed, before the site goes live.</p>
        <div className="prose-site">{children}</div>
      </div>
    </article>
  )
}
