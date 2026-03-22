import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Tag, ChevronRight, CreditCard } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useSubscriptionStore } from '@/store/subscriptionStore'
import { useAuth } from '@/context/AuthContext'
import { supabase } from '@/lib/supabase'
import { formatCurrency, getFrequencyLabel, getBoxPrice, FREQUENCY_WEEKS, DELIVERIES_PER_WEEK, generateOrderNumber } from '@/lib/utils'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import toast from 'react-hot-toast'
import { format } from 'date-fns'

const WEEKDAY_LABELS = {
  monday: 'Monday', tuesday: 'Tuesday', wednesday: 'Wednesday',
  thursday: 'Thursday', friday: 'Friday', saturday: 'Saturday', sunday: 'Sunday',
}

export default function ReviewStep() {
  const store = useSubscriptionStore()
  const { user, profile, refreshProfile } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [couponInput, setCouponInput] = useState('')
  const [couponApplied, setCouponApplied] = useState(false)

  const isCustom = store.selectedBoxType?.isCustom
  const price = store.getPrice()
  const discount = couponApplied ? Math.round(price * 0.1) : 0
  const total = price - discount
  const weeks = FREQUENCY_WEEKS[store.selectedFrequency] || 1
  const totalDeliveries = DELIVERIES_PER_WEEK * weeks

  const address = store.newAddress

  function handleApplyCoupon() {
    if (couponInput.toUpperCase() === 'MEATLY10' || couponInput.toUpperCase() === 'WELCOME') {
      setCouponApplied(true)
      toast.success('Coupon applied! 10% off')
    } else {
      toast.error('Invalid coupon code')
    }
  }

  function handleBack() {
    store.setStep(3) // Back to Delivery
  }

  async function handleConfirmOrder() {
    if (!user) {
      navigate('/login', { state: { from: '/subscribe' } })
      return
    }
    if (!address && !store.deliveryAddressId) {
      toast.error('Please add a delivery address')
      return
    }

    setLoading(true)
    try {
      // Save address if new
      let addressId = store.deliveryAddressId
      if (store.newAddress) {
        const { data: savedAddress, error: addrError } = await supabase
          .from('delivery_addresses')
          .insert({
            user_id: user.id,
            ...store.newAddress,
          })
          .select()
          .single()
        if (addrError) throw addrError
        addressId = savedAddress.id
      }

      // Create subscription
      const { data: subscription, error: subError } = await supabase
        .from('subscriptions')
        .insert({
          user_id: user.id,
          box_type_slug: store.selectedBoxType.slug,
          frequency: store.selectedFrequency,
          status: 'active',
          delivery_address_id: addressId,
          delivery_slot: store.deliverySlot,
          delivery_days: store.deliveryDays,
          next_delivery_date: store.scheduledDate,
          price: total,
        })
        .select()
        .single()
      if (subError) throw subError

      // Save box items (custom items or pre-filled items)
      if (store.customItems.length > 0) {
        const itemsToInsert = store.customItems.map((item) => ({
          subscription_id: subscription.id,
          product_variant_key: item.variantId,
          product_name: item.productName,
          variant_name: item.variantName,
          quantity: item.quantity,
          unit_price: item.price,
        }))
        await supabase.from('subscription_items').insert(itemsToInsert)
      }

      // Create first order
      const orderNumber = generateOrderNumber()
      await supabase.from('orders').insert({
        order_number: orderNumber,
        user_id: user.id,
        subscription_id: subscription.id,
        status: 'confirmed',
        delivery_address: store.newAddress || {},
        delivery_slot: store.deliverySlot,
        scheduled_date: store.scheduledDate,
        subtotal: price,
        discount: discount,
        delivery_fee: 0,
        total: total,
        payment_status: 'pending',
      })

      // Add loyalty points (1 point per ₹10)
      const pointsEarned = Math.floor(total / 10)
      await supabase.from('loyalty_transactions').insert({
        user_id: user.id,
        points: pointsEarned,
        type: 'order_earned',
        description: `Earned for order ${orderNumber}`,
      })

      // Update profile loyalty points
      await supabase
        .from('profiles')
        .update({ loyalty_points: (profile?.loyalty_points || 0) + pointsEarned })
        .eq('id', user.id)

      toast.success('Subscription created! Your first box is on its way.')
      store.reset()
      refreshProfile()
      navigate('/dashboard?tab=subscription')
    } catch (error) {
      console.error('Order error:', error)
      toast.error(error.message || 'Failed to create subscription. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-cream mb-2">
          Review Your Order
        </h2>
        <p className="text-brand-muted">
          Confirm your subscription details below
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-4">
          {/* Your Box — food items only */}
          <div className="card-surface p-5">
            <h3 className="text-sm font-semibold text-brand-cream/70 uppercase tracking-wider mb-3">
              Your Box
            </h3>
            {store.customItems.length > 0 ? (
              <div className="space-y-2">
                {store.customItems.map((item) => (
                  <div key={item.variantId} className="flex items-center justify-between">
                    <div>
                      <span className="text-sm text-brand-cream">{item.productName}</span>
                      <span className="text-xs text-brand-muted ml-1.5">({item.variantName}) x{item.quantity}</span>
                    </div>
                    <span className="text-sm text-brand-cream font-medium">{formatCurrency(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-brand-muted">No items added yet.</p>
            )}
          </div>

          {/* Delivery — address, days, slot, frequency */}
          <div className="card-surface p-5">
            <h3 className="text-sm font-semibold text-brand-cream/70 uppercase tracking-wider mb-3">
              Delivery
            </h3>
            <div className="space-y-2.5">
              {address && (
                <div>
                  <p className="text-xs text-brand-muted mb-0.5">Address</p>
                  <p className="text-sm text-brand-cream">
                    {address.full_name} &middot; {address.address_line1}, {address.city} — {address.pincode}
                  </p>
                </div>
              )}
              <DetailRow label="Frequency" value={getFrequencyLabel(store.selectedFrequency)} />
              <DetailRow label="Deliveries" value={`${totalDeliveries} per billing cycle`} />
              <DetailRow
                label="Days"
                value={store.deliveryDays.map((d) => WEEKDAY_LABELS[d]).join(' & ')}
              />
              <DetailRow label="Time Slot" value={store.deliverySlot === 'morning' ? '7:00 AM – 10:00 AM' : '5:00 PM – 8:00 PM'} />
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* Coupon */}
          <div className="card-surface p-5">
            <h3 className="text-sm font-semibold text-brand-cream/70 uppercase tracking-wider mb-3">
              Coupon Code
            </h3>
            <div className="flex gap-2">
              <Input
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                placeholder="Enter coupon code"
                disabled={couponApplied}
                className="text-sm"
              />
              {!couponApplied ? (
                <Button onClick={handleApplyCoupon} variant="secondary" size="sm" className="whitespace-nowrap">
                  <Tag size={14} /> Apply
                </Button>
              ) : (
                <div className="flex items-center gap-1 text-green-400 text-sm whitespace-nowrap">
                  <Check size={14} /> Applied
                </div>
              )}
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="card-surface p-5">
            <h3 className="text-sm font-semibold text-brand-cream/70 uppercase tracking-wider mb-4">
              Price Breakdown
            </h3>
            <div className="space-y-3">
              <PriceRow label="Subtotal" value={formatCurrency(price)} />
              <PriceRow label="Delivery" value="Free" className="text-green-400" />
              {couponApplied && (
                <PriceRow label="Coupon Discount" value={`-${formatCurrency(discount)}`} className="text-green-400" />
              )}
              <div className="border-t border-brand-border pt-3 flex justify-between items-center">
                <span className="font-bold text-brand-cream">Total per cycle</span>
                <span className="font-serif text-2xl font-bold text-brand-cream">{formatCurrency(total)}</span>
              </div>
            </div>

            <p className="text-xs text-brand-muted mt-3 flex items-center gap-1.5">
              <Check size={12} className="text-green-400" />
              Pause or cancel anytime — no charges
            </p>
          </div>

          <Button
            onClick={handleConfirmOrder}
            loading={loading}
            size="xl"
            className="w-full flex items-center justify-center gap-2"
          >
            <CreditCard size={18} />
            {user ? 'Confirm & Subscribe' : 'Sign In to Continue'}
            <ChevronRight size={16} />
          </Button>

          <p className="text-center text-xs text-brand-muted">
            By subscribing, you agree to our Terms of Service. First payment on delivery.
          </p>
        </div>
      </div>

      <div className="flex justify-start">
        <Button variant="secondary" onClick={handleBack}>Back</Button>
      </div>
    </div>
  )
}

function DetailRow({ label, value }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-brand-muted">{label}</span>
      <span className="text-brand-cream font-medium">{value}</span>
    </div>
  )
}

function PriceRow({ label, value, className }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-brand-muted">{label}</span>
      <span className={`font-medium ${className || 'text-brand-cream'}`}>{value}</span>
    </div>
  )
}
