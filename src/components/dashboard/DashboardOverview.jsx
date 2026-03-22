import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Package, Calendar, Star, Share2, ArrowRight, ChevronRight } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { supabase } from '@/lib/supabase'
import { formatCurrency, formatDate, getSizeLabel, getFrequencyLabel } from '@/lib/utils'
import { StatusBadge } from '@/components/ui/Badge'
import Spinner from '@/components/ui/Spinner'

export default function DashboardOverview({ onTabChange }) {
  const { user, profile } = useAuth()
  const [subscription, setSubscription] = useState(null)
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (user) loadData()
  }, [user])

  async function loadData() {
    setLoading(true)
    try {
      const [subRes, ordersRes] = await Promise.all([
        supabase.from('subscriptions').select('*').eq('user_id', user.id).eq('status', 'active').maybeSingle(),
        supabase.from('orders').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(3),
      ])
      setSubscription(subRes.data)
      setRecentOrders(ordersRes.data || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  function copyReferral() {
    navigator.clipboard.writeText(profile?.referral_code || '')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Spinner />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h2 className="font-serif text-2xl font-bold text-brand-cream">
          Welcome back{profile?.full_name ? `, ${profile.full_name.split(' ')[0]}` : ''}! 👋
        </h2>
        <p className="text-brand-muted text-sm mt-1">Here's an overview of your Meatly account.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Loyalty Points', value: profile?.loyalty_points || 0, icon: Star, color: 'text-brand-gold', bg: 'bg-brand-gold/10' },
          { label: 'Subscription', value: subscription ? subscription.size.charAt(0).toUpperCase() + subscription.size.slice(1) : 'None', icon: Package, color: 'text-brand-red', bg: 'bg-brand-red/10' },
          { label: 'Next Delivery', value: subscription?.next_delivery_date ? formatDate(subscription.next_delivery_date) : '—', icon: Calendar, color: 'text-blue-400', bg: 'bg-blue-400/10' },
          { label: 'Total Orders', value: recentOrders.length, icon: Package, color: 'text-green-400', bg: 'bg-green-400/10' },
        ].map(({ label, value, icon: Icon, color, bg }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="card-surface p-4"
          >
            <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center mb-3`}>
              <Icon size={18} className={color} />
            </div>
            <p className="text-xl font-bold text-brand-cream">{value}</p>
            <p className="text-xs text-brand-muted mt-0.5">{label}</p>
          </motion.div>
        ))}
      </div>

      {/* Active Subscription */}
      {subscription ? (
        <div className="card-surface p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-brand-cream">Active Subscription</h3>
            <StatusBadge status="active" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
            <div><p className="text-brand-muted text-xs">Plan</p><p className="text-brand-cream font-medium mt-0.5">{getSizeLabel(subscription.size)}</p></div>
            <div><p className="text-brand-muted text-xs">Frequency</p><p className="text-brand-cream font-medium mt-0.5">{getFrequencyLabel(subscription.frequency)}</p></div>
            <div><p className="text-brand-muted text-xs">Next Delivery</p><p className="text-brand-cream font-medium mt-0.5">{formatDate(subscription.next_delivery_date)}</p></div>
            <div><p className="text-brand-muted text-xs">Price</p><p className="text-brand-cream font-medium mt-0.5">{formatCurrency(subscription.price)}/delivery</p></div>
          </div>
          <button
            onClick={() => onTabChange('subscription')}
            className="text-sm text-brand-red hover:text-brand-red-light flex items-center gap-1 font-medium"
          >
            Manage Subscription <ChevronRight size={14} />
          </button>
        </div>
      ) : (
        <div className="card-surface p-6 text-center border-dashed border-2 border-brand-border">
          <Package size={32} className="text-brand-muted mx-auto mb-3" />
          <h3 className="font-semibold text-brand-cream mb-1">No Active Subscription</h3>
          <p className="text-sm text-brand-muted mb-4">Start your first subscription and get premium meat delivered regularly.</p>
          <Link to="/subscribe" className="btn-primary text-sm px-6 py-2.5 inline-flex items-center gap-2">
            Start Subscribing <ArrowRight size={14} />
          </Link>
        </div>
      )}

      {/* Recent Orders */}
      {recentOrders.length > 0 && (
        <div className="card-surface p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-brand-cream">Recent Orders</h3>
            <button onClick={() => onTabChange('orders')} className="text-xs text-brand-red hover:text-brand-red-light font-medium">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between py-2 border-b border-brand-border last:border-0">
                <div>
                  <p className="text-sm font-medium text-brand-cream">{order.order_number}</p>
                  <p className="text-xs text-brand-muted">{formatDate(order.created_at)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={order.status} />
                  <p className="text-sm font-semibold text-brand-cream">{formatCurrency(order.total)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Referral Card */}
      <div className="card-surface p-5 bg-gradient-to-br from-brand-red/10 to-transparent border-brand-red/20">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-brand-red/20 flex items-center justify-center shrink-0">
            <Share2 size={18} className="text-brand-red" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-brand-cream mb-1">Refer & Earn</h3>
            <p className="text-sm text-brand-muted mb-3">
              Share your code and earn <span className="text-brand-gold font-semibold">200 loyalty points</span> for every friend who subscribes.
            </p>
            <div className="flex items-center gap-2">
              <code className="flex-1 px-3 py-2 bg-brand-charcoal rounded-xl text-sm font-mono text-brand-cream border border-brand-border">
                {profile?.referral_code || 'LOADING'}
              </code>
              <button
                onClick={copyReferral}
                className="px-4 py-2 bg-brand-red hover:bg-brand-red-light text-white text-sm font-medium rounded-xl transition-colors"
              >
                {copied ? '✓ Copied!' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
