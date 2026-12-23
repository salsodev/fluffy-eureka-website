import { useEffect, useState } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { Menu, X } from 'lucide-react'
import { site } from '@/site.config'
import { Wordmark } from './Wordmark'

const LINKS = [
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link to="/" aria-label="DukaOps home"><Wordmark /></Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="text-base font-medium text-ink/75 hover:text-ink" activeProps={{ className: 'text-ink underline decoration-2 underline-offset-8', 'aria-current': 'page' }}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a href={site.signInUrl} className="text-base font-semibold text-ink/75 hover:text-ink">Sign in</a>
          <a href={site.signUpUrl} className="inline-flex h-10 items-center rounded-md bg-ballpoint px-4 font-bold text-white hover:bg-ballpoint-dark">Create your store</a>
        </div>

        <button type="button" className="-mr-2 rounded-md p-2 md:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="site-menu" aria-label={open ? 'Close the menu' : 'Open the menu'}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav id="site-menu" className="border-t border-rule px-5 pt-1 pb-6 md:hidden" aria-label="Main">
          {LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="block border-b border-rule py-4 text-lg font-semibold">{link.label}</Link>
          ))}
          <a href={site.signInUrl} className="block border-b border-rule py-4 text-lg font-semibold">Sign in</a>
          <a href={site.signUpUrl} className="mt-6 flex h-12 items-center justify-center rounded-md bg-ballpoint text-lg font-bold text-white">Create your store</a>
        </nav>
      )}
    </header>
  )
}
