import { createFileRoute } from '@tanstack/react-router'
import { LegalPage } from '@/components/LegalPage'
import { pageHead } from '@/lib'
import { site } from '@/site.config'

export const Route = createFileRoute('/terms')({
  head: () => pageHead('Terms of use', 'The terms for using DukaOps.', '/terms'),
  component: () => (
    <LegalPage title="Terms of use" lead="The agreement between your store and us when you use DukaOps.">
      <h2>Who we are</h2>
      <p>DukaOps is provided by {site.businessName}, {site.businessAddress} (“we”, “us”). You can reach us at {site.email}.</p>

      <h2>Your account and your team</h2>
      <ul>
        <li>The person who creates a store is its owner and is responsible for who they invite and what roles they give.</li>
        <li>Keep sign-in details private. Turn on two-step sign-in for anyone who handles money.</li>
        <li>You must be at least 18 and able to enter into this agreement for your business.</li>
      </ul>

      <h2>Your information</h2>
      <p>The records you put into DukaOps (products, customers, orders, suppliers, money) belong to you. You are responsible for having the right to store your customers’ details and for using them lawfully, including under the Nigeria Data Protection Act 2023. We use your information only to provide DukaOps to you, as described in our <a href="/privacy" className="text-link">privacy notice</a>.</p>

      <h2>Payments and couriers</h2>
      <p>Card and transfer payments go through payment accounts you connect yourself (such as Paystack or Flutterwave), and courier bookings through accounts you connect yourself (such as Terminal Africa). Their terms and fees apply between you and them. We never hold your money.</p>

      <h2>The pilot and pricing</h2>
      <p>DukaOps is free during the pilot. Before we charge for it, we will tell you the price of your plan and the date of the first bill, and you can choose not to continue.</p>

      <h2>Fair use</h2>
      <ul>
        <li>Don’t use DukaOps for anything unlawful, or to send messages people haven’t agreed to receive.</li>
        <li>Don’t try to reach other stores’ information or disrupt the service.</li>
      </ul>

      <h2>Availability</h2>
      <p>We work to keep DukaOps running and your records safe, with regular backups [backup schedule]. During the pilot we don’t promise a fixed uptime. Keep your own copies of anything you can’t afford to lose; you can export your products, customers, suppliers and stock at any time.</p>

      <h2>Ending</h2>
      <p>You can stop using DukaOps at any time. We may suspend a store that breaks these terms, after telling you why where we can. [Retention of records after closing: to be confirmed.]</p>

      <h2>Liability and disputes</h2>
      <p>[To be written with a lawyer: limits of liability, governing law (Nigeria) and how disputes are resolved.]</p>
    </LegalPage>
  ),
})
