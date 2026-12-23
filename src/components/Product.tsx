import type { ReactNode } from 'react'
import { cn } from '@/lib'

/*
 * Renderings of DukaOps's own screens, with example data. They use the
 * app's real labels and states; keep them in step when a screen changes.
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

/** One panel of a screen, on its own. */
export function Panel({ title, note, label, children }: { title: string; note?: ReactNode; label: string; children: ReactNode }) {
  return (
    <figure aria-label={label} className="overflow-hidden rounded-2xl border border-line bg-white text-[0.9375rem] leading-normal shadow-[0_30px_60px_-34px_rgb(23_20_47/0.55)]">
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-line px-5 py-4">
        <span className="font-display text-lg font-bold">{title}</span>
        {note && <span className="text-sm text-soft">{note}</span>}
      </figcaption>
      {children}
    </figure>
  )
}

export interface Row { name: string; detail?: string; value?: string; state?: string; tone?: Tone }

/** `flush` lines the rows up with the content above instead of padding them. */
export function Rows({ rows, flush }: { rows: Array<Row>; flush?: boolean }) {
  return (
    <ul className="divide-y divide-line">
      {rows.map((row) => (
        <li key={row.name} className={cn('flex items-center justify-between gap-4 py-3.5', !flush && 'px-5')}>
          <span className="min-w-0">
            <span className="block truncate font-medium">{row.name}</span>
            {row.detail && <span className="block text-sm text-soft">{row.detail}</span>}
          </span>
          <span className="flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-4">
            {row.value && <span className="font-medium tabular-nums">{row.value}</span>}
            {row.state && <span className="sm:w-42"><Badge tone={row.tone}>{row.state}</Badge></span>}
          </span>
        </li>
      ))}
    </ul>
  )
}
