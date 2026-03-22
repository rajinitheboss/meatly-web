import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Minus, Flame } from 'lucide-react'
import { useSubscriptionStore } from '@/store/subscriptionStore'
import { PRODUCTS_DATA, formatCurrency } from '@/lib/utils'
import Button from '@/components/ui/Button'

const PROTEIN_TABS = [
  { id: 'all', label: 'All' },
  { id: 'chicken', label: '🍗 Chicken' },
  { id: 'mutton', label: '🥩 Mutton' },
  { id: 'seafood', label: '🦐 Seafood' },
]

export default function CustomBoxStep() {
  const { customItems, addCustomItem, removeCustomItem, setStep, selectedBoxType } = useSubscriptionStore()
  const [tab, setTab] = useState('all')

  const allowedTypes = selectedBoxType?.proteinTypes || ['chicken', 'mutton', 'seafood']

  const filteredProducts = PRODUCTS_DATA.filter((p) => {
    if (!allowedTypes.includes(p.proteinType)) return false
    if (tab !== 'all' && p.proteinType !== tab) return false
    return true
  })

  function getQty(variantId) {
    return customItems.find((i) => i.variantId === variantId)?.quantity || 0
  }

  const totalItems = customItems.reduce((sum, i) => sum + i.quantity, 0)
  const totalPrice = customItems.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-cream mb-2">
          Build Your Box
        </h2>
        <p className="text-brand-muted">
          Handpick your cuts. Mix and match as you like.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 bg-brand-surface border border-brand-border rounded-xl p-1 w-fit">
        {PROTEIN_TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              tab === t.id ? 'bg-brand-red text-white' : 'text-brand-muted hover:text-brand-cream'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-1">
        {filteredProducts.map((product) => (
          <div key={product.id} className="card-surface p-4">
            <div className="flex gap-3">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-20 h-20 object-cover rounded-xl shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-brand-cream text-sm">{product.name}</h4>
                <p className="text-xs text-brand-muted mt-0.5 line-clamp-2">{product.description}</p>
                <div className="flex flex-col gap-2 mt-2">
                  {product.variants.map((variant, vi) => {
                    const qty = getQty(`${product.id}-${vi}`)
                    return (
                      <div key={vi} className="flex items-center justify-between gap-2">
                        <div>
                          <span className="text-xs text-brand-muted">{variant.name}</span>
                          <span className="text-xs font-semibold text-brand-cream ml-2">{formatCurrency(variant.price)}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          {qty > 0 ? (
                            <>
                              <button
                                onClick={() => removeCustomItem(`${product.id}-${vi}`)}
                                className="w-6 h-6 rounded-full bg-brand-border flex items-center justify-center hover:bg-brand-red transition-colors"
                              >
                                <Minus size={12} className="text-brand-cream" />
                              </button>
                              <span className="text-sm font-bold text-brand-cream w-4 text-center">{qty}</span>
                            </>
                          ) : null}
                          <button
                            onClick={() => addCustomItem(`${product.id}-${vi}`, product.name, variant.name, variant.price)}
                            className="w-6 h-6 rounded-full bg-brand-red flex items-center justify-center hover:bg-brand-red-light transition-colors"
                          >
                            <Plus size={12} className="text-white" />
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Summary */}
      {totalItems > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-surface p-4 flex items-center justify-between"
        >
          <div>
            <p className="text-sm text-brand-muted">{totalItems} item{totalItems !== 1 ? 's' : ''} selected</p>
            <div className="flex flex-wrap gap-1 mt-1">
              {customItems.slice(0, 3).map((item) => (
                <span key={item.variantId} className="text-xs text-brand-cream/70">
                  {item.productName} ({item.quantity})
                </span>
              ))}
              {customItems.length > 3 && <span className="text-xs text-brand-muted">+{customItems.length - 3} more</span>}
            </div>
          </div>
          <div className="text-right">
            <p className="font-serif text-xl font-bold text-brand-cream">{formatCurrency(totalPrice)}</p>
            <p className="text-xs text-brand-muted">est. total</p>
          </div>
        </motion.div>
      )}

      <div className="flex justify-between">
        <Button variant="secondary" onClick={() => setStep(1)}>Back</Button>
        <Button onClick={() => setStep(3)} disabled={totalItems === 0} size="lg">
          Continue
        </Button>
      </div>
    </div>
  )
}
