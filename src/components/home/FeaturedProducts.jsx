import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { PRODUCTS_DATA } from '@/lib/utils'

const FEATURED = PRODUCTS_DATA.filter((p) => ['p1', 'p6', 'p10', 'p11'].includes(p.id))

export default function FeaturedProducts() {
  return (
    <section className="section-padding bg-brand-surface/30">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-4"
        >
          <div>
            <p className="text-brand-red text-sm font-semibold uppercase tracking-widest mb-2">Our Selection</p>
            <h2 className="text-heading text-3xl md:text-4xl font-bold">
              Premium Cuts
            </h2>
          </div>
          <Link to="/products" className="btn-secondary text-sm flex items-center gap-2 group shrink-0">
            View All Products
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="card-surface card-hover overflow-hidden group"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 right-3">
                  <span className="px-2 py-1 bg-black/60 backdrop-blur-sm rounded-lg text-xs font-medium text-brand-cream capitalize">
                    {product.proteinType}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-brand-cream mb-1">{product.name}</h3>
                <p className="text-xs text-brand-muted mb-3 line-clamp-2">{product.description}</p>
                <div className="flex gap-1.5">
                  {product.variants.map((v, vi) => (
                    <span
                      key={vi}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium border border-brand-border text-brand-muted"
                    >
                      {v.name}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
