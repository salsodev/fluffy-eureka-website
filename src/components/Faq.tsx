import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

export function Faq({ items }: { items: Array<{ question: string; answer: ReactNode }> }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium hover:text-brand [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDown className="h-5 w-5 shrink-0 text-slate transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden />
          </summary>
          <div className="max-w-prose pb-6 text-slate">{item.answer}</div>
        </details>
      ))}
    </div>
  )
}
