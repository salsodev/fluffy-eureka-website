import { DayClose } from './DayClose'
import { Reveal } from './motion'
import { StoreMorning } from './StoreMorning'

/** One store day in one panel: the morning's work in the light, the evening's cash in the dark. */
export function StoreDay() {
  return (
    <div className="px-3 sm:px-5">
      <div className="mx-auto max-w-[88rem] overflow-hidden rounded-3xl bg-fog">
        <Reveal className="mx-auto max-w-4xl px-5 pt-16 text-center sm:px-12 lg:pt-24">
          <h2 className="text-title leading-[1.02] tracking-[-0.025em]">Open your store. See what needs you.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lead text-soft">DukaOps starts your day with the work that is waiting. Do it here, and the order, the stock and the money stay in step.</p>
        </Reveal>
        <div className="relative z-10 mt-10 px-3 sm:px-8 lg:mt-14 lg:px-20"><StoreMorning /></div>
        <div className="on-dark -mt-44 bg-ink px-5 pt-64 pb-16 text-white sm:px-12 lg:px-20 lg:pt-72 lg:pb-24"><DayClose /></div>
      </div>
    </div>
  )
}
