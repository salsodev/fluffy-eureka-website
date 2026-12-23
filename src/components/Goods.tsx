import { useState } from 'react'
import { cn } from '@/lib'
import type { PhotoName } from '@/photos'
import { Photo } from './Photo'

const GOODS: Array<{ photo: PhotoName; alt: string; name: string; text: string; position: string }> = [
  { photo: 'fashion', alt: 'Two women in a fashion studio, one holding folded garments', name: 'Fashion', text: 'Every size and colour has its own stock, so “medium in blue” is never a guess.', position: 'object-[32%_50%]' },
  { photo: 'beauty', alt: 'A woman painting her nails at a table with a mirror', name: 'Beauty', text: 'Follow batches and expiry dates, and sell the oldest first.', position: 'object-[52%_30%]' },
  { photo: 'food', alt: 'A smiling food seller at her market stall', name: 'Food', text: 'Price delivery by state and know what is running low.', position: 'object-[58%_45%]' },
  { photo: 'parcels', alt: 'A seller carrying a stack of boxes', name: 'Home', text: 'Send from any shop or store you keep goods in.', position: 'object-[60%_20%]' },
]

/** What people sell. On wide screens one photo is open at a time; on phones they are all open, in a row to swipe. */
export function Goods() {
  const [open, setOpen] = useState(0)
  return (
    <ul className="-mx-3 flex snap-x snap-mandatory scroll-px-3 gap-3 overflow-x-auto px-3 pb-3 sm:-mx-5 sm:scroll-px-5 sm:gap-5 sm:px-5 lg:mx-0 lg:h-[36rem] lg:overflow-visible lg:p-0">
      {GOODS.map((item, index) => {
        const on = index === open
        return (
          <li key={item.name} className={cn('min-w-0 basis-0 snap-start transition-[flex-grow] duration-700 ease-out-soft max-lg:shrink-0 max-lg:basis-[17.5rem] noscript:lg:grow', on ? 'lg:grow-[3.4]' : 'lg:grow')}>
            <button type="button" aria-pressed={on} onClick={() => setOpen(index)} onFocus={() => setOpen(index)} onPointerEnter={(event) => { if (event.pointerType === 'mouse') setOpen(index) }} className="on-dark relative block h-[25rem] w-full overflow-hidden rounded-3xl text-left text-white max-lg:cursor-default lg:h-full">
              <Photo name={item.photo} alt={item.alt} sizes="(min-width: 64rem) 46rem, 96vw" className={cn('absolute inset-0', item.position)} />
              <span className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/30 via-45% to-transparent" />
              <span className="absolute inset-x-0 bottom-0 block p-6 lg:p-7">
                <span className={cn('block font-display text-3xl font-bold tracking-tight whitespace-nowrap transition-[font-size] duration-500', on ? 'lg:text-5xl' : 'lg:text-2xl')}>{item.name}</span>
                <span className={cn('mt-2 block max-w-md text-lg leading-snug text-white/90 transition-opacity duration-300 lg:h-14 lg:w-104 noscript:w-auto noscript:opacity-100', on ? 'lg:opacity-100 lg:delay-300' : 'lg:opacity-0')}>{item.text}</span>
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
