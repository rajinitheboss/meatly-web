import { cn } from '@/lib/utils'

const BADGE_CONFIG = {
  'no-hormones': { label: 'No Hormones', color: 'bg-green-900/40 text-green-400 border-green-800/50' },
  'farm-to-fork': { label: 'Farm to Fork', color: 'bg-amber-900/40 text-amber-400 border-amber-800/50' },
  'hygienically-packed': { label: 'Hygienically Packed', color: 'bg-blue-900/40 text-blue-400 border-blue-800/50' },
  'cold-chain': { label: 'Cold Chain Assured', color: 'bg-cyan-900/40 text-cyan-400 border-cyan-800/50' },
  'fresh': { label: 'Fresh', color: 'bg-emerald-900/40 text-emerald-400 border-emerald-800/50' },
}

export default function Badge({ type, label, className }) {
  const config = BADGE_CONFIG[type] || { label: label || type, color: 'bg-brand-surface text-brand-muted border-brand-border' }
  return (
    <span className={cn(
      'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border',
      config.color,
      className
    )}>
      {config.label}
    </span>
  )
}

export function StatusBadge({ status, className }) {
  const config = {
    pending: { label: 'Pending', color: 'bg-yellow-900/40 text-yellow-400 border-yellow-800/50' },
    confirmed: { label: 'Confirmed', color: 'bg-blue-900/40 text-blue-400 border-blue-800/50' },
    processing: { label: 'Processing', color: 'bg-blue-900/40 text-blue-400 border-blue-800/50' },
    dispatched: { label: 'Dispatched', color: 'bg-purple-900/40 text-purple-400 border-purple-800/50' },
    out_for_delivery: { label: 'Out for Delivery', color: 'bg-orange-900/40 text-orange-400 border-orange-800/50' },
    delivered: { label: 'Delivered', color: 'bg-green-900/40 text-green-400 border-green-800/50' },
    cancelled: { label: 'Cancelled', color: 'bg-red-900/40 text-red-400 border-red-800/50' },
    active: { label: 'Active', color: 'bg-green-900/40 text-green-400 border-green-800/50' },
    paused: { label: 'Paused', color: 'bg-yellow-900/40 text-yellow-400 border-yellow-800/50' },
    paid: { label: 'Paid', color: 'bg-green-900/40 text-green-400 border-green-800/50' },
    failed: { label: 'Failed', color: 'bg-red-900/40 text-red-400 border-red-800/50' },
  }

  const c = config[status] || { label: status, color: 'bg-brand-surface text-brand-muted border-brand-border' }

  return (
    <span className={cn(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
      c.color, className
    )}>
      {c.label}
    </span>
  )
}
