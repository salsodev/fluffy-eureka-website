import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib'
import type { PhotoName } from '@/photos'
import { prefersStill } from './motion'
import { Photo } from './Photo'
import { Panel, Rows } from './Product'
import type { Row } from './Product'

export interface Area {
  id: string
  name: string
  photo: PhotoName
  alt: string
  title: string
  lead: string
  points: Array<{ name: string; text: string }>
  panel: { title: string; note?: string; rows: Array<Row> }
}

const Shot = ({ area }: { area: Area }) => (
  <Panel {...area.panel} label={`${area.panel.title} in DukaOps, with example data`}><Rows rows={area.panel.rows.slice(0, 3)} /></Panel>
)

/**
 * The features, told at normal scrolling speed. On wide screens the picture
 * stays put and changes with the words beside it; the photo and the screen in
 * front of it drift slightly apart for depth. On phones each part carries its
 * own picture. The menu follows along and can be used to jump.
 */
export function FeatureStory({ areas }: { areas: Array<Area> }) {
  const list = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const menu = useRef<HTMLUListElement>(null)
  const [at, setAt] = useState(0)

  useEffect(() => {
    let frame = 0
    const still = prefersStill()
    const read = () => {
      frame = 0
      const parts = [...(list.current?.querySelectorAll('section') ?? [])]
      const line = window.innerHeight * 0.5
      let now = 0
      parts.forEach((part, index) => { if (part.getBoundingClientRect().top <= line) now = index })
      setAt(now)
      const part = parts.at(now)
      if (part && !still) {
        const { top, height } = part.getBoundingClientRect()
        const depth = Math.max(0, Math.min(1, (line - top) / height)) - 0.5
        stage.current?.style.setProperty('--depth', depth.toFixed(3))
      }
    }
    const ask = () => { if (!frame) frame = requestAnimationFrame(read) }
    read()
    window.addEventListener('scroll', ask, { passive: true })
    window.addEventListener('resize', ask)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask) }
  }, [])

  // On a phone the menu is wider than the screen: keep the current one in view.
  useEffect(() => {
    const row = menu.current
    const item = row?.children.item(at)
    if (row && item instanceof HTMLElement) row.scrollTo({ left: item.offsetLeft - 20, behavior: prefersStill() ? 'auto' : 'smooth' })
  }, [at])

  return (
    <>
      <nav aria-label="Features on this page" className="sticky top-18 z-30 border-y border-line bg-white">
        <ul ref={menu} className="wrap relative flex [scrollbar-width:none] gap-7 overflow-x-auto">
          {areas.map((area, index) => (
            <li key={area.id} className="shrink-0"><a href={`#${area.id}`} aria-current={index === at ? 'true' : undefined} className={cn('block border-b-3 py-4 whitespace-nowrap transition-colors duration-300', index === at ? 'border-cobalt font-semibold text-ink' : 'border-transparent text-soft hover:text-ink')}>{area.name}</a></li>
          ))}
        </ul>
      </nav>

      <div className="wrap grid lg:grid-cols-2 lg:gap-24">
        <div ref={list}>
          {areas.map((area) => (
            <section key={area.id} id={area.id} className="flex scroll-mt-36 flex-col justify-center border-line py-16 max-lg:not-last:border-b lg:min-h-[92vh] lg:scroll-mt-28">
              <div className="relative mb-10 pb-24 lg:hidden">
                <div className="aspect-[5/6] overflow-hidden rounded-3xl bg-fog"><Photo name={area.photo} alt={area.alt} className="object-[50%_15%]" /></div>
                <div className="absolute inset-x-3 bottom-0"><Shot area={area} /></div>
              </div>
              <h2 className="text-title leading-[1.02] tracking-[-0.025em]">{area.title}</h2>
              <p className="mt-5 text-lead text-soft">{area.lead}</p>
              <dl className="mt-9 grid gap-x-10 gap-y-7 border-t border-line pt-8 sm:grid-cols-2">
                {area.points.map((point) => <div key={point.name}><dt className="text-lg font-semibold">{point.name}</dt><dd className="mt-1 leading-normal text-soft">{point.text}</dd></div>)}
              </dl>
            </section>
          ))}
        </div>

        {/* The pinned picture repeats what the words and phone layout already say. */}
        <div className="hidden lg:block" aria-hidden>
          <div ref={stage} className="sticky top-34 h-[calc(100vh-10rem)] max-h-[46rem] min-h-[34rem] py-6">
            <div className="relative h-[calc(100%-5rem)] overflow-hidden rounded-3xl bg-fog">
              {areas.map((area, index) => (
                <div key={area.id} className="absolute inset-0 transition-[clip-path] duration-700 ease-out-soft" style={{ clipPath: index <= at ? 'inset(0)' : 'inset(100% 0 0 0)' }}>
                  <div className="h-full [transform:translateY(calc(var(--depth,0)*-34px))_scale(1.08)]"><Photo name={area.photo} alt="" className="object-[50%_15%]" /></div>
                </div>
              ))}
            </div>
            <div className="absolute inset-x-0 bottom-4 left-10 [transform:translateY(calc(var(--depth,0)*26px))] xl:-right-6">
              {areas.map((area, index) => (
                <div key={area.id} className={cn('col-start-1 row-start-1 transition-[opacity,translate] ease-out-soft', index === at ? 'translate-y-0 opacity-100 delay-200 duration-500' : 'absolute inset-x-0 bottom-0 translate-y-6 opacity-0 duration-200')}><Shot area={area} /></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
