import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Star } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=1600&q=80"
          alt="Premium meat"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal via-brand-charcoal/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-transparent" />
      </div>

      <div className="container-main relative z-10 pt-24 pb-16">
        <div className="max-w-2xl">
          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-red/10 border border-brand-red/30 mb-6"
          >
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} className="fill-brand-gold text-brand-gold" />
              ))}
            </div>
            <span className="text-sm text-brand-cream/80 font-medium">
              Trusted by 10,000+ families across India
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-brand-cream leading-tight mb-6"
          >
            Farm Fresh.{' '}
            <span className="text-brand-red">Delivered</span>{' '}
            Fresh.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-brand-cream/70 mb-8 leading-relaxed max-w-xl"
          >
            Premium curated boxes of chicken, mutton & seafood — delivered to your door on a subscription. No hormones. No preservatives. Just the finest cuts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              to="/subscribe"
              className="btn-primary text-base px-8 py-4 flex items-center justify-center gap-2 group"
            >
              Build Your Box
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/products"
              className="btn-secondary text-base px-8 py-4 flex items-center justify-center gap-2"
            >
              View Products
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-8 mt-12 pt-8 border-t border-brand-border/50"
          >
            {[
              { value: '15+', label: 'Premium Cuts' },
              { value: '10K+', label: 'Happy Families' },
              { value: '6', label: 'Cities Served' },
              { value: '2-hr', label: 'Delivery Windows' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="font-serif text-2xl font-bold text-brand-cream">{value}</p>
                <p className="text-xs text-brand-muted mt-0.5">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <div className="w-px h-12 bg-gradient-to-b from-brand-border to-transparent" />
        <span className="text-xs text-brand-muted tracking-widest uppercase">Scroll</span>
      </motion.div>
    </section>
  )
}
