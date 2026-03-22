import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, ArrowLeft, Shield, Smartphone } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { formatPhoneForSupabase } from '@/lib/utils'
import Button from '@/components/ui/Button'
import toast from 'react-hot-toast'

export default function Login() {
  const { sendOTP, verifyOTP, user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/dashboard'

  const [step, setStep] = useState('phone') // 'phone' | 'otp'
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [formattedPhone, setFormattedPhone] = useState('')

  if (user) {
    navigate(from, { replace: true })
    return null
  }

  async function handleSendOTP(e) {
    e.preventDefault()
    const cleaned = phone.replace(/\D/g, '')
    if (cleaned.length !== 10) {
      toast.error('Enter a valid 10-digit mobile number')
      return
    }
    const formatted = formatPhoneForSupabase(cleaned)
    setLoading(true)
    try {
      await sendOTP(formatted)
      setFormattedPhone(formatted)
      setStep('otp')
      toast.success('OTP sent to your phone!')
    } catch (err) {
      toast.error(err.message || 'Failed to send OTP. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function handleOTPChange(value, index) {
    const newOtp = [...otp]
    newOtp[index] = value.replace(/\D/g, '').slice(-1)
    setOtp(newOtp)
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus()
    }
  }

  function handleOTPKeyDown(e, index) {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus()
    }
  }

  function handleOTPPaste(e) {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    const newOtp = pasted.split('').concat(Array(6).fill('')).slice(0, 6)
    setOtp(newOtp)
    document.getElementById(`otp-${Math.min(pasted.length, 5)}`)?.focus()
  }

  async function handleVerifyOTP(e) {
    e.preventDefault()
    const token = otp.join('')
    if (token.length !== 6) {
      toast.error('Enter the complete 6-digit OTP')
      return
    }
    setLoading(true)
    try {
      await verifyOTP(formattedPhone, token)
      toast.success('Welcome to Meatly! 🥩')
      navigate(from, { replace: true })
    } catch (err) {
      toast.error(err.message || 'Invalid OTP. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-brand-charcoal flex">
      {/* Left: Decorative */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=800&q=80"
          alt="Premium meat"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal/50 to-brand-charcoal/80" />
        <div className="relative z-10 flex flex-col justify-center p-16">
          <Link to="/" className="flex items-center gap-2 mb-12">
            <div className="w-10 h-10 bg-brand-red rounded-xl flex items-center justify-center">
              <span className="font-serif font-bold text-white">M</span>
            </div>
            <span className="font-serif font-bold text-2xl text-brand-cream">Meatly</span>
          </Link>
          <h2 className="font-serif text-4xl font-bold text-brand-cream mb-4 leading-tight">
            Premium meat,<br />delivered fresh<br />to your door.
          </h2>
          <p className="text-brand-cream/60 max-w-sm">
            Join 10,000+ families who trust Meatly for their weekly meat needs.
          </p>
          <div className="flex flex-col gap-3 mt-10">
            {['✓ No lock-in period', '✓ Skip or pause anytime', '✓ 100% natural, no hormones', '✓ Cold chain delivery'].map((t) => (
              <p key={t} className="text-sm text-brand-cream/70 flex items-center gap-2">{t}</p>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Auth Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-red rounded-lg flex items-center justify-center">
                <span className="font-serif font-bold text-white text-sm">M</span>
              </div>
              <span className="font-serif font-bold text-xl text-brand-cream">Meatly</span>
            </Link>
          </div>

          <AnimatePresence mode="wait">
            {step === 'phone' ? (
              <motion.div
                key="phone"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-red/10 mb-6">
                  <Phone size={24} className="text-brand-red" />
                </div>
                <h1 className="font-serif text-2xl font-bold text-brand-cream mb-1">
                  Sign In / Register
                </h1>
                <p className="text-brand-muted text-sm mb-6">
                  Enter your mobile number. We'll send you an OTP.
                </p>

                <form onSubmit={handleSendOTP} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-brand-cream/80 mb-1.5">
                      Mobile Number
                    </label>
                    <div className="relative flex items-center">
                      <div className="absolute left-4 flex items-center gap-2 text-sm font-medium text-brand-cream">
                        <span>🇮🇳</span>
                        <span>+91</span>
                        <div className="w-px h-4 bg-brand-border" />
                      </div>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        placeholder="98765 43210"
                        className="input-field pl-24 text-lg tracking-wider"
                        required
                        autoFocus
                        maxLength={10}
                      />
                    </div>
                  </div>

                  <Button type="submit" loading={loading} size="lg" className="w-full">
                    Send OTP
                  </Button>
                </form>

                <p className="text-xs text-brand-muted mt-6 text-center">
                  By continuing, you agree to our{' '}
                  <Link to="#" className="text-brand-red hover:underline">Terms of Service</Link>
                  {' '}and{' '}
                  <Link to="#" className="text-brand-red hover:underline">Privacy Policy</Link>
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="otp"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <button
                  onClick={() => { setStep('phone'); setOtp(['', '', '', '', '', '']) }}
                  className="flex items-center gap-1.5 text-sm text-brand-muted hover:text-brand-cream mb-6 transition-colors"
                >
                  <ArrowLeft size={14} /> Back
                </button>

                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-red/10 mb-6">
                  <Shield size={24} className="text-brand-red" />
                </div>
                <h1 className="font-serif text-2xl font-bold text-brand-cream mb-1">
                  Enter OTP
                </h1>
                <p className="text-brand-muted text-sm mb-6">
                  We sent a 6-digit code to{' '}
                  <span className="text-brand-cream font-medium">+91 {phone}</span>
                </p>

                <form onSubmit={handleVerifyOTP} className="space-y-6">
                  <div className="flex gap-2 justify-between" onPaste={handleOTPPaste}>
                    {otp.map((digit, i) => (
                      <input
                        key={i}
                        id={`otp-${i}`}
                        type="text"
                        inputMode="numeric"
                        value={digit}
                        onChange={(e) => handleOTPChange(e.target.value, i)}
                        onKeyDown={(e) => handleOTPKeyDown(e, i)}
                        maxLength={1}
                        className="w-12 h-14 text-center text-xl font-bold bg-brand-surface border border-brand-border rounded-xl text-brand-cream focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-all"
                      />
                    ))}
                  </div>

                  <Button type="submit" loading={loading} size="lg" className="w-full">
                    Verify & Sign In
                  </Button>
                </form>

                <div className="mt-4 text-center">
                  <button
                    onClick={async () => {
                      setLoading(true)
                      try {
                        await sendOTP(formattedPhone)
                        toast.success('OTP resent!')
                        setOtp(['', '', '', '', '', ''])
                      } catch {
                        toast.error('Failed to resend OTP')
                      } finally {
                        setLoading(false)
                      }
                    }}
                    className="text-sm text-brand-muted hover:text-brand-red transition-colors"
                  >
                    Didn't receive OTP? <span className="font-medium">Resend</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}
