import { HeadContent, Link, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#ffffff' },
    ],
    links: [
      // Raise ?v= when the icon changes: browsers keep an old tab icon for a long time.
      { rel: 'icon', href: '/favicon.ico?v=2', sizes: '32x32' },
      { rel: 'icon', href: '/favicon.svg?v=2', type: 'image/svg+xml' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'stylesheet', href: appCss },
    ],
  }),
  component: () => <Document><Outlet /></Document>,
  notFoundComponent: NotFound,
})

function Document({ children }: { children: ReactNode }) {
  return (
    <html lang="en-NG">
      <head>
        <HeadContent />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-semibold">
          Skip to the content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Scripts />
      </body>
    </html>
  )
}

function NotFound() {
  return (
    <div className="wrap pt-44 pb-28">
      <h1 className="text-title tracking-tight">Page not found</h1>
      <p className="mt-4 max-w-xl text-lead text-soft">The address may be mistyped, or the page may have moved.</p>
      <Link to="/" className="text-link mt-8 inline-block">Go to the home page</Link>
    </div>
  )
}
