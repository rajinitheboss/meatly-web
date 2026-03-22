import { useState, useMemo } from 'react'
import { AnimatePresence } from 'framer-motion'
import ProductCard from './ProductCard'
import { PRODUCTS_DATA } from '@/lib/utils'

const PROTEIN_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'chicken', label: '🍗 Chicken' },
  { id: 'mutton', label: '🥩 Mutton' },
  { id: 'seafood', label: '🦐 Seafood' },
]

export default function ProductCatalog() {
  const [protein, setProtein] = useState('all')
  const [bonelessOnly, setBonelessOnly] = useState(false)

  const filtered = useMemo(() => {
    let products = [...PRODUCTS_DATA]

    if (protein !== 'all') {
      products = products.filter((p) => p.proteinType === protein)
    }

    if (bonelessOnly) {
      products = products.filter((p) => p.isBoneless)
    }

    return products
  }, [protein, bonelessOnly])

  return (
    <div>
      {/* Filters Bar */}
      <div className="sticky top-16 z-30 bg-brand-charcoal/95 backdrop-blur-md border-b border-brand-border py-4">
        <div className="container-main flex flex-col sm:flex-row gap-3">
          {/* Protein Tabs */}
          <div className="flex items-center gap-1 bg-brand-surface border border-brand-border rounded-xl p-1">
            {PROTEIN_FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setProtein(f.id)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  protein === f.id
                    ? 'bg-brand-red text-white'
                    : 'text-brand-muted hover:text-brand-cream'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Boneless toggle */}
          <label className="flex items-center gap-2 cursor-pointer whitespace-nowrap">
            <div
              onClick={() => setBonelessOnly(!bonelessOnly)}
              className={`relative w-9 h-5 rounded-full transition-colors ${
                bonelessOnly ? 'bg-brand-red' : 'bg-brand-border'
              }`}
            >
              <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${bonelessOnly ? 'translate-x-4' : 'translate-x-0.5'}`} />
            </div>
            <span className="text-sm text-brand-muted">Boneless only</span>
          </label>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container-main py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-brand-muted">
            {filtered.length} {filtered.length === 1 ? 'product' : 'products'} found
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-4xl mb-4">🔍</p>
            <p className="text-lg font-semibold text-brand-cream mb-2">No products found</p>
            <p className="text-brand-muted text-sm">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  )
}
