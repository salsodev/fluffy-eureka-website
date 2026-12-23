import { Plus } from 'lucide-react'
import type { ReactNode } from 'react'

interface Item { question: string; answer: ReactNode }

function Column({ items }: { items: Array<Item> }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details key={item.question} className="smooth-open group rounded-2xl border border-line bg-white transition-colors open:border-cobalt/50">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {item.question}
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-fog text-cobalt transition-colors group-open:bg-cobalt group-open:text-white"><Plus className="h-5 w-5 transition-transform duration-300 group-open:rotate-45" aria-hidden /></span>
          </summary>
          <div className="px-6 pb-6 text-soft">{item.answer}</div>
        </details>
      ))}
    </div>
  )
}

/** Questions that open in place. In two columns, one opening never moves the other. */
export function Faq({ items, columns }: { items: Array<Item>; columns?: boolean }) {
  if (!columns) return <Column items={items} />
  const half = Math.ceil(items.length / 2)
  return <div className="grid gap-3 lg:grid-cols-2 lg:gap-5"><Column items={items.slice(0, half)} /><Column items={items.slice(half)} /></div>
}
