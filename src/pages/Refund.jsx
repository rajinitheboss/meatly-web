import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function Refund() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16">
        <div className="container-main py-12 md:py-16 max-w-3xl">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-brand-cream mb-2">Refund Policy</h1>
          <p className="text-sm text-brand-muted mb-8">Last updated: March 2026</p>

          <div className="prose-policy">
            <Section title="1. Our Commitment">
              <p>
                At Meatly, your satisfaction is our priority. We stand behind the quality of every product we deliver. If something doesn't meet your expectations, we'll make it right.
              </p>
            </Section>

            <Section title="2. Quality Issues">
              <p>
                If you receive a product that is damaged, spoiled, or does not meet our quality standards, you are eligible for a full replacement or refund. To request this:
              </p>
              <ul>
                <li>Contact us within <strong>24 hours</strong> of delivery</li>
                <li>Provide a photo of the affected product</li>
                <li>Share your order number and a brief description of the issue</li>
              </ul>
              <p>
                Once verified, we will either send a replacement in your next delivery or issue a full refund for the affected item(s) within 5-7 business days.
              </p>
            </Section>

            <Section title="3. Incorrect or Missing Items">
              <p>
                If your delivery is missing items or contains incorrect products, contact us within <strong>24 hours</strong> of delivery. We will arrange for the correct items to be delivered at the earliest opportunity or issue a refund for the missing/incorrect items.
              </p>
            </Section>

            <Section title="4. Delivery Issues">
              <p>
                If your delivery does not arrive within the scheduled time window and you did not receive any communication from our team, please contact us. We will investigate the issue and either reschedule the delivery or issue a refund.
              </p>
              <p>
                Refunds will not be issued for failed deliveries caused by incorrect address details, unavailability at the delivery location, or refusal to accept delivery.
              </p>
            </Section>

            <Section title="5. Subscription Cancellation">
              <p>
                You may cancel your subscription at any time through your account dashboard.
              </p>
              <ul>
                <li>Cancellation takes effect at the end of your current billing cycle</li>
                <li>No refunds are issued for partial billing periods</li>
                <li>Any scheduled deliveries within the current billing cycle will be fulfilled as planned</li>
                <li>You will not be charged for any period after cancellation takes effect</li>
              </ul>
            </Section>

            <Section title="6. Refund Methods">
              <p>Refunds are processed via the original payment method:</p>
              <ul>
                <li><strong>UPI / Net Banking:</strong> Refunded within 5-7 business days</li>
                <li><strong>Credit / Debit Card:</strong> Refunded within 7-10 business days</li>
                <li><strong>Cash on Delivery:</strong> Refunded as store credit or via bank transfer</li>
              </ul>
            </Section>

            <Section title="7. Non-Refundable Situations">
              <p>Refunds will not be issued in the following cases:</p>
              <ul>
                <li>Change of mind after delivery has been accepted</li>
                <li>Products that have been opened, cooked, or consumed (unless there is a quality issue)</li>
                <li>Issues reported more than 24 hours after delivery</li>
                <li>Delivery failures due to customer-side reasons (wrong address, not available, etc.)</li>
              </ul>
            </Section>

            <Section title="8. Store Credits">
              <p>
                In some cases, we may offer store credits instead of a monetary refund. Store credits do not expire and can be applied to any future order or subscription payment.
              </p>
            </Section>

            <Section title="9. Contact Us">
              <p>For any refund-related queries, reach out to our support team:</p>
              <ul>
                <li>Email: <strong>hello@meatly.in</strong></li>
                <li>Phone: <strong>+91 98765 43210</strong></li>
              </ul>
              <p>
                We aim to respond to all refund requests within 24 hours.
              </p>
            </Section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div className="mb-8">
      <h2 className="font-serif text-xl font-bold text-brand-cream mb-3">{title}</h2>
      <div className="space-y-3 text-sm text-brand-muted leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_strong]:text-brand-cream/90">
        {children}
      </div>
    </div>
  )
}
