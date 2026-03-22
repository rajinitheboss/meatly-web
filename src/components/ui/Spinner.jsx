import { cn } from '@/lib/utils'

export default function Spinner({ size = 'md', className }) {
  const sizes = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-2',
    lg: 'h-12 w-12 border-2',
    xl: 'h-16 w-16 border-4',
  }

  return (
    <div className={cn(
      'rounded-full border-brand-border border-t-brand-red animate-spin',
      sizes[size],
      className
    )} />
  )
}

export function PageLoader() {
  return (
    <div className="min-h-screen bg-brand-charcoal flex items-center justify-center">
      <div className="text-center space-y-4">
        <Spinner size="xl" />
        <p className="text-brand-muted text-sm">Loading...</p>
      </div>
    </div>
  )
}
