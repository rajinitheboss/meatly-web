import { useState } from 'react'
import { AlertTriangle, Plus, Minus, RefreshCw } from 'lucide-react'
import { PRODUCTS_DATA, formatCurrency } from '@/lib/utils'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import toast from 'react-hot-toast'

// Simulated inventory state
const INITIAL_INVENTORY = PRODUCTS_DATA.flatMap((p) =>
  p.variants.map((v, i) => ({
    id: `${p.id}-${i}`,
    productName: p.name,
    proteinType: p.proteinType,
    variantName: v.name,
    sku: `MTL-${p.id.toUpperCase()}-${v.name.replace(/\s+/g, '')}`,
    price: v.price,
    stock: Math.floor(Math.random() * 50 + 5),
    reorderLevel: 10,
  }))
)

export default function InventoryManager() {
  const [inventory, setInventory] = useState(INITIAL_INVENTORY)
  const [filter, setFilter] = useState('all')
  const [adjustModal, setAdjustModal] = useState(null)
  const [adjustQty, setAdjustQty] = useState('')
  const [adjustType, setAdjustType] = useState('restock')
  const [adjustNote, setAdjustNote] = useState('')

  const filtered = inventory.filter((item) => {
    if (filter === 'low') return item.stock <= item.reorderLevel
    if (filter !== 'all') return item.proteinType === filter
    return true
  })

  const lowStockCount = inventory.filter((i) => i.stock <= i.reorderLevel).length

  function handleAdjust() {
    const qty = parseInt(adjustQty)
    if (!qty || isNaN(qty)) return toast.error('Enter valid quantity')
    const change = adjustType === 'restock' ? qty : -qty
    setInventory((prev) =>
      prev.map((item) =>
        item.id === adjustModal.id ? { ...item, stock: Math.max(0, item.stock + change) } : item
      )
    )
    toast.success(`Stock ${adjustType === 'restock' ? 'added' : 'removed'}: ${qty} units`)
    setAdjustModal(null)
    setAdjustQty('')
    setAdjustNote('')
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h2 className="font-serif text-xl font-bold text-brand-cream">Inventory</h2>
          {lowStockCount > 0 && (
            <p className="text-xs text-yellow-400 flex items-center gap-1 mt-0.5">
              <AlertTriangle size={12} /> {lowStockCount} items below reorder level
            </p>
          )}
        </div>
        <div className="flex gap-1 p-1 bg-brand-surface border border-brand-border rounded-xl">
          {[
            { id: 'all', label: 'All' },
            { id: 'low', label: '⚠️ Low Stock' },
            { id: 'chicken', label: 'Chicken' },
            { id: 'mutton', label: 'Mutton' },
            { id: 'seafood', label: 'Seafood' },
          ].map((f) => (
            <button key={f.id} onClick={() => setFilter(f.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === f.id ? 'bg-brand-red text-white' : 'text-brand-muted hover:text-brand-cream'}`}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-brand-border">
              {['Product', 'SKU', 'Variant', 'Price', 'Stock', 'Status', 'Actions'].map((h) => (
                <th key={h} className="text-left text-xs text-brand-muted font-medium py-3 pr-4 whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border/50">
            {filtered.map((item) => {
              const isLow = item.stock <= item.reorderLevel
              const isOut = item.stock === 0
              return (
                <tr key={item.id} className={`hover:bg-white/2 transition-colors ${isOut ? 'opacity-60' : ''}`}>
                  <td className="py-3 pr-4">
                    <p className="text-sm font-medium text-brand-cream">{item.productName}</p>
                    <p className="text-xs text-brand-muted capitalize">{item.proteinType}</p>
                  </td>
                  <td className="py-3 pr-4 text-xs font-mono text-brand-muted">{item.sku}</td>
                  <td className="py-3 pr-4 text-sm text-brand-cream">{item.variantName}</td>
                  <td className="py-3 pr-4 text-sm text-brand-cream">{formatCurrency(item.price)}</td>
                  <td className="py-3 pr-4">
                    <span className={`text-sm font-bold ${isOut ? 'text-red-400' : isLow ? 'text-yellow-400' : 'text-green-400'}`}>
                      {item.stock} units
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${
                      isOut ? 'bg-red-900/30 text-red-400 border-red-800/50' :
                      isLow ? 'bg-yellow-900/30 text-yellow-400 border-yellow-800/50' :
                      'bg-green-900/30 text-green-400 border-green-800/50'
                    }`}>
                      {isOut ? 'Out of Stock' : isLow ? 'Low Stock' : 'In Stock'}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <button onClick={() => { setAdjustModal(item); setAdjustType('restock') }}
                      className="text-xs text-brand-red hover:text-brand-red-light font-medium">
                      Adjust
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <Modal open={!!adjustModal} onClose={() => setAdjustModal(null)} title="Adjust Stock" size="sm">
        {adjustModal && (
          <div className="space-y-4">
            <div className="p-3 bg-brand-charcoal rounded-xl">
              <p className="text-sm font-medium text-brand-cream">{adjustModal.productName} — {adjustModal.variantName}</p>
              <p className="text-xs text-brand-muted mt-0.5">Current stock: {adjustModal.stock} units</p>
            </div>
            <div className="flex gap-2">
              {['restock', 'remove'].map((t) => (
                <button key={t} onClick={() => setAdjustType(t)}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium border transition-colors capitalize ${adjustType === t ? 'border-brand-red bg-brand-red/10 text-brand-red' : 'border-brand-border text-brand-muted'}`}>
                  {t === 'restock' ? '+ Restock' : '- Remove'}
                </button>
              ))}
            </div>
            <Input label="Quantity" value={adjustQty} onChange={(e) => setAdjustQty(e.target.value)} placeholder="Enter quantity" type="number" min="1" />
            <Input label="Note (optional)" value={adjustNote} onChange={(e) => setAdjustNote(e.target.value)} placeholder="Reason for adjustment" />
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setAdjustModal(null)} className="flex-1">Cancel</Button>
              <Button onClick={handleAdjust} className="flex-1">Adjust Stock</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
