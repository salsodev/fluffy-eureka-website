const GROUPS = [
  { title: 'Orders come in from', names: ['Your order forms', 'Shopify', 'WooCommerce', 'Wix'] },
  { title: 'Customers pay through', names: ['Paystack', 'Flutterwave', 'Monnify', 'OPay'] },
  { title: 'Couriers are booked through', names: ['Terminal Africa'] },
]

/** The services a store may already use, by what they do for it. */
export function WorksWith() {
  return (
    <dl className="wrap grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-[auto_auto_auto] lg:justify-between">
      {GROUPS.map((group) => (
        <div key={group.title}>
          <dt className="text-soft">{group.title}</dt>
          <dd className="mt-2"><ul className="flex flex-wrap gap-x-5 gap-y-1 font-display text-xl font-bold tracking-tight">{group.names.map((name) => <li key={name}>{name}</li>)}</ul></dd>
        </div>
      ))}
    </dl>
  )
}
