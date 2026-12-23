import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

export function Faq({ items }: { items: Array<{ question: string; answer: ReactNode }> }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details key={item.question} className="group rounded-3xl bg-white px-6 open:pb-1 sm:px-8">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold hover:text-cobalt sm:text-xl [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDown className="h-6 w-6 shrink-0 text-cobalt transition-transform duration-300 group-open:rotate-180" aria-hidden />
          </summary>
          <div className="max-w-prose pb-6 text-soft">{item.answer}</div>
        </details>
      ))}
    </div>
  )
}
