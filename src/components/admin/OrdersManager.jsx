import { useEffect, useState } from 'react'
import { Search, Filter, RefreshCw } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { formatCurrency, formatDate } from '@/lib/utils'
import { StatusBadge } from '@/components/ui/Badge'
import Spinner from '@/components/ui/Spinner'
import Modal from '@/components/ui/Modal'
import toast from 'react-hot-toast'

const ORDER_STATUSES = ['pending', 'confirmed', 'processing', 'dispatched', 'out_for_delivery', 'delivered', 'cancelled']

export default function OrdersManager() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [updatingStatus, setUpdatingStatus] = useState(false)

  useEffect(() => { loadOrders() }, [statusFilter])

  async function loadOrders() {
    setLoading(true)
    let query = supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(100)
    if (statusFilter !== 'all') query = query.eq('status', statusFilter)
    const { data } = await query
    setOrders(data || [])
    setLoading(false)
  }

  async function updateStatus(orderId, newStatus) {
    setUpdatingStatus(true)
    const { error } = await supabase.from('orders').update({ status: newStatus, updated_at: new Date().toISOString() }).eq('id', orderId)
    if (error) {
      toast.error('Failed to update status')
    } else {
      toast.success(`Order status updated to ${newStatus}`)
      setSelectedOrder((prev) => prev ? { ...prev, status: newStatus } : null)
      loadOrders()
    }
    setUpdatingStatus(false)
  }

  const filtered = orders.filter((o) =>
    !search || o.order_number?.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <div className="flex justify-center py-12"><Spinner /></div>

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h2 className="font-serif text-xl font-bold text-brand-cream">Orders</h2>
        <button onClick={loadOrders} className="flex items-center gap-1.5 text-xs text-brand-muted hover:text-brand-cream">
          <RefreshCw size={13} /> Refresh
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by order number..." className="input-field pl-9 py-2.5 text-sm" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input-field text-sm py-2.5 w-auto">
          <option value="all">All Statuses</option>
          {ORDER_STATUSES.map((s) => <option key={s} value={s} className="capitalize">{s.replace(/_/g, ' ')}</option>)}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-brand-border">
              {['Order #', 'Date', 'Scheduled', 'Status', 'Total', 'Payment', 'Actions'].map((h) => (
                <th key={h} className="text-left text-xs text-brand-muted font-medium py-3 pr-4 whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border/50">
            {filtered.map((order) => (
              <tr key={order.id} className="hover:bg-white/2 transition-colors">
                <td className="py-3 pr-4 text-sm font-medium text-brand-cream">{order.order_number}</td>
                <td className="py-3 pr-4 text-xs text-brand-muted whitespace-nowrap">{formatDate(order.created_at)}</td>
                <td className="py-3 pr-4 text-xs text-brand-muted whitespace-nowrap">{order.scheduled_date ? formatDate(order.scheduled_date) : '—'}</td>
                <td className="py-3 pr-4"><StatusBadge status={order.status} /></td>
                <td className="py-3 pr-4 text-sm font-semibold text-brand-cream">{formatCurrency(order.total)}</td>
                <td className="py-3 pr-4"><StatusBadge status={order.payment_status || 'pending'} /></td>
                <td className="py-3 pr-4">
                  <button onClick={() => setSelectedOrder(order)} className="text-xs text-brand-red hover:text-brand-red-light font-medium">
                    Manage
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-10 text-brand-muted text-sm">No orders found</div>
        )}
      </div>

      {/* Order Detail Modal */}
      <Modal open={!!selectedOrder} onClose={() => setSelectedOrder(null)} title={`Order: ${selectedOrder?.order_number}`} size="md">
        {selectedOrder && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><p className="text-brand-muted text-xs">Status</p><StatusBadge status={selectedOrder.status} className="mt-1" /></div>
              <div><p className="text-brand-muted text-xs">Total</p><p className="font-bold text-brand-cream mt-1">{formatCurrency(selectedOrder.total)}</p></div>
              <div><p className="text-brand-muted text-xs">Delivery Date</p><p className="text-brand-cream mt-1">{formatDate(selectedOrder.scheduled_date)}</p></div>
              <div><p className="text-brand-muted text-xs">Slot</p><p className="text-brand-cream capitalize mt-1">{selectedOrder.delivery_slot || '—'}</p></div>
            </div>

            {selectedOrder.delivery_address && (
              <div>
                <p className="text-xs text-brand-muted mb-1">Delivery Address</p>
                <p className="text-sm text-brand-cream">
                  {selectedOrder.delivery_address.address_line1}
                  {selectedOrder.delivery_address.city ? `, ${selectedOrder.delivery_address.city}` : ''}
                  {selectedOrder.delivery_address.pincode ? ` — ${selectedOrder.delivery_address.pincode}` : ''}
                </p>
              </div>
            )}

            <div>
              <p className="text-xs text-brand-muted mb-2">Update Status</p>
              <div className="flex flex-wrap gap-2">
                {ORDER_STATUSES.map((s) => (
                  <button
                    key={s}
                    onClick={() => updateStatus(selectedOrder.id, s)}
                    disabled={updatingStatus || selectedOrder.status === s}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border capitalize transition-colors disabled:opacity-50 ${
                      selectedOrder.status === s
                        ? 'border-brand-red bg-brand-red/20 text-brand-red'
                        : 'border-brand-border text-brand-muted hover:border-brand-red/50 hover:text-brand-cream'
                    }`}
                  >
                    {s.replace(/_/g, ' ')}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
