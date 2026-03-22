import { useEffect, useState } from 'react'
import { Star, Share2, Gift, Copy, Check, Users } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { supabase } from '@/lib/supabase'
import { formatDate } from '@/lib/utils'
import Spinner from '@/components/ui/Spinner'

export default function LoyaltyReferral() {
  const { profile } = useAuth()
  const [transactions, setTransactions] = useState([])
  const [referrals, setReferrals] = useState([])
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (profile) loadData()
  }, [profile])

  async function loadData() {
    setLoading(true)
    const [txRes, refRes] = await Promise.all([
      supabase.from('loyalty_transactions').select('*').eq('user_id', profile.id).order('created_at', { ascending: false }).limit(20),
      supabase.from('referrals').select('*, referred:referred_id(phone, full_name)').eq('referrer_id', profile.id).order('created_at', { ascending: false }),
    ])
    setTransactions(txRes.data || [])
    setReferrals(refRes.data || [])
    setLoading(false)
  }

  function copyCode() {
    navigator.clipboard.writeText(profile?.referral_code || '')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function shareCode() {
    if (navigator.share) {
      navigator.share({
        title: 'Meatly — Premium Meat Subscription',
        text: `Use my referral code ${profile?.referral_code} and get ₹100 off your first Meatly order! 🥩`,
        url: `https://meatly.in?ref=${profile?.referral_code}`,
      })
    } else {
      copyCode()
    }
  }

  if (loading) return <div className="flex justify-center py-12"><Spinner /></div>

  const points = profile?.loyalty_points || 0
  const earnedTotal = transactions.filter((t) => t.points > 0).reduce((s, t) => s + t.points, 0)
  const redeemedTotal = transactions.filter((t) => t.points < 0).reduce((s, t) => s + Math.abs(t.points), 0)

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-xl font-bold text-brand-cream">Loyalty & Referrals</h2>

      {/* Points Balance */}
      <div className="card-surface p-6 bg-gradient-to-br from-brand-gold/10 to-transparent border-brand-gold/20">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-gold/20 flex items-center justify-center">
            <Star size={24} className="text-brand-gold fill-brand-gold" />
          </div>
          <div>
            <p className="text-sm text-brand-muted">Your Loyalty Points</p>
            <p className="font-serif text-4xl font-bold text-brand-gold">{points.toLocaleString()}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-brand-charcoal rounded-xl p-3">
            <p className="text-xs text-brand-muted mb-0.5">Total Earned</p>
            <p className="font-semibold text-green-400">+{earnedTotal.toLocaleString()} pts</p>
          </div>
          <div className="bg-brand-charcoal rounded-xl p-3">
            <p className="text-xs text-brand-muted mb-0.5">Redeemed</p>
            <p className="font-semibold text-brand-muted">{redeemedTotal.toLocaleString()} pts</p>
          </div>
        </div>
        <p className="text-xs text-brand-muted mt-3">
          💡 100 points = ₹10 discount. Earn 1 point per ₹10 spent.
        </p>
      </div>

      {/* Referral */}
      <div className="card-surface p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-brand-red/20 flex items-center justify-center">
            <Users size={18} className="text-brand-red" />
          </div>
          <div>
            <h3 className="font-semibold text-brand-cream">Refer & Earn</h3>
            <p className="text-xs text-brand-muted">Earn 200 pts for every friend who subscribes</p>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <code className="flex-1 px-3 py-2.5 bg-brand-charcoal rounded-xl text-sm font-mono text-brand-cream border border-brand-border">
            {profile?.referral_code}
          </code>
          <button onClick={copyCode} className="px-4 py-2.5 bg-brand-surface border border-brand-border rounded-xl text-sm font-medium text-brand-cream hover:border-brand-red transition-colors flex items-center gap-1.5">
            {copied ? <><Check size={14} className="text-green-400" /> Copied!</> : <><Copy size={14} /> Copy</>}
          </button>
          <button onClick={shareCode} className="px-4 py-2.5 bg-brand-red hover:bg-brand-red-light rounded-xl text-sm font-medium text-white transition-colors flex items-center gap-1.5">
            <Share2 size={14} /> Share
          </button>
        </div>

        {referrals.length > 0 && (
          <div className="mt-4">
            <p className="text-xs text-brand-muted uppercase tracking-wider mb-2">Your Referrals</p>
            <div className="space-y-2">
              {referrals.map((ref) => (
                <div key={ref.id} className="flex items-center justify-between text-sm py-2 border-b border-brand-border last:border-0">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-brand-red/20 flex items-center justify-center text-xs font-bold text-brand-red">
                      {ref.referred?.full_name?.[0] || '?'}
                    </div>
                    <span className="text-brand-cream">{ref.referred?.full_name || ref.referred?.phone || 'Friend'}</span>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${ref.status === 'rewarded' ? 'bg-green-900/30 text-green-400' : 'bg-yellow-900/30 text-yellow-400'}`}>
                    {ref.status === 'rewarded' ? '+200 pts earned' : 'Pending'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Transaction History */}
      <div className="card-surface p-5">
        <h3 className="font-semibold text-brand-cream mb-4">Points History</h3>
        {transactions.length === 0 ? (
          <p className="text-sm text-brand-muted">No transactions yet.</p>
        ) : (
          <div className="space-y-2">
            {transactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between py-2 border-b border-brand-border/50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${tx.points > 0 ? 'bg-green-900/30' : 'bg-red-900/30'}`}>
                    <Gift size={14} className={tx.points > 0 ? 'text-green-400' : 'text-red-400'} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-brand-cream">{tx.description}</p>
                    <p className="text-xs text-brand-muted">{formatDate(tx.created_at)}</p>
                  </div>
                </div>
                <span className={`text-sm font-bold ${tx.points > 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {tx.points > 0 ? '+' : ''}{tx.points} pts
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
