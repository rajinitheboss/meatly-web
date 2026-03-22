import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    location: 'Bangalore',
    rating: 5,
    text: "The salmon fillets are absolutely incredible — just as good as what I'd get at a restaurant. My family now looks forward to Meatly delivery day every week!",
    avatar: 'PS',
    since: 'Subscriber since Jan 2024',
  },
  {
    name: 'Rahul Mehta',
    location: 'Mumbai',
    rating: 5,
    text: 'The mutton is exceptionally tender and fresh. Biryani has never tasted this good at home. The cold chain packaging keeps everything perfectly fresh.',
    avatar: 'RM',
    since: 'Subscriber since Nov 2023',
  },
  {
    name: 'Anjali Krishnan',
    location: 'Chennai',
    rating: 5,
    text: "I love the flexibility — I can pause when I travel and the WhatsApp notifications are super helpful. The surmai steaks are divine.",
    avatar: 'AK',
    since: 'Subscriber since Mar 2024',
  },
  {
    name: 'Vikram Patel',
    location: 'Delhi',
    rating: 5,
    text: 'Switched to Meatly 6 months ago and never looked back. The chicken breast is so fresh and the keema makes incredible kebabs.',
    avatar: 'VP',
    since: 'Subscriber since Aug 2023',
  },
]

export default function Testimonials() {
  return (
    <section className="section-padding bg-brand-surface/30">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-brand-red text-sm font-semibold uppercase tracking-widest mb-2">Testimonials</p>
          <h2 className="text-heading text-3xl md:text-4xl font-bold">
            Loved by Families Across India
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map(({ name, location, rating, text, avatar, since }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card-surface p-6 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5">
                  {[...Array(rating)].map((_, j) => (
                    <Star key={j} size={14} className="fill-brand-gold text-brand-gold" />
                  ))}
                </div>
                <Quote size={20} className="text-brand-red/30" />
              </div>
              <p className="text-sm text-brand-cream/80 leading-relaxed flex-1">{text}</p>
              <div className="flex items-center gap-3 pt-2 border-t border-brand-border">
                <div className="w-9 h-9 rounded-full bg-brand-red/20 flex items-center justify-center text-xs font-bold text-brand-red shrink-0">
                  {avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-cream">{name}</p>
                  <p className="text-xs text-brand-muted">{location} · {since}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
