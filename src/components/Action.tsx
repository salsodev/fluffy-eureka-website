import type { ReactNode } from 'react'
import { site, whatsappLink } from '@/site.config'
import { cn } from '@/lib'

const base = 'inline-flex h-12 items-center justify-center rounded-md px-6 text-base font-semibold transition-colors'

/** The main action everywhere: open a store in the app. */
export function CreateStore({ inverse, className }: { inverse?: boolean; className?: string }) {
  return (
    <a href={site.signUpUrl} className={cn(base, inverse ? 'bg-white text-navy hover:bg-mist' : 'bg-brand text-white hover:bg-brand-dark', className)}>
      Create your store
    </a>
  )
}

/** The second action: a person on WhatsApp. */
export function AskOnWhatsApp({ message, inverse, className, children = 'Ask us on WhatsApp' }: { message?: string; inverse?: boolean; className?: string; children?: ReactNode }) {
  return (
    <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className={cn(base, 'border', inverse ? 'border-white/35 text-white hover:border-white' : 'border-line bg-white text-ink hover:border-slate', className)}>
      {children}
    </a>
  )
}
