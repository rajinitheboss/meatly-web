import { useState } from 'react'
import { Edit2, Trash2, Plus, Search, Eye } from 'lucide-react'
import { PRODUCTS_DATA, formatCurrency } from '@/lib/utils'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import Input, { Textarea } from '@/components/ui/Input'
import toast from 'react-hot-toast'

export default function ProductsManager() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [products, setProducts] = useState(PRODUCTS_DATA)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({
    name: '', description: '', proteinType: 'chicken', cutType: '',
    isBoneless: false, cookTips: '', imageUrl: '', badges: [],
  })

  const filtered = products.filter((p) => {
    if (filter !== 'all' && p.proteinType !== filter) return false
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  function openEdit(product) {
    setEditing(product)
    setForm({
      name: product.name, description: product.description,
      proteinType: product.proteinType, cutType: product.cutType,
      isBoneless: product.isBoneless, cookTips: product.cookTips,
      imageUrl: product.imageUrl, badges: product.badges,
    })
    setModalOpen(true)
  }

  function openAdd() {
    setEditing(null)
    setForm({ name: '', description: '', proteinType: 'chicken', cutType: '', isBoneless: false, cookTips: '', imageUrl: '', badges: [] })
    setModalOpen(true)
  }

  function handleSave() {
    if (!form.name) return toast.error('Product name is required')
    if (editing) {
      setProducts((prev) => prev.map((p) => p.id === editing.id ? { ...p, ...form } : p))
      toast.success('Product updated!')
    } else {
      const newProduct = { ...form, id: `p${Date.now()}`, slug: form.name.toLowerCase().replace(/\s+/g, '-'), variants: [{ name: '500g', weightGrams: 500, price: 299 }] }
      setProducts((prev) => [...prev, newProduct])
      toast.success('Product added!')
    }
    setModalOpen(false)
  }

  function handleDelete(id) {
    if (confirm('Delete this product?')) {
      setProducts((prev) => prev.filter((p) => p.id !== id))
      toast.success('Product deleted')
    }
  }

  function toggleBadge(badge) {
    setForm((f) => ({
      ...f,
      badges: f.badges.includes(badge) ? f.badges.filter((b) => b !== badge) : [...f.badges, badge],
    }))
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h2 className="font-serif text-xl font-bold text-brand-cream">Products</h2>
        <Button onClick={openAdd} size="sm" className="flex items-center gap-2">
          <Plus size={15} /> Add Product
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." className="input-field pl-9 py-2.5 text-sm" />
        </div>
        <div className="flex gap-1 p-1 bg-brand-surface border border-brand-border rounded-xl">
          {['all', 'chicken', 'mutton', 'seafood'].map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize ${filter === f ? 'bg-brand-red text-white' : 'text-brand-muted hover:text-brand-cream'}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-brand-border">
              {['Product', 'Type', 'Price from', 'Badges', 'Actions'].map((h) => (
                <th key={h} className="text-left text-xs text-brand-muted font-medium py-3 pr-4">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border/50">
            {filtered.map((product) => (
              <tr key={product.id} className="hover:bg-white/2 transition-colors">
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-3">
                    <img src={product.imageUrl} alt={product.name} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-brand-cream">{product.name}</p>
                      <p className="text-xs text-brand-muted capitalize">{product.cutType} · {product.isBoneless ? 'Boneless' : 'Bone-in'}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 pr-4">
                  <span className="text-xs capitalize text-brand-cream px-2 py-1 bg-brand-border rounded">{product.proteinType}</span>
                </td>
                <td className="py-3 pr-4 text-sm text-brand-cream">{formatCurrency(product.variants[0].price)}</td>
                <td className="py-3 pr-4">
                  <div className="flex flex-wrap gap-1">
                    {product.badges.slice(0, 2).map((b) => <Badge key={b} type={b} />)}
                  </div>
                </td>
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => openEdit(product)} className="p-1.5 rounded-lg text-brand-muted hover:text-brand-red hover:bg-brand-red/10 transition-colors">
                      <Edit2 size={14} />
                    </button>
                    <button onClick={() => handleDelete(product.id)} className="p-1.5 rounded-lg text-brand-muted hover:text-red-400 hover:bg-red-900/20 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Product' : 'Add Product'} size="lg">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input label="Product Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g., Chicken Breast" />
            <div>
              <label className="block text-sm font-medium text-brand-cream/80 mb-1.5">Protein Type</label>
              <select className="input-field text-sm" value={form.proteinType} onChange={(e) => setForm({ ...form, proteinType: e.target.value })}>
                <option value="chicken">Chicken</option>
                <option value="mutton">Mutton</option>
                <option value="seafood">Seafood</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Cut Type" value={form.cutType} onChange={(e) => setForm({ ...form, cutType: e.target.value })} placeholder="e.g., breast, thighs" />
            <Input label="Image URL" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://..." />
          </div>
          <Textarea label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Product description..." />
          <Textarea label="Cook Tips" value={form.cookTips} onChange={(e) => setForm({ ...form, cookTips: e.target.value })} placeholder="Cooking tips..." />
          <div>
            <label className="block text-sm font-medium text-brand-cream/80 mb-2">Badges</label>
            <div className="flex flex-wrap gap-2">
              {['no-hormones', 'farm-to-fork', 'hygienically-packed', 'cold-chain'].map((b) => (
                <button key={b} onClick={() => toggleBadge(b)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${form.badges.includes(b) ? 'border-brand-red bg-brand-red/10 text-brand-red' : 'border-brand-border text-brand-muted'}`}>
                  {b}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="boneless" checked={form.isBoneless} onChange={(e) => setForm({ ...form, isBoneless: e.target.checked })} className="w-4 h-4 accent-brand-red" />
            <label htmlFor="boneless" className="text-sm text-brand-cream">Boneless cut</label>
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)} className="flex-1">Cancel</Button>
            <Button onClick={handleSave} className="flex-1">{editing ? 'Save Changes' : 'Add Product'}</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
