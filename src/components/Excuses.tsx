import { Reveal } from './motion'

/** What sellers hear, and what the record says back. */
const TALK = [
  { said: '“Customer is not picking.”', reply: 'Called twice, 10:15 and 1:40. Back on today’s list.', tint: 'bg-peach' },
  { said: '“I delivered it yesterday.”', reply: 'No customer code entered. Still out with the rider.', tint: 'bg-butter' },
  { said: '“I’ll bring the money on Friday.”', reply: '₦62,500 from 5 deliveries, listed by day.', tint: 'bg-mint' },
  { said: '“That order came from my ad.”', reply: 'It came through the December promo link.', tint: 'bg-lilac' },
]

export function Excuses() {
  return (
    <ul className="space-y-7">
      {TALK.map((turn) => (
        <li key={turn.said} className="space-y-2.5">
          <Reveal from="left"><p className={`w-fit max-w-[88%] rounded-[1.75rem] rounded-bl-md px-6 py-4 font-display text-xl leading-snug font-semibold sm:text-2xl ${turn.tint}`}>{turn.said}</p></Reveal>
          <Reveal from="right" delay={450} className="flex justify-end"><p className="w-fit max-w-[88%] rounded-[1.75rem] rounded-br-md bg-cobalt px-6 py-4 text-lg leading-snug font-medium text-white">{turn.reply}</p></Reveal>
        </li>
      ))}
    </ul>
  )
}
