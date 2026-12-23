import { useState } from 'react'
import { cn } from '@/lib'

const SIZES = ['Small', 'Medium', 'Large', 'XL']
const COLOURS = [
  { name: 'Blue', swatch: '#1f3fe0' },
  { name: 'Orange', swatch: '#ff6a3d' },
  { name: 'Black', swatch: '#17142f' },
]
const STOCK: Record<string, Array<Array<number>>> = {
  'Ikeja shop': [[14, 3, 9, 6], [8, 12, 0, 4], [21, 17, 11, 2]],
  'Yaba store': [[40, 28, 0, 12], [16, 2, 24, 18], [35, 0, 30, 22]],
}
const PLACES = Object.keys(STOCK)
const LOW = 5

/** One product in every size and colour, at each place it is kept. */
export function StockGrid() {
  const [place, setPlace] = useState(PLACES[0])
  const rows = STOCK[place]
  const all = rows.flat()
  return (
    <div role="group" aria-label="Try stock by location, with an example product" className="rounded-3xl bg-white p-4 shadow-[0_50px_80px_-60px_rgb(23_20_47/0.7)] sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="max-sm:px-1"><h3 className="text-2xl">Ankara tee</h3><p className="mt-1 text-soft">{all.reduce((sum, n) => sum + n, 0)} in stock here</p></div>
        <div className="flex rounded-xl bg-fog p-1 max-sm:w-full" role="group" aria-label="Location">
          {PLACES.map((item) => <button key={item} type="button" aria-pressed={item === place} onClick={() => setPlace(item)} className={cn('h-11 flex-1 rounded-lg px-4 font-semibold whitespace-nowrap transition-colors', item === place ? 'bg-ink text-white' : 'text-soft hover:text-ink')}>{item}</button>)}
        </div>
      </div>
      <table className="mt-6 w-full table-fixed border-separate border-spacing-1.5 text-center sm:border-spacing-2">
        <caption className="sr-only">Ankara tee at {place}, by colour and size</caption>
        <thead><tr><th scope="col" className="w-[22%] sm:w-[18%]"><span className="sr-only">Colour</span></th>{SIZES.map((size) => <th key={size} scope="col" className="pb-1 text-sm font-normal text-soft sm:text-base">{size}</th>)}</tr></thead>
        <tbody>
          {COLOURS.map((colour, row) => (
            <tr key={colour.name}>
              <th scope="row" className="text-left text-sm font-semibold sm:text-base"><span className="flex items-center gap-2"><span className="h-3.5 w-3.5 shrink-0 rounded-full max-sm:hidden" style={{ background: colour.swatch }} aria-hidden />{colour.name}</span></th>
              {rows[row].map((n, index) => (
                <td key={SIZES[index]} className={cn('h-18 rounded-xl transition-colors duration-300 sm:h-22', n === 0 ? 'border-2 border-dashed border-soft/40 text-soft' : n <= LOW ? 'bg-out-soft text-out' : 'bg-fog')}>
                  <span key={place} className="block animate-pop font-display text-2xl leading-none font-bold tabular-nums sm:text-3xl">{n}</span>
                  {n <= LOW && <span className="mt-1 block text-[0.8125rem] leading-none font-medium">{n === 0 ? 'Out' : 'Low'}</span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
