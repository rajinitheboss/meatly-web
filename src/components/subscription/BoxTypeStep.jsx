import { motion } from 'framer-motion'
import { Check, Sparkles } from 'lucide-react'
import { BOX_TYPES, DELIVERIES_PER_WEEK, FREQUENCY_WEEKS } from '@/lib/utils'
import { useSubscriptionStore } from '@/store/subscriptionStore'
import Button from '@/components/ui/Button'

const TEMPLATES = BOX_TYPES.filter((bt) => !bt.isCustom)
const CUSTOM_BOX = BOX_TYPES.find((bt) => bt.isCustom)

const FREQUENCIES = [
  {
    id: 'weekly',
    label: 'Weekly',
    desc: '1 week · 2 deliveries',
    sub: 'Pay every week',
    badgeColor: 'bg-blue-900/30 text-blue-400',
  },
  {
    id: 'biweekly',
    label: 'Bi-Weekly',
    desc: '2 weeks · 4 deliveries',
    sub: 'Pay every 2 weeks · Save 5%',
    badgeColor: 'bg-brand-red/20 text-brand-red',
    popular: true,
  },
  {
    id: 'monthly',
    label: 'Monthly',
    desc: '4 weeks · 8 deliveries',
    sub: 'Pay every 4 weeks · Save 10%',
    badgeColor: 'bg-green-900/30 text-green-400',
  },
]

export default function BoxTypeStep() {
  const { selectedBoxType, selectedFrequency, setBoxType, setFrequency, setStep } = useSubscriptionStore()

  function handleSelectTemplate(template) {
    // Templates pre-fill items but still go through the Build Box step
    setBoxType(template)
  }

  function handleSelectScratch() {
    setBoxType(CUSTOM_BOX)
  }

  function handleContinue() {
    if (!selectedBoxType || !selectedFrequency) return
    setStep(2) // Always go to Build Box — templates pre-fill, scratch starts empty
  }

  // Determine which starting point is selected
  const selectedId = selectedBoxType?.id
  const isTemplate = selectedId && selectedId !== 'custom'
  const isScratch = selectedId === 'custom'

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-cream mb-2">
          Build Your Box
        </h2>
        <p className="text-brand-muted">
          Start from scratch or use a popular template as your starting point
        </p>
      </div>

      {/* Starting Point */}
      <div>
        <h3 className="text-sm font-semibold text-brand-cream/70 uppercase tracking-wider mb-3">
          Starting Point
        </h3>

        {/* Start from scratch */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={handleSelectScratch}
          className={`relative w-full text-left p-5 rounded-2xl border-2 transition-all mb-3 ${
            isScratch
              ? 'border-brand-red bg-brand-red/10'
              : 'border-brand-border bg-brand-surface hover:border-brand-red/40'
          }`}
        >
          {isScratch && (
            <div className="absolute top-4 right-4 w-5 h-5 bg-brand-red rounded-full flex items-center justify-center">
              <Check size={12} className="text-white" />
            </div>
          )}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-red/20 to-brand-red/5 flex items-center justify-center text-xl">
              <Sparkles size={20} className="text-brand-red" />
            </div>
            <div>
              <p className="font-semibold text-brand-cream">Start from scratch</p>
              <p className="text-xs text-brand-muted mt-0.5">Handpick every cut — full control over your box</p>
            </div>
          </div>
        </motion.button>

        {/* Templates */}
        <p className="text-xs text-brand-muted mb-2 uppercase tracking-wider font-medium">Or start with a template</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TEMPLATES.map((bt, i) => {
            const isSelected = selectedId === bt.id
            return (
              <motion.button
                key={bt.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + i * 0.05 }}
                onClick={() => handleSelectTemplate(bt)}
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
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{bt.icon}</span>
                  <div>
                    <p className="font-semibold text-brand-cream text-sm">{bt.name}</p>
                    <p className="text-xs text-brand-muted">{bt.description}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1">
                  {bt.features.slice(0, 3).map((f) => (
                    <span key={f} className="text-[11px] px-2 py-0.5 bg-brand-border/50 rounded-full text-brand-muted">
                      {f}
                    </span>
                  ))}
                  {bt.features.length > 3 && (
                    <span className="text-[11px] px-2 py-0.5 text-brand-muted">+{bt.features.length - 3}</span>
                  )}
                </div>
              </motion.button>
            )
          })}
        </div>
        {isTemplate && (
          <p className="text-xs text-brand-muted mt-2">
            Items will be pre-filled — you can add, remove, or change anything in the next step.
          </p>
        )}
      </div>

      {/* Frequency */}
      <div>
        <h3 className="text-sm font-semibold text-brand-cream/70 uppercase tracking-wider mb-3">
          Subscription Frequency
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {FREQUENCIES.map((f, i) => {
            const isSelected = selectedFrequency === f.id
            return (
              <motion.button
                key={f.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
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
                {f.popular && (
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-brand-red rounded-full text-xs font-bold text-white whitespace-nowrap">
                    Popular
                  </div>
                )}
                <p className="font-semibold text-brand-cream">{f.label}</p>
                <p className="text-xs text-brand-muted mt-0.5">{f.desc}</p>
                <p className="text-xs text-brand-muted mt-0.5">{f.sub}</p>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Summary */}
      {selectedBoxType && selectedFrequency && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-surface p-4 flex items-center justify-between"
        >
          <div>
            <p className="text-sm text-brand-muted">Your plan</p>
            <p className="font-semibold text-brand-cream">
              {isTemplate ? `${selectedBoxType.name} (template)` : 'Custom Box'} · {FREQUENCIES.find((f) => f.id === selectedFrequency)?.label}
            </p>
            <p className="text-xs text-brand-muted mt-0.5">
              {DELIVERIES_PER_WEEK * FREQUENCY_WEEKS[selectedFrequency]} deliveries per billing cycle
            </p>
          </div>
        </motion.div>
      )}

      <div className="flex justify-end">
        <Button
          onClick={handleContinue}
          disabled={!selectedBoxType || !selectedFrequency}
          size="lg"
        >
          {isTemplate ? 'Customize Items' : 'Pick Your Cuts'}
        </Button>
      </div>
    </div>
  )
}
