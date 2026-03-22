import { useEffect, useState } from 'react'
import { Package, ChevronDown, ChevronUp } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { supabase } from '@/lib/supabase'
import { formatCurrency, formatDate } from '@/lib/utils'
import { StatusBadge } from '@/components/ui/Badge'
import Spinner from '@/components/ui/Spinner'

export default function OrderHistory() {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    if (user) loadOrders()
  }, [user])

  async function loadOrders() {
    setLoading(true)
    const { data } = await supabase
      .from('orders')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
    setOrders(data || [])
    setLoading(false)
  }

  if (loading) return <div className="flex justify-center py-12"><Spinner /></div>

  if (orders.length === 0) {
    return (
      <div className="text-center py-16">
        <Package size={40} className="text-brand-muted mx-auto mb-4" />
        <h3 className="font-semibold text-brand-cream text-lg mb-2">No Orders Yet</h3>
        <p className="text-brand-muted text-sm">Your order history will appear here once you subscribe.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h2 className="font-serif text-xl font-bold text-brand-cream">Order History</h2>

      {orders.map((order) => (
        <div key={order.id} className="card-surface overflow-hidden">
          <button
            onClick={() => setExpanded(expanded === order.id ? null : order.id)}
            className="w-full p-4 flex items-center justify-between hover:bg-white/2 transition-colors"
          >
            <div className="flex items-center gap-4 text-left">
              <div className="w-10 h-10 rounded-xl bg-brand-red/10 flex items-center justify-center shrink-0">
                <Package size={18} className="text-brand-red" />
              </div>
              <div>
                <p className="text-sm font-semibold text-brand-cream">{order.order_number}</p>
                <p className="text-xs text-brand-muted">{formatDate(order.created_at)}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <StatusBadge status={order.status} />
              <p className="text-sm font-bold text-brand-cream">{formatCurrency(order.total)}</p>
              {expanded === order.id ? <ChevronUp size={16} className="text-brand-muted" /> : <ChevronDown size={16} className="text-brand-muted" />}
            </div>
          </button>

          {expanded === order.id && (
            <div className="px-4 pb-4 border-t border-brand-border pt-4 space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-brand-muted text-xs mb-0.5">Delivery Date</p>
                  <p className="text-brand-cream">{order.scheduled_date ? formatDate(order.scheduled_date) : '—'}</p>
                </div>
                <div>
                  <p className="text-brand-muted text-xs mb-0.5">Delivery Slot</p>
                  <p className="text-brand-cream capitalize">{order.delivery_slot || '—'}</p>
                </div>
                <div>
                  <p className="text-brand-muted text-xs mb-0.5">Payment</p>
                  <StatusBadge status={order.payment_status || 'pending'} />
                </div>
                {order.tracking_url && (
                  <div>
                    <p className="text-brand-muted text-xs mb-0.5">Tracking</p>
                    <a href={order.tracking_url} target="_blank" rel="noopener noreferrer" className="text-brand-red text-xs hover:underline">
                      Track Package →
                    </a>
                  </div>
                )}
              </div>

              {/* Address */}
              {order.delivery_address && Object.keys(order.delivery_address).length > 0 && (
                <div>
                  <p className="text-brand-muted text-xs mb-1">Delivery Address</p>
                  <p className="text-sm text-brand-cream">
                    {order.delivery_address.address_line1}
                    {order.delivery_address.city ? `, ${order.delivery_address.city}` : ''}
                    {order.delivery_address.pincode ? ` — ${order.delivery_address.pincode}` : ''}
                  </p>
                </div>
              )}

              {/* Price Breakdown */}
              <div className="bg-brand-charcoal rounded-xl p-3 space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-brand-muted">Subtotal</span>
                  <span className="text-brand-cream">{formatCurrency(order.subtotal || 0)}</span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-xs">
                    <span className="text-brand-muted">Discount</span>
                    <span className="text-green-400">-{formatCurrency(order.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs">
                  <span className="text-brand-muted">Delivery</span>
                  <span className="text-brand-cream">{order.delivery_fee === 0 ? 'FREE' : formatCurrency(order.delivery_fee || 0)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold pt-1.5 border-t border-brand-border">
                  <span className="text-brand-cream">Total</span>
                  <span className="text-brand-cream">{formatCurrency(order.total)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
