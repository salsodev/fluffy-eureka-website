import type { ReactNode } from 'react'
import { site } from '@/site.config'

/** A legal page: long reading, with a reminder that it is a draft until reviewed. */
export function LegalPage({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <article className="mx-auto max-w-6xl px-5 pt-14 pb-24 sm:px-8 lg:pt-20">
      <h1 className="text-step-5 leading-none font-black tracking-tight sm:text-step-6">{title}</h1>
      <p className="mt-6 max-w-[60ch] text-step-1 leading-relaxed text-ink/75">{lead}</p>
      <p className="mt-6 text-ink/60">Last updated {site.legalUpdated}</p>
      <aside className="mt-10 max-w-[65ch] border-l-3 border-stamp pl-4 text-lg leading-relaxed">
        <strong>Draft for review.</strong> This text describes how DukaOps works today. It must be checked by a qualified lawyer, and the details in square brackets filled in, before the site goes live.
      </aside>
      <div className="prose-site mt-6">{children}</div>
    </article>
  )
}
