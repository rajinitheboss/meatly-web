import { motion } from 'framer-motion'
import { Check, Users } from 'lucide-react'
import { useSubscriptionStore } from '@/store/subscriptionStore'
import { formatCurrency, PRICING } from '@/lib/utils'
import Button from '@/components/ui/Button'

const SIZES = [
  {
    id: 'small',
    label: 'Small',
    serves: 'Serves 2',
    cuts: '4-5 cuts',
    weight: '~1.5 kg total',
    icon: '👫',
  },
  {
    id: 'medium',
    label: 'Medium',
    serves: 'Serves 4',
    cuts: '7-8 cuts',
    weight: '~3 kg total',
    icon: '👨‍👩‍👧‍👦',
    popular: true,
  },
  {
    id: 'large',
    label: 'Large',
    serves: 'Serves 6+',
    cuts: '10-12 cuts',
    weight: '~5 kg total',
    icon: '🏠',
  },
]

const FREQUENCIES = [
  {
    id: 'weekly',
    label: 'Every Week',
    badge: 'Most Flexible',
    desc: 'Freshest possible delivery',
    badgeColor: 'bg-blue-900/30 text-blue-400',
  },
  {
    id: 'biweekly',
    label: 'Every 2 Weeks',
    badge: 'Most Popular',
    desc: 'Perfect balance',
    badgeColor: 'bg-brand-red/20 text-brand-red',
    popular: true,
  },
  {
    id: 'monthly',
    label: 'Once a Month',
    badge: 'Best Value',
    desc: 'Maximum savings',
    badgeColor: 'bg-green-900/30 text-green-400',
  },
]

export default function SizeFrequencyStep() {
  const { selectedSize, selectedFrequency, setSize, setFrequency, nextStep, prevStep, selectedBoxType } = useSubscriptionStore()

  const price = selectedSize && selectedFrequency ? PRICING[selectedSize][selectedFrequency] : null

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-cream mb-2">
          Size & Frequency
        </h2>
        <p className="text-brand-muted">
          How much and how often would you like your <span className="text-brand-cream">{selectedBoxType?.name}</span>?
        </p>
      </div>

      {/* Size */}
      <div>
        <h3 className="text-sm font-semibold text-brand-cream/70 uppercase tracking-wider mb-3">
          Box Size
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {SIZES.map((s, i) => {
            const isSelected = selectedSize === s.id
            return (
              <motion.button
                key={s.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setSize(s.id)}
                className={`relative text-left p-4 rounded-2xl border-2 transition-all ${
                  isSelected
                    ? 'border-brand-red bg-brand-red/10'
                    : 'border-brand-border bg-brand-surface hover:border-brand-red/40'
                }`}
              >
                {s.popular && (
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-brand-red rounded-full text-xs font-bold text-white whitespace-nowrap">
                    Popular
                  </div>
                )}
                {isSelected && (
                  <div className="absolute top-3 right-3 w-5 h-5 bg-brand-red rounded-full flex items-center justify-center">
                    <Check size={12} className="text-white" />
                  </div>
                )}
                <div className="text-2xl mb-2">{s.icon}</div>
                <p className="font-semibold text-brand-cream">{s.label}</p>
                <p className="text-sm text-brand-red font-medium">{s.serves}</p>
                <p className="text-xs text-brand-muted mt-1">{s.cuts} · {s.weight}</p>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Frequency */}
      <div>
        <h3 className="text-sm font-semibold text-brand-cream/70 uppercase tracking-wider mb-3">
          Delivery Frequency
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {FREQUENCIES.map((f, i) => {
            const isSelected = selectedFrequency === f.id
            const priceForThis = selectedSize ? PRICING[selectedSize][f.id] : null
            return (
              <motion.button
                key={f.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setFrequency(f.id)}
                className={`relative text-left p-4 rounded-2xl border-2 transition-all ${
                  isSelected
                    ? 'border-brand-red bg-brand-red/10'
                    : 'border-brand-border bg-brand-surface hover:border-brand-red/40'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-3 right-3 w-5 h-5 bg-brand-red rounded-full flex items-center justify-center">
                    <Check size={12} className="text-white" />
                  </div>
                )}
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${f.badgeColor}`}>
                    {f.badge}
                  </span>
                </div>
                <p className="font-semibold text-brand-cream">{f.label}</p>
                <p className="text-xs text-brand-muted mt-1">{f.desc}</p>
                {priceForThis && (
                  <p className="text-brand-red font-bold mt-2 text-sm">
                    {formatCurrency(priceForThis)}/delivery
                  </p>
                )}
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Summary */}
      {price && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-surface p-4 flex items-center justify-between"
        >
          <div>
            <p className="text-sm text-brand-muted">Your plan</p>
            <p className="font-semibold text-brand-cream">
              {SIZES.find((s) => s.id === selectedSize)?.label} Box · {FREQUENCIES.find((f) => f.id === selectedFrequency)?.label}
            </p>
          </div>
          <div className="text-right">
            <p className="font-serif text-2xl font-bold text-brand-cream">{formatCurrency(price)}</p>
            <p className="text-xs text-brand-muted">per delivery</p>
          </div>
        </motion.div>
      )}

      <div className="flex justify-between">
        <Button variant="secondary" onClick={prevStep}>Back</Button>
        <Button onClick={nextStep} disabled={!selectedSize || !selectedFrequency} size="lg">
          Continue
        </Button>
      </div>
    </div>
  )
}
