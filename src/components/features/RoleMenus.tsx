import { useState } from 'react'
import { BarChart3, Boxes, ClipboardList, FormInput, Globe2, Handshake, LayoutDashboard, Megaphone, Package, Settings, ShoppingCart, Truck, Users, Wallet } from 'lucide-react'
import { cn } from '@/lib'

/* The app's menu, and what its built-in roles open (crm_api seed_rbac, dukaops_frnd workspaceAccess.ts). */
const MENU = [
  { name: 'Overview', icon: LayoutDashboard }, { name: 'Orders', icon: ShoppingCart }, { name: 'Delivery', icon: Truck }, { name: 'Markets', icon: Globe2 },
  { name: 'Customers', icon: Users }, { name: 'Products', icon: Package }, { name: 'Inventory', icon: Boxes }, { name: 'Procurement', icon: ClipboardList },
  { name: 'Suppliers', icon: Handshake }, { name: 'Finance', icon: Wallet }, { name: 'Analytics', icon: BarChart3 }, { name: 'Campaigns', icon: Megaphone },
  { name: 'Store Forms', icon: FormInput }, { name: 'Settings', icon: Settings },
]
const ROLES = [
  { name: 'Owner', text: 'Everything, at every location.', opens: MENU.map((item) => item.name) },
  { name: 'Logistics manager', text: 'Riders, couriers, parcels and delivery prices.', opens: ['Orders', 'Delivery', 'Markets', 'Analytics'] },
  { name: 'Packing', text: 'What to pack, and where it is on the shelf.', opens: ['Orders', 'Delivery', 'Customers', 'Products', 'Inventory'] },
  { name: 'Marketer', text: 'Only their own forms, campaigns, results and pay.', opens: ['Products', 'Campaigns', 'Store Forms'] },
]

export function RoleMenus() {
  const [at, setAt] = useState(0)
  const role = ROLES[at]
  return (
    <div role="group" aria-label="See what each role can open">
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3">
        {ROLES.map((item, index) => <button key={item.name} type="button" aria-pressed={index === at} onClick={() => setAt(index)} className={cn('min-h-14 rounded-xl border-2 px-3 text-base font-semibold transition-colors sm:text-lg', index === at ? 'border-ink bg-ink text-white' : 'border-transparent bg-white hover:border-soft')}>{item.name}</button>)}
      </div>
      <p className="mt-6 text-lead text-soft" aria-live="polite">{role.text}</p>
      <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-7 lg:gap-3">
        {MENU.map((item) => {
          const on = role.opens.includes(item.name)
          return (
            <li key={item.name} className={cn('flex items-center gap-3 rounded-2xl p-4 transition-[background-color,color] duration-300 lg:min-h-32 lg:flex-col lg:items-start lg:justify-between', on ? 'bg-white text-ink [&>svg]:text-cobalt' : 'text-soft/60 ring-1 ring-line ring-inset')}>
              <item.icon className="h-5 w-5 shrink-0 lg:h-6 lg:w-6" aria-hidden />
              <span className={cn(on && 'font-semibold')}>{item.name}{!on && <span className="sr-only">, not shown</span>}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
