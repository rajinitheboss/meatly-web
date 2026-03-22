import { useEffect, useState } from 'react'
import { MapPin, Plus, Edit2, Trash2, Check, X } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { formatCurrency } from '@/lib/utils'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import toast from 'react-hot-toast'

const DEFAULT_ZONES = [
  { id: '1', name: 'Bangalore Central', city: 'Bangalore', pincodes: ['560001','560002','560003','560004','560005'], is_active: true, morning_slot_available: true, evening_slot_available: true, delivery_fee: 0 },
  { id: '2', name: 'Bangalore North', city: 'Bangalore', pincodes: ['560006','560007','560008','560034','560076'], is_active: true, morning_slot_available: true, evening_slot_available: true, delivery_fee: 49 },
  { id: '3', name: 'Mumbai Central', city: 'Mumbai', pincodes: ['400001','400002','400003','400016','400050'], is_active: true, morning_slot_available: true, evening_slot_available: true, delivery_fee: 0 },
  { id: '4', name: 'Delhi NCR', city: 'Delhi', pincodes: ['110001','110003','110005','110006'], is_active: true, morning_slot_available: true, evening_slot_available: false, delivery_fee: 49 },
  { id: '5', name: 'Chennai Zone 1', city: 'Chennai', pincodes: ['600001','600002','600003','600004'], is_active: true, morning_slot_available: true, evening_slot_available: true, delivery_fee: 0 },
  { id: '6', name: 'Hyderabad Central', city: 'Hyderabad', pincodes: ['500001','500002','500003'], is_active: false, morning_slot_available: false, evening_slot_available: false, delivery_fee: 99 },
]

export default function ZonesManager() {
  const [zones, setZones] = useState(DEFAULT_ZONES)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({
    name: '', city: '', pincodes: '', is_active: true,
    morning_slot_available: true, evening_slot_available: true, delivery_fee: 0,
  })

  function openAdd() {
    setEditing(null)
    setForm({ name: '', city: '', pincodes: '', is_active: true, morning_slot_available: true, evening_slot_available: true, delivery_fee: 0 })
    setShowModal(true)
  }

  function openEdit(zone) {
    setEditing(zone)
    setForm({ ...zone, pincodes: zone.pincodes.join(', ') })
    setShowModal(true)
  }

  function handleSave() {
    if (!form.name || !form.city) return toast.error('Name and city are required')
    const pincodes = form.pincodes.split(',').map((p) => p.trim()).filter(Boolean)
    if (editing) {
      setZones((prev) => prev.map((z) => z.id === editing.id ? { ...z, ...form, pincodes } : z))
      toast.success('Zone updated!')
    } else {
      setZones((prev) => [...prev, { ...form, id: Date.now().toString(), pincodes }])
      toast.success('Zone added!')
    }
    setShowModal(false)
  }

  function toggleActive(id) {
    setZones((prev) => prev.map((z) => z.id === id ? { ...z, is_active: !z.is_active } : z))
  }

  function handleDelete(id) {
    if (confirm('Delete this zone?')) {
      setZones((prev) => prev.filter((z) => z.id !== id))
      toast.success('Zone deleted')
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl font-bold text-brand-cream">Delivery Zones</h2>
          <p className="text-xs text-brand-muted mt-0.5">{zones.filter((z) => z.is_active).length} active zones</p>
        </div>
        <Button onClick={openAdd} size="sm" className="flex items-center gap-2">
          <Plus size={15} /> Add Zone
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {zones.map((zone) => (
          <div key={zone.id} className={`card-surface p-4 ${!zone.is_active ? 'opacity-60' : ''}`}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <MapPin size={16} className={zone.is_active ? 'text-brand-red' : 'text-brand-muted'} />
                <div>
                  <p className="font-semibold text-brand-cream text-sm">{zone.name}</p>
                  <p className="text-xs text-brand-muted">{zone.city}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button onClick={() => toggleActive(zone.id)}
                  className={`px-2 py-1 rounded text-xs font-medium transition-colors ${zone.is_active ? 'bg-green-900/30 text-green-400 hover:bg-red-900/20 hover:text-red-400' : 'bg-red-900/30 text-red-400 hover:bg-green-900/20 hover:text-green-400'}`}>
                  {zone.is_active ? 'Active' : 'Inactive'}
                </button>
                <button onClick={() => openEdit(zone)} className="p-1 text-brand-muted hover:text-brand-red transition-colors">
                  <Edit2 size={13} />
                </button>
                <button onClick={() => handleDelete(zone.id)} className="p-1 text-brand-muted hover:text-red-400 transition-colors">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs mb-3">
              <div className="flex items-center gap-1">
                {zone.morning_slot_available ? <Check size={12} className="text-green-400" /> : <X size={12} className="text-red-400" />}
                <span className="text-brand-muted">Morning slot</span>
              </div>
              <div className="flex items-center gap-1">
                {zone.evening_slot_available ? <Check size={12} className="text-green-400" /> : <X size={12} className="text-red-400" />}
                <span className="text-brand-muted">Evening slot</span>
              </div>
              <div className="ml-auto">
                <span className="text-brand-cream font-medium">{zone.delivery_fee === 0 ? 'Free delivery' : `₹${zone.delivery_fee} delivery`}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1">
              {zone.pincodes.slice(0, 5).map((pin) => (
                <span key={pin} className="text-xs px-1.5 py-0.5 bg-brand-charcoal rounded font-mono text-brand-muted">{pin}</span>
              ))}
              {zone.pincodes.length > 5 && (
                <span className="text-xs px-1.5 py-0.5 text-brand-muted">+{zone.pincodes.length - 5} more</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <Modal open={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Zone' : 'Add Delivery Zone'} size="md">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input label="Zone Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g., Bangalore Central" />
            <Input label="City *" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Bangalore" />
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-cream/80 mb-1.5">Pincodes (comma-separated)</label>
            <textarea
              value={form.pincodes}
              onChange={(e) => setForm({ ...form, pincodes: e.target.value })}
              className="input-field text-sm resize-none"
              rows={3}
              placeholder="560001, 560002, 560003..."
            />
          </div>
          <Input label="Delivery Fee (₹, enter 0 for free)" value={form.delivery_fee} onChange={(e) => setForm({ ...form, delivery_fee: parseInt(e.target.value) || 0 })} type="number" min="0" />
          <div className="flex flex-col gap-2">
            {[
              { key: 'morning_slot_available', label: 'Morning slot (7AM-10AM) available' },
              { key: 'evening_slot_available', label: 'Evening slot (5PM-8PM) available' },
              { key: 'is_active', label: 'Zone is active' },
            ].map(({ key, label }) => (
              <label key={key} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.checked })} className="w-4 h-4 accent-brand-red" />
                <span className="text-sm text-brand-cream">{label}</span>
              </label>
            ))}
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
            <Button onClick={handleSave} className="flex-1">{editing ? 'Save Changes' : 'Add Zone'}</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
