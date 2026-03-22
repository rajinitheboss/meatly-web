import { useState } from 'react'
import { motion } from 'framer-motion'
import { Flame } from 'lucide-react'

export default function ProductCard({ product }) {
  const [selectedVariant, setSelectedVariant] = useState(0)
  const [showTip, setShowTip] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-surface card-hover overflow-hidden flex flex-col group"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        {/* Cook tip toggle */}
        <button
          className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-brand-cream/70 hover:text-brand-cream transition-colors"
          onClick={() => setShowTip(!showTip)}
          title="Cook tips"
        >
          <Flame size={14} />
        </button>

        {/* Protein tag */}
        <div className="absolute bottom-3 right-3">
          <span className="px-2 py-1 bg-black/60 backdrop-blur-sm rounded-lg text-xs font-medium text-brand-cream capitalize">
            {product.proteinType}
          </span>
        </div>

        {/* Cook tip overlay */}
        {showTip && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute inset-0 bg-black/85 backdrop-blur-sm p-4 flex flex-col justify-center"
          >
            <div className="flex items-center gap-2 mb-2">
              <Flame size={14} className="text-brand-red" />
              <span className="text-xs font-bold text-brand-red uppercase tracking-wide">Cook Tip</span>
            </div>
            <p className="text-xs text-brand-cream/90 leading-relaxed">{product.cookTips}</p>
            <button
              className="mt-3 text-xs text-brand-muted hover:text-brand-cream"
              onClick={() => setShowTip(false)}
            >
              Close
            </button>
          </motion.div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-brand-cream">{product.name}</h3>
          {product.isBoneless && (
            <span className="text-xs px-1.5 py-0.5 bg-green-900/30 text-green-400 rounded font-medium shrink-0">
              Boneless
            </span>
          )}
        </div>
        <p className="text-xs text-brand-muted mb-3 line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Available amounts */}
        <div className="flex gap-1.5">
          {product.variants.map((v, i) => (
            <span
              key={i}
              className="px-2.5 py-1 rounded-lg text-xs font-medium border border-brand-border text-brand-muted"
            >
              {v.name}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
