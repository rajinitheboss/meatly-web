import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function Privacy() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16">
        <div className="container-main py-12 md:py-16 max-w-3xl">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-brand-cream mb-2">Privacy Policy</h1>
          <p className="text-sm text-brand-muted mb-8">Last updated: March 2026</p>

          <div className="prose-policy">
            <Section title="1. Introduction">
              <p>
                Meatly Foods Pvt. Ltd. ("Meatly", "we", "us", or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website, mobile application, and subscription services (collectively, the "Services").
              </p>
              <p>
                By using our Services, you agree to the collection and use of information in accordance with this policy.
              </p>
            </Section>

            <Section title="2. Information We Collect">
              <p><strong>Personal Information:</strong> When you create an account, subscribe, or place an order, we collect your name, phone number, email address, delivery address, and payment information.</p>
              <p><strong>Usage Data:</strong> We automatically collect information about how you interact with our Services, including your IP address, browser type, pages visited, and access times.</p>
              <p><strong>Device Information:</strong> We may collect information about the device you use to access our Services, including device type, operating system, and unique device identifiers.</p>
              <p><strong>Location Data:</strong> We collect delivery address information and may collect approximate location data to verify service availability in your area.</p>
            </Section>

            <Section title="3. How We Use Your Information">
              <p>We use the information we collect to:</p>
              <ul>
                <li>Process and fulfil your subscription orders and deliveries</li>
                <li>Create and manage your account</li>
                <li>Communicate with you about orders, deliveries, and service updates</li>
                <li>Verify serviceability in your delivery area</li>
                <li>Process payments and prevent fraud</li>
                <li>Improve our products, Services, and customer experience</li>
                <li>Send promotional offers and updates (with your consent)</li>
                <li>Comply with legal obligations</li>
              </ul>
            </Section>

            <Section title="4. Information Sharing">
              <p>We do not sell your personal information. We may share your information with:</p>
              <ul>
                <li><strong>Delivery Partners:</strong> To fulfil your orders and manage deliveries</li>
                <li><strong>Payment Processors:</strong> To process transactions securely</li>
                <li><strong>Service Providers:</strong> Third-party vendors who help us operate our Services (e.g., cloud hosting, analytics)</li>
                <li><strong>Legal Requirements:</strong> When required by law, regulation, or legal process</li>
              </ul>
            </Section>

            <Section title="5. Data Security">
              <p>
                We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.
              </p>
            </Section>

            <Section title="6. Data Retention">
              <p>
                We retain your personal information for as long as your account is active or as needed to provide you Services. We may retain certain information for legitimate business purposes or as required by law.
              </p>
            </Section>

            <Section title="7. Your Rights">
              <p>You have the right to:</p>
              <ul>
                <li>Access, update, or delete your personal information</li>
                <li>Opt out of marketing communications</li>
                <li>Request a copy of the data we hold about you</li>
                <li>Withdraw consent where processing is based on consent</li>
              </ul>
              <p>To exercise any of these rights, contact us at <strong>hello@meatly.in</strong>.</p>
            </Section>

            <Section title="8. Cookies">
              <p>
                We use cookies and similar technologies to enhance your experience, analyse usage patterns, and deliver relevant content. You can manage your cookie preferences through your browser settings.
              </p>
            </Section>

            <Section title="9. Changes to This Policy">
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.
              </p>
            </Section>

            <Section title="10. Contact Us">
              <p>If you have any questions about this Privacy Policy, please contact us:</p>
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
