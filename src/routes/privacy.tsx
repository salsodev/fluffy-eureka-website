import { createFileRoute } from '@tanstack/react-router'
import { LegalPage } from '@/components/LegalPage'
import { pageHead } from '@/lib'
import { site } from '@/site.config'

export const Route = createFileRoute('/privacy')({
  head: () => pageHead('Privacy notice', 'What DukaOps collects, why, who helps us run it, and your rights.', '/privacy'),
  component: () => (
    <LegalPage title="Privacy notice" lead="What we collect, why we collect it, who helps us run DukaOps, and the rights you have.">
      <h2>Who is responsible</h2>
      <p>{site.businessName}, {site.businessAddress}. Questions or requests: {site.email}.</p>
      <p>For your own account we decide how your information is used. For the records your store keeps about its customers, your store decides, and we process them on its behalf.</p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Your account:</strong> name, email address, phone number if you add it, and your password (stored only as a one-way hash).</li>
        <li><strong>Your store’s records:</strong> what you enter, such as products, customers and their delivery addresses, orders, payments, riders and suppliers.</li>
        <li><strong>Files you upload:</strong> product photos, proof of ad spend, supplier documents.</li>
        <li><strong>Sign-in records:</strong> when and from which device and network address you signed in, to keep accounts safe.</li>
      </ul>

      <h2>Why we use it</h2>
      <ul>
        <li>To run DukaOps for your store, and to send the emails you’ve set up, such as order and delivery messages to your customers.</li>
        <li>To keep accounts secure and to investigate misuse.</li>
        <li>To answer you when you contact us.</li>
      </ul>
      <p>We don’t sell information, and we don’t use your customers’ details for our own marketing.</p>

      <h2>Who helps us</h2>
      <ul>
        <li>Hosting and file storage: [provider names, e.g. server host and Cloudflare].</li>
        <li>Email sending: [email provider].</li>
        <li>Payment and courier accounts you connect yourself (such as Paystack, Flutterwave or Terminal Africa) receive what they need to take a payment or book a delivery. Keys you give us for them are stored encrypted.</li>
      </ul>

      <h2>How long we keep it</h2>
      <p>For as long as your store uses DukaOps, then [retention period] after it closes, unless the law requires longer. Sign-in records are kept for [period].</p>

      <h2>Your rights</h2>
      <p>Under the Nigeria Data Protection Act 2023 you can ask to see, correct, export or delete your information, and object to how it’s used. Write to {site.email}. If a customer of a store asks us, we will pass the request to that store. You may also complain to the Nigeria Data Protection Commission.</p>

      <h2>This website</h2>
      <p>This website has no analytics or advertising trackers. It loads its typefaces from Google Fonts, which receives your device’s network address when a page loads. See <a href="/cookies" className="text-link">cookies</a>.</p>
    </LegalPage>
  ),
})
