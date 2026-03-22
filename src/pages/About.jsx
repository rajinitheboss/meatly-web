import { motion } from 'framer-motion'
import { Leaf, ShieldCheck, Truck, Thermometer, Heart, Users, Target, Eye } from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const VALUES = [
  {
    icon: Leaf,
    title: 'Farm-Fresh Sourcing',
    description: 'We work directly with trusted farms and fisheries across India. No middlemen, no compromise — every cut is sourced with care for quality and freshness.',
  },
  {
    icon: ShieldCheck,
    title: 'No Hormones. No Preservatives.',
    description: 'Our meats are free from growth hormones, antibiotics, and artificial preservatives. What you get is 100% natural, the way it should be.',
  },
  {
    icon: Thermometer,
    title: 'Cold Chain Integrity',
    description: 'From processing to your doorstep, every product stays temperature-controlled. Our cold chain never breaks, ensuring peak freshness on delivery.',
  },
  {
    icon: Truck,
    title: 'Twice-a-Week Delivery',
    description: 'We deliver twice every week on days you choose. No stale freezer stockpiles — just fresh, ready-to-cook meat arriving when you need it.',
  },
]

const STATS = [
  { value: '12+', label: 'Premium Cuts' },
  { value: '2x', label: 'Deliveries per Week' },
  { value: '100%', label: 'Hormone-Free' },
  { value: '0°C', label: 'Cold Chain' },
]

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16">
        {/* Hero */}
        <div className="bg-brand-surface border-b border-brand-border py-16 md:py-20">
          <div className="container-main text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p className="text-brand-red text-sm font-semibold uppercase tracking-widest mb-3">About Us</p>
              <h1 className="font-serif text-3xl md:text-5xl font-bold text-brand-cream mb-4 max-w-3xl mx-auto">
                We Believe You Deserve Better Meat
              </h1>
              <p className="text-brand-muted max-w-2xl mx-auto text-lg leading-relaxed">
                Meatly was born from a simple frustration — why is it so hard to get consistently fresh, high-quality meat delivered to your home? We set out to fix that.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <div className="container-main py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map(({ value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="font-serif text-3xl md:text-4xl font-bold text-brand-red">{value}</p>
                <p className="text-sm text-brand-muted mt-1">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Our Story */}
        <section className="section-padding bg-brand-surface/30">
          <div className="container-main">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-brand-red text-sm font-semibold uppercase tracking-widest mb-2">Our Story</p>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-cream mb-4">
                  From Kitchen Tables to Your Table
                </h2>
                <div className="space-y-4 text-brand-muted leading-relaxed">
                  <p>
                    It started with a conversation over dinner. We were tired of unpredictable quality from local butchers, unreliable delivery apps, and never really knowing where our food came from.
                  </p>
                  <p>
                    So we built Meatly — a subscription service that puts quality, transparency, and convenience first. We partnered directly with farms and fisheries, built our own cold chain infrastructure, and designed a service around how families actually cook.
                  </p>
                  <p>
                    Today, Meatly delivers curated boxes of premium chicken, mutton, and seafood — twice a week, on days you choose, with zero compromise on freshness.
                  </p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-4"
              >
                {[
                  { icon: Target, title: 'Our Mission', text: 'Make premium-quality meat accessible to every Indian household through reliable subscriptions.' },
                  { icon: Eye, title: 'Our Vision', text: 'Become India\'s most trusted name in fresh meat delivery — built on quality, not shortcuts.' },
                  { icon: Heart, title: 'Our Promise', text: 'If you\'re not 100% satisfied with the quality, we\'ll replace it or refund you. No questions.' },
                  { icon: Users, title: 'Our Team', text: 'A lean, passionate team of food lovers, supply chain operators, and tech builders.' },
                ].map(({ icon: Icon, title, text }, i) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="card-surface p-4"
                  >
                    <div className="w-9 h-9 rounded-xl bg-brand-red/10 flex items-center justify-center mb-3">
                      <Icon size={18} className="text-brand-red" />
                    </div>
                    <h3 className="font-semibold text-brand-cream text-sm mb-1">{title}</h3>
                    <p className="text-xs text-brand-muted leading-relaxed">{text}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* How We Source */}
        <section className="section-padding">
          <div className="container-main">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <p className="text-brand-red text-sm font-semibold uppercase tracking-widest mb-2">What Sets Us Apart</p>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-cream mb-3">
                Quality You Can Trust
              </h2>
              <p className="text-brand-muted max-w-lg mx-auto">
                Every step of our process is designed around one thing — getting the freshest, cleanest meat to your kitchen.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {VALUES.map(({ icon: Icon, title, description }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="card-surface p-6 flex gap-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-brand-red/10 flex items-center justify-center shrink-0">
                    <Icon size={22} className="text-brand-red" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-cream mb-1">{title}</h3>
                    <p className="text-sm text-brand-muted leading-relaxed">{description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-brand-surface/30">
          <div className="container-main text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-cream mb-3">
                Ready to Taste the Difference?
              </h2>
              <p className="text-brand-muted max-w-md mx-auto mb-6">
                Join Meatly and get premium, farm-fresh meat delivered to your door — twice a week, every week.
              </p>
              <a
                href="/subscribe"
                className="btn-primary inline-flex items-center gap-2 text-sm px-6 py-3"
              >
                Choose Your Box
              </a>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
