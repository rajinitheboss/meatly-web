import { useEffect, useState } from 'react'
import { Users, Package, ShoppingBag, TrendingUp, ArrowUpRight } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { formatCurrency, formatDate } from '@/lib/utils'
import { StatusBadge } from '@/components/ui/Badge'
import Spinner from '@/components/ui/Spinner'

export default function AdminOverview() {
  const [stats, setStats] = useState(null)
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { loadStats() }, [])

  async function loadStats() {
    setLoading(true)
    try {
      const [users, subs, orders, activeOrders] = await Promise.all([
        supabase.from('profiles').select('id', { count: 'exact', head: true }),
        supabase.from('subscriptions').select('id', { count: 'exact', head: true }).eq('status', 'active'),
        supabase.from('orders').select('total').not('status', 'eq', 'cancelled'),
        supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(8),
      ])
      const totalRevenue = orders.data?.reduce((s, o) => s + (o.total || 0), 0) || 0
      setStats({
        users: users.count || 0,
        activeSubs: subs.count || 0,
        totalOrders: orders.data?.length || 0,
        totalRevenue,
      })
      setRecentOrders(activeOrders.data || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="flex justify-center py-12"><Spinner /></div>

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-brand-cream">Admin Overview</h2>
        <p className="text-brand-muted text-sm">Dashboard analytics and recent activity</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Users', value: stats.users, icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10', trend: '+12%' },
          { label: 'Active Subscriptions', value: stats.activeSubs, icon: Package, color: 'text-green-400', bg: 'bg-green-400/10', trend: '+8%' },
          { label: 'Total Orders', value: stats.totalOrders, icon: ShoppingBag, color: 'text-brand-red', bg: 'bg-brand-red/10', trend: '+24%' },
          { label: 'Total Revenue', value: formatCurrency(stats.totalRevenue), icon: TrendingUp, color: 'text-brand-gold', bg: 'bg-brand-gold/10', trend: '+18%' },
        ].map(({ label, value, icon: Icon, color, bg, trend }) => (
          <div key={label} className="card-surface p-4">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center`}>
                <Icon size={18} className={color} />
              </div>
              <span className="flex items-center gap-0.5 text-xs text-green-400 font-medium">
                <ArrowUpRight size={12} />{trend}
              </span>
            </div>
            <p className="text-xl font-bold text-brand-cream">{value}</p>
            <p className="text-xs text-brand-muted mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="card-surface p-5">
        <h3 className="font-semibold text-brand-cream mb-4">Recent Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-border">
                {['Order #', 'Date', 'Status', 'Amount', 'Payment'].map((h) => (
                  <th key={h} className="text-left text-xs text-brand-muted font-medium pb-3 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border/50">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-white/2 transition-colors">
                  <td className="py-3 pr-4 text-sm font-medium text-brand-cream">{order.order_number}</td>
                  <td className="py-3 pr-4 text-xs text-brand-muted">{formatDate(order.created_at)}</td>
                  <td className="py-3 pr-4"><StatusBadge status={order.status} /></td>
                  <td className="py-3 pr-4 text-sm font-semibold text-brand-cream">{formatCurrency(order.total)}</td>
                  <td className="py-3 pr-4"><StatusBadge status={order.payment_status || 'pending'} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
