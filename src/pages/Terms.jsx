import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function Terms() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16">
        <div className="container-main py-12 md:py-16 max-w-3xl">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-brand-cream mb-2">Terms of Service</h1>
          <p className="text-sm text-brand-muted mb-8">Last updated: March 2026</p>

          <div className="prose-policy">
            <Section title="1. Acceptance of Terms">
              <p>
                By accessing or using the services provided by Meatly Foods Pvt. Ltd. ("Meatly", "we", "us", or "our"), including our website, application, and subscription services (collectively, the "Services"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use our Services.
              </p>
            </Section>

            <Section title="2. Eligibility">
              <p>
                You must be at least 18 years of age to use our Services. By using our Services, you represent and warrant that you meet this requirement and have the legal capacity to enter into these Terms.
              </p>
            </Section>

            <Section title="3. Account Registration">
              <p>
                To access certain features of our Services, you must create an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to provide accurate and complete information during registration and to update your information as necessary.
              </p>
            </Section>

            <Section title="4. Subscription Services">
              <p><strong>Subscription Plans:</strong> We offer various subscription boxes (Chicken Box, Chicken + Seafood Box, and Custom Box) with different delivery frequencies (weekly, bi-weekly, and monthly). Details of each plan, including pricing and contents, are available on our website.</p>
              <p><strong>Deliveries:</strong> We deliver twice per week on days selected by you during the subscription setup. Delivery schedules may be subject to change based on availability and logistics.</p>
              <p><strong>Modifications:</strong> You may modify your subscription preferences, including box type, frequency, and delivery details, through your account dashboard.</p>
              <p><strong>Cancellation:</strong> You may cancel your subscription at any time through your dashboard. Cancellation will take effect at the end of your current billing cycle. No refunds will be issued for partial billing periods.</p>
              <p><strong>Pausing:</strong> You may pause your subscription at any time. No charges will be applied during the paused period.</p>
            </Section>

            <Section title="5. Pricing & Payments">
              <p>
                All prices are listed in Indian Rupees (INR) and are inclusive of applicable taxes unless otherwise stated. We reserve the right to modify prices at any time with prior notice. Payment is due at the time of delivery or as specified during checkout.
              </p>
              <p>
                Longer subscription commitments (bi-weekly, monthly) receive discounts as displayed on our pricing page. These discounts apply to the base weekly price.
              </p>
            </Section>

            <Section title="6. Delivery">
              <p><strong>Service Areas:</strong> Our delivery services are currently available in select pin codes across major Indian cities. You can verify serviceability by entering your pin code during checkout.</p>
              <p><strong>Delivery Windows:</strong> We offer morning (7:00 AM – 10:00 AM) and evening (5:00 PM – 8:00 PM) delivery slots. While we strive to deliver within the selected time window, delays may occur due to unforeseen circumstances.</p>
              <p><strong>Failed Deliveries:</strong> If a delivery cannot be completed due to reasons attributable to you (incorrect address, unavailability, etc.), we will attempt redelivery. Additional delivery charges may apply.</p>
            </Section>

            <Section title="7. Product Quality">
              <p>
                We are committed to delivering the highest quality meat and seafood products. All products are sourced from trusted suppliers, processed under strict hygiene standards, and maintained in a temperature-controlled cold chain throughout transit.
              </p>
              <p>
                If you receive a product that does not meet our quality standards, please contact us within 24 hours of delivery for a replacement or refund.
              </p>
            </Section>

            <Section title="8. Intellectual Property">
              <p>
                All content on our Services — including text, graphics, logos, images, and software — is the property of Meatly or its licensors and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works from our content without our prior written consent.
              </p>
            </Section>

            <Section title="9. Limitation of Liability">
              <p>
                To the maximum extent permitted by law, Meatly shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your use of our Services. Our total liability shall not exceed the amount paid by you for the Services in the preceding 12 months.
              </p>
            </Section>

            <Section title="10. Governing Law">
              <p>
                These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts in Bangalore, Karnataka.
              </p>
            </Section>

            <Section title="11. Changes to These Terms">
              <p>
                We reserve the right to modify these Terms at any time. We will notify you of material changes by posting the updated Terms on our website. Your continued use of our Services after such changes constitutes your acceptance of the new Terms.
              </p>
            </Section>

            <Section title="12. Contact Us">
              <p>If you have any questions about these Terms, please contact us:</p>
              <ul>
                <li>Email: <strong>hello@meatly.in</strong></li>
                <li>Phone: <strong>+91 98765 43210</strong></li>
              </ul>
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
