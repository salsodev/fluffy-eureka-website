import type { ReactNode } from 'react'
import type { PhotoName } from '@/photos'
import { cn } from '@/lib'
import { Photo } from '../Photo'
import { SplitHeading } from '../Section'

interface Props {
  id: string
  title: string
  lead: string
  points: Array<{ name: string; text: string }>
  /** The person who does this job. Without one, the working part takes the whole stage. */
  person?: { photo: PhotoName; alt: string; position?: string }
  tone?: 'fog' | 'cobalt' | 'ink'
  flip?: boolean
  children: ReactNode
}

const TONES = { fog: 'bg-fog', cobalt: 'on-dark bg-cobalt text-white', ink: 'on-dark bg-ink text-white' }

/** One job: what it is, the person who does it beside a working piece of the app, and the details. */
export function Job({ id, title, lead, points, person, tone = 'fog', flip, children }: Props) {
  return (
    <section id={id} className="scroll-mt-20 pt-24 lg:scroll-mt-16 lg:pt-36">
      <SplitHeading title={title}>{lead}</SplitHeading>

      <div className="mt-10 px-3 sm:px-5 lg:mt-14">
        <div className={cn('mx-auto grid max-w-[88rem] overflow-hidden rounded-3xl', TONES[tone], person && (flip ? 'lg:grid-cols-[1.45fr_1fr]' : 'lg:grid-cols-[1fr_1.45fr]'))}>
          {person && (
            <div className={cn('relative h-72 sm:h-96 lg:h-auto lg:min-h-[42rem]', flip && 'lg:order-2')}>
              <Photo name={person.photo} alt={person.alt} sizes="(min-width: 64rem) 36rem, 96vw" className={cn('absolute inset-0', person.position)} />
            </div>
          )}
          <div className="flex min-w-0 flex-col justify-center px-3 py-10 sm:px-10 lg:px-16 lg:py-16">{children}</div>
        </div>
      </div>

      <dl className="wrap mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
        {points.map((point) => <div key={point.name}><dt className="text-lg font-semibold">{point.name}</dt><dd className="mt-1 text-soft">{point.text}</dd></div>)}
      </dl>
    </section>
  )
}
