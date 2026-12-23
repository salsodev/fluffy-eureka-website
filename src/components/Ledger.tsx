/** Claims in print, and what proves them in handwriting. */
export function Ledger({ rows }: { rows: Array<{ claim: string; proof: string }> }) {
  return (
    <dl className="divide-y divide-rule border-y-2 border-ink">
      {rows.map((row) => (
        <div key={row.claim} className="grid gap-1 py-6 md:grid-cols-2 md:gap-10">
          <dt className="text-step-1 font-semibold">{row.claim}</dt>
          <dd className="font-hand text-2xl leading-snug text-ballpoint">{row.proof}</dd>
        </div>
      ))}
    </dl>
  )
}
