import { createFileRoute } from '@tanstack/react-router'
import { LegalPage } from '@/components/LegalPage'
import { pageHead } from '@/lib'

export const Route = createFileRoute('/cookies')({
  head: () => pageHead('Cookies', 'The few things DukaOps keeps in your browser, and why.', '/cookies'),
  component: () => (
    <LegalPage title="Cookies" lead="The few things DukaOps keeps in your browser, and why. There are no advertising or tracking cookies.">
      <h2>On this website</h2>
      <p>This website sets no cookies of its own and uses no analytics. Its typefaces load from Google Fonts.</p>

      <h2>In the DukaOps app</h2>
      <ul>
        <li><strong>Sign-in cookie.</strong> Keeps you signed in between visits. It can only be read by DukaOps, and it is removed when you sign out.</li>
        <li><strong>Browser storage for your choices.</strong> Small settings such as the location you picked or the menu you folded, so the app opens the way you left it.</li>
      </ul>
      <p>These are needed for the app to work, so there is nothing to switch on or off. If you clear them, you’ll be signed out and your screen choices will reset.</p>
    </LegalPage>
  ),
})
