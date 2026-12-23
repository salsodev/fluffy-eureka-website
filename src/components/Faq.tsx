import { Plus } from 'lucide-react'
import type { ReactNode } from 'react'

/** Questions people ask before signing up; each opens in place. */
export function Faq({ items }: { items: Array<{ question: string; answer: ReactNode }> }) {
  return (
    <div className="divide-y divide-rule border-y border-rule">
      {items.map((item) => (
        <details key={item.question} className="group py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-step-1 font-semibold [&::-webkit-details-marker]:hidden">
            {item.question}
            <Plus className="h-6 w-6 shrink-0 text-ballpoint transition-transform group-open:rotate-45" aria-hidden />
          </summary>
          <div className="max-w-[65ch] pb-6 text-lg leading-relaxed text-ink/80">{item.answer}</div>
        </details>
      ))}
    </div>
  )
}
