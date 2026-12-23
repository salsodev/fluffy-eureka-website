import { Boxes, Megaphone, PhoneCall, ShoppingCart, Truck, Users, Wallet } from 'lucide-react'

/** The seven jobs DukaOps covers: the header's menu and the Features page share them. */
export const JOBS = [
  { id: 'orders', name: 'Take orders', text: 'Forms that price delivery', icon: ShoppingCart },
  { id: 'confirmation', name: 'Confirm by phone', text: 'Who to call, and what they said', icon: PhoneCall },
  { id: 'delivery', name: 'Deliver', text: 'Riders, couriers and codes', icon: Truck },
  { id: 'cash', name: 'Count the money', text: 'Cash handed in, and profit', icon: Wallet },
  { id: 'stock', name: 'Keep stock', text: 'Every size, at every location', icon: Boxes },
  { id: 'marketers', name: 'Pay marketers', text: 'For orders that were delivered', icon: Megaphone },
  { id: 'team', name: 'Run the team', text: 'The right screens for each person', icon: Users },
] as const
