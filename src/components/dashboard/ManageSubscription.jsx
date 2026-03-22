import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Pause, Play, X, RotateCcw, SkipForward, Calendar, Package } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { supabase } from '@/lib/supabase'
import { formatCurrency, formatDate, getSizeLabel, getFrequencyLabel } from '@/lib/utils'
import { StatusBadge } from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import Spinner from '@/components/ui/Spinner'
import toast from 'react-hot-toast'

export default function ManageSubscription() {
  const { user } = useAuth()
  const [subscriptions, setSubscriptions] = useState([])
  const [loading, setLoading] = useState(true)
  const [actionModal, setActionModal] = useState(null) // { type: 'pause'|'cancel'|'skip', sub }
  const [actionReason, setActionReason] = useState('')
  const [actionLoading, setActionLoading] = useState(false)

  useEffect(() => {
    if (user) loadSubscriptions()
  }, [user])

  async function loadSubscriptions() {
    setLoading(true)
    const { data, error } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
    if (!error) setSubscriptions(data || [])
    setLoading(false)
  }

  async function performAction(type, sub, reason) {
    setActionLoading(true)
    try {
      const updates = {}
      if (type === 'pause') {
        updates.status = 'paused'
        updates.paused_at = new Date().toISOString()
        updates.pause_reason = reason
      } else if (type === 'resume') {
        updates.status = 'active'
        updates.paused_at = null
        updates.pause_reason = null
      } else if (type === 'cancel') {
        updates.status = 'cancelled'
        updates.cancelled_at = new Date().toISOString()
        updates.cancel_reason = reason
      } else if (type === 'skip') {
        // Move next delivery date by one cycle
        updates.skip_next = true
      }

      const { error } = await supabase.from('subscriptions').update(updates).eq('id', sub.id)
      if (error) throw error

      toast.success(
        type === 'pause' ? 'Subscription paused' :
        type === 'resume' ? 'Subscription resumed!' :
        type === 'cancel' ? 'Subscription cancelled' :
        'Next delivery skipped'
      )
      setActionModal(null)
      setActionReason('')
      loadSubscriptions()
    } catch (err) {
      toast.error(err.message || 'Action failed')
    } finally {
      setActionLoading(false)
    }
  }

  if (loading) return <div className="flex justify-center py-12"><Spinner /></div>

  if (subscriptions.length === 0) {
    return (
      <div className="text-center py-16">
        <Package size={40} className="text-brand-muted mx-auto mb-4" />
        <h3 className="font-semibold text-brand-cream text-lg mb-2">No Subscriptions Yet</h3>
        <p className="text-brand-muted text-sm mb-6">Start your first subscription to get premium meat delivered.</p>
        <Link to="/subscribe" className="btn-primary px-6 py-3 inline-flex items-center gap-2">
          Start Subscribing
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-xl font-bold text-brand-cream">My Subscriptions</h2>
        <Link to="/subscribe" className="btn-secondary text-sm px-4 py-2">+ New Box</Link>
      </div>

      {subscriptions.map((sub) => (
        <motion.div
          key={sub.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-surface p-5"
        >
          <div className="flex items-start justify-between flex-wrap gap-3 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-brand-cream">
                  {getSizeLabel(sub.size)}
                </h3>
                <StatusBadge status={sub.status} />
                {sub.skip_next && <span className="text-xs px-2 py-0.5 bg-yellow-900/30 text-yellow-400 rounded-full">Skip scheduled</span>}
              </div>
              <p className="text-sm text-brand-muted">
                {getFrequencyLabel(sub.frequency)} · {formatCurrency(sub.price)}/delivery
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-brand-muted">Next Delivery</p>
              <p className="text-sm font-semibold text-brand-cream mt-0.5">
                {sub.next_delivery_date ? formatDate(sub.next_delivery_date) : '—'}
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-1">
            {['confirmed', 'processing', 'dispatched', 'out_for_delivery', 'delivered'].map((s, i) => {
              const isActive = false // Would check against latest order status
              return (
                <div key={s} className="flex items-center gap-2 shrink-0">
                  <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-brand-red' : 'bg-brand-border'}`} />
                  <span className={`text-xs capitalize ${isActive ? 'text-brand-cream' : 'text-brand-muted'}`}>
                    {s.replace(/_/g, ' ')}
                  </span>
                  {i < 4 && <div className="w-6 h-px bg-brand-border" />}
                </div>
              )
            })}
          </div>

          {/* Actions */}
          {sub.status !== 'cancelled' && (
            <div className="flex flex-wrap gap-2 pt-3 border-t border-brand-border">
              {sub.status === 'active' ? (
                <>
                  <button
                    onClick={() => setActionModal({ type: 'skip', sub })}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-brand-muted border border-brand-border rounded-lg hover:border-brand-red/50 hover:text-brand-red transition-colors"
                  >
                    <SkipForward size={13} /> Skip Next
                  </button>
                  <button
                    onClick={() => setActionModal({ type: 'pause', sub })}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-brand-muted border border-brand-border rounded-lg hover:border-yellow-500/50 hover:text-yellow-400 transition-colors"
                  >
                    <Pause size={13} /> Pause
                  </button>
                </>
              ) : sub.status === 'paused' ? (
                <button
                  onClick={() => performAction('resume', sub)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-green-400 border border-green-800/50 rounded-lg hover:bg-green-900/20 transition-colors"
                >
                  <Play size={13} /> Resume Subscription
                </button>
              ) : null}
              <button
                onClick={() => setActionModal({ type: 'cancel', sub })}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-400 border border-red-900/50 rounded-lg hover:bg-red-900/20 transition-colors"
              >
                <X size={13} /> Cancel
              </button>
            </div>
          )}
        </motion.div>
      ))}

      {/* Action Modal */}
      <Modal
        open={!!actionModal}
        onClose={() => { setActionModal(null); setActionReason('') }}
        title={
          actionModal?.type === 'pause' ? 'Pause Subscription' :
          actionModal?.type === 'skip' ? 'Skip Next Delivery' :
          'Cancel Subscription'
        }
        size="sm"
      >
        {actionModal && (
          <div className="space-y-4">
            <p className="text-sm text-brand-muted">
              {actionModal.type === 'pause' && 'Your subscription will be paused. You can resume it anytime from your dashboard.'}
              {actionModal.type === 'skip' && 'We\'ll skip your next scheduled delivery. Your following delivery will proceed as normal.'}
              {actionModal.type === 'cancel' && 'Are you sure you want to cancel? This action cannot be undone.'}
            </p>
            {(actionModal.type === 'pause' || actionModal.type === 'cancel') && (
              <div>
                <label className="block text-sm font-medium text-brand-cream/80 mb-1.5">
                  Reason (optional)
                </label>
                <textarea
                  value={actionReason}
                  onChange={(e) => setActionReason(e.target.value)}
                  className="input-field text-sm resize-none"
                  rows={3}
                  placeholder="Tell us why..."
                />
              </div>
            )}
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setActionModal(null)} className="flex-1">
                Keep Subscription
              </Button>
              <Button
                variant={actionModal.type === 'cancel' ? 'danger' : 'primary'}
                loading={actionLoading}
                onClick={() => performAction(actionModal.type, actionModal.sub, actionReason)}
                className="flex-1"
              >
                {actionModal.type === 'pause' ? 'Pause' : actionModal.type === 'skip' ? 'Skip Delivery' : 'Cancel'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
