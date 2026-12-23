import type { ReactNode } from 'react'
import { site, whatsappLink } from '@/site.config'
import { cn } from '@/lib'

const base = 'inline-flex h-14 items-center justify-center rounded-full px-7 text-lg font-semibold transition-[background-color,border-color,transform] duration-200 active:scale-[0.97]'

/** The main action everywhere: open a store in the app. */
export function CreateStore({ inverse, className }: { inverse?: boolean; className?: string }) {
  return (
    <a href={site.signUpUrl} className={cn(base, inverse ? 'bg-marigold text-ink hover:bg-white' : 'bg-cobalt text-white hover:bg-cobalt-dark', className)}>
      Create your store
    </a>
  )
}

/** The second action: a person on WhatsApp. */
export function AskOnWhatsApp({ message, inverse, className, children = 'Ask us on WhatsApp' }: { message?: string; inverse?: boolean; className?: string; children?: ReactNode }) {
  return (
    <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className={cn(base, 'border-2', inverse ? 'border-white/40 text-white hover:border-white' : 'border-ink/15 text-ink hover:border-ink', className)}>
      {children}
    </a>
  )
}
