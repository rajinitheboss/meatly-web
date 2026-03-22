import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import BoxFrequencyStep from '@/components/subscription/BoxTypeStep'
import CustomBoxStep from '@/components/subscription/CustomBoxStep'
import DeliveryStep from '@/components/subscription/DeliveryStep'
import ReviewStep from '@/components/subscription/ReviewStep'
import { useSubscriptionStore } from '@/store/subscriptionStore'
import { cn, BOX_TYPES } from '@/lib/utils'

const STEPS = [
  { n: 1, label: 'Box & Frequency' },
  { n: 2, label: 'Build Box' },
  { n: 3, label: 'Delivery' },
  { n: 4, label: 'Review' },
]

export default function Subscribe() {
  const [searchParams] = useSearchParams()
  const { step, setBoxType, setFrequency } = useSubscriptionStore()

  // Pre-fill from query params (coming from home page)
  useEffect(() => {
    const boxParam = searchParams.get('box')
    const frequencyParam = searchParams.get('frequency')
    if (boxParam) {
      const box = BOX_TYPES.find((b) => b.id === boxParam)
      if (box) setBoxType(box)
    }
    if (frequencyParam) setFrequency(frequencyParam)
  }, [])

  const renderStep = () => {
    if (step === 1) return <BoxFrequencyStep />
    if (step === 2) return <CustomBoxStep />
    if (step === 3) return <DeliveryStep />
    if (step === 4) return <ReviewStep />
    return null
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16">
        {/* Progress Header */}
        <div className="bg-brand-surface border-b border-brand-border py-6 sticky top-16 z-20">
          <div className="container-main">
            <div className="flex items-center justify-center gap-2 sm:gap-4">
              {STEPS.map(({ n, label }, i) => {
                const isCompleted = step > n
                const isActive = step === n

                return (
                  <div key={n} className="flex items-center gap-2 sm:gap-4">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <div className={cn(
                        'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all',
                        isCompleted ? 'step-completed' : isActive ? 'step-active' : 'step-inactive'
                      )}>
                        {isCompleted ? <Check size={12} /> : i + 1}
                      </div>
                      <span className={cn(
                        'text-xs font-medium hidden sm:block transition-colors',
                        isActive ? 'text-brand-cream' : isCompleted ? 'text-brand-red' : 'text-brand-muted'
                      )}>
                        {label}
                      </span>
                    </div>
                    {i < STEPS.length - 1 && (
                      <div className={cn('w-8 h-px transition-colors', isCompleted ? 'bg-brand-red' : 'bg-brand-border')} />
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Step Content */}
        <div className="container-main py-8 md:py-12">
          <div className="max-w-4xl mx-auto">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {renderStep()}
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
