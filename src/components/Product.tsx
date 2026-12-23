import type { ReactNode } from 'react'
import { cn } from '@/lib'

/*
 * State labels in the colours the site uses for them. The working examples
 * use the app's real wording; keep them in step when a screen changes.
 */

export type Tone = 'in' | 'out' | 'info' | 'plain'

const TONES: Record<Tone, string> = {
  in: 'bg-in-soft text-in',
  out: 'bg-out-soft text-out',
  info: 'bg-sky text-cobalt-dark',
  plain: 'bg-fog text-ink',
}

export function Badge({ tone = 'plain', children }: { tone?: Tone; children: ReactNode }) {
  return <span className={cn('inline-flex shrink-0 items-center rounded-lg px-2.5 py-1 text-[0.8125rem] font-semibold whitespace-nowrap', TONES[tone])}>{children}</span>
}
