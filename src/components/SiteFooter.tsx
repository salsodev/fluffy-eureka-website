import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { site, whatsappLink } from '@/site.config'
import { Wordmark } from './Wordmark'

const link = 'text-white/70 hover:text-white'

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-base font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  )
}

export function SiteFooter() {
  return (
    <footer className="on-navy border-t border-white/10 bg-navy text-white">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1.3fr]">
        <div>
          <Link to="/" aria-label="DukaOps home"><Wordmark inverse /></Link>
          <p className="mt-4 max-w-xs text-white/70">Order, delivery and cash control for stores that sell on pay on delivery.</p>
        </div>
        <Column title="Product">
          <li><Link to="/features" className={link}>Features</Link></li>
          <li><Link to="/pricing" className={link}>Pricing</Link></li>
          <li><a href={site.signInUrl} className={link}>Sign in</a></li>
        </Column>
        <Column title="Company">
          <li><Link to="/about" className={link}>About</Link></li>
          <li><Link to="/terms" className={link}>Terms</Link></li>
          <li><Link to="/privacy" className={link}>Privacy</Link></li>
          <li><Link to="/cookies" className={link}>Cookies</Link></li>
        </Column>
        <Column title="Contact">
          <li><a href={whatsappLink()} target="_blank" rel="noreferrer" className={link}>WhatsApp {site.whatsappDisplay}</a></li>
          <li><a href={`mailto:${site.email}`} className={link}>{site.email}</a></li>
          <li><Link to="/contact" className={link}>Send a message</Link></li>
        </Column>
      </div>
      <p className="wrap pb-10 text-sm text-white/60">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  )
}
