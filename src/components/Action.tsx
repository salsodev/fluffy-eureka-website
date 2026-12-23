import type { ReactNode } from 'react'
import { MessageCircle } from 'lucide-react'
import { site, whatsappLink } from '@/site.config'
import { cn } from '@/lib'

const base = 'inline-flex h-13 items-center justify-center gap-2 rounded-md px-7 text-lg font-bold transition-colors'

/** The one main action everywhere: start a store in the app. */
export function CreateStore({ tone = 'ballpoint', className, children = 'Create your store' }: { tone?: 'ballpoint' | 'ink'; className?: string; children?: ReactNode }) {
  return (
    <a href={site.signUpUrl} className={cn(base, tone === 'ink' ? 'bg-ink text-white hover:bg-ink/85' : 'bg-ballpoint text-white hover:bg-ballpoint-dark', className)}>
      {children}
    </a>
  )
}

/** The second action: a person on WhatsApp. */
export function AskOnWhatsApp({ message, className, children = 'Ask us on WhatsApp' }: { message?: string; className?: string; children?: ReactNode }) {
  return (
    <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className={cn('inline-flex items-center gap-2 text-lg font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-ballpoint', className)}>
      <MessageCircle className="h-5 w-5" aria-hidden />
      {children}
    </a>
  )
}
