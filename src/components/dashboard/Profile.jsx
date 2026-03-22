import { useState } from 'react'
import { User, Phone, Mail, MapPin, Plus, Edit2, Trash2, Check } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { supabase } from '@/lib/supabase'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Modal from '@/components/ui/Modal'
import { useEffect } from 'react'
import toast from 'react-hot-toast'

export default function Profile() {
  const { user, profile, updateProfile } = useAuth()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ full_name: '', email: '' })
  const [saving, setSaving] = useState(false)
  const [addresses, setAddresses] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [newAddr, setNewAddr] = useState({ label: 'Home', full_name: '', phone: '', address_line1: '', city: '', state: '', pincode: '' })

  useEffect(() => {
    if (profile) setForm({ full_name: profile.full_name || '', email: profile.email || '' })
    if (user) loadAddresses()
  }, [profile, user])

  async function loadAddresses() {
    const { data } = await supabase.from('delivery_addresses').select('*').eq('user_id', user.id).order('created_at')
    setAddresses(data || [])
  }

  async function saveProfile() {
    setSaving(true)
    try {
      await updateProfile({ full_name: form.full_name, email: form.email })
      toast.success('Profile updated!')
      setEditing(false)
    } catch (err) {
      toast.error(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function saveAddress() {
    try {
      await supabase.from('delivery_addresses').insert({ ...newAddr, user_id: user.id })
      toast.success('Address saved!')
      setShowAddModal(false)
      setNewAddr({ label: 'Home', full_name: '', phone: '', address_line1: '', city: '', state: '', pincode: '' })
      loadAddresses()
    } catch (err) {
      toast.error(err.message)
    }
  }

  async function deleteAddress(id) {
    await supabase.from('delivery_addresses').delete().eq('id', id)
    loadAddresses()
    toast.success('Address removed')
  }

  async function setDefaultAddress(id) {
    await supabase.from('delivery_addresses').update({ is_default: false }).eq('user_id', user.id)
    await supabase.from('delivery_addresses').update({ is_default: true }).eq('id', id)
    loadAddresses()
    toast.success('Default address updated')
  }

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-xl font-bold text-brand-cream">My Profile</h2>

      {/* Personal Details */}
      <div className="card-surface p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-brand-cream">Personal Details</h3>
          {!editing && (
            <button onClick={() => setEditing(true)} className="flex items-center gap-1.5 text-xs text-brand-red hover:text-brand-red-light font-medium">
              <Edit2 size={13} /> Edit
            </button>
          )}
        </div>

        {editing ? (
          <div className="space-y-4">
            <Input label="Full Name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="Your full name" />
            <Input label="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" type="email" />
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setEditing(false)}>Cancel</Button>
              <Button onClick={saveProfile} loading={saving}>Save Changes</Button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <User size={15} className="text-brand-muted shrink-0" />
              <span className="text-brand-cream">{profile?.full_name || <span className="text-brand-muted italic">Not set</span>}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone size={15} className="text-brand-muted shrink-0" />
              <span className="text-brand-cream">{user?.phone || profile?.phone}</span>
              <span className="text-xs px-1.5 py-0.5 bg-green-900/30 text-green-400 rounded">Verified</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail size={15} className="text-brand-muted shrink-0" />
              <span className="text-brand-cream">{profile?.email || <span className="text-brand-muted italic">Not set</span>}</span>
            </div>
          </div>
        )}
      </div>

      {/* Addresses */}
      <div className="card-surface p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-brand-cream">Saved Addresses</h3>
          <button onClick={() => setShowAddModal(true)} className="flex items-center gap-1.5 text-xs text-brand-red hover:text-brand-red-light font-medium">
            <Plus size={13} /> Add New
          </button>
        </div>

        {addresses.length === 0 ? (
          <p className="text-sm text-brand-muted">No saved addresses yet.</p>
        ) : (
          <div className="space-y-3">
            {addresses.map((addr) => (
              <div key={addr.id} className={`p-3 rounded-xl border ${addr.is_default ? 'border-brand-red/50 bg-brand-red/5' : 'border-brand-border'}`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2">
                    <MapPin size={14} className="text-brand-muted mt-0.5 shrink-0" />
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs font-medium text-brand-cream">{addr.label}</span>
                        {addr.is_default && (
                          <span className="text-xs px-1.5 py-0.5 bg-brand-red/20 text-brand-red rounded">Default</span>
                        )}
                      </div>
                      <p className="text-xs text-brand-muted">
                        {addr.address_line1}, {addr.city} — {addr.pincode}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {!addr.is_default && (
                      <button onClick={() => setDefaultAddress(addr.id)} className="p-1 text-brand-muted hover:text-green-400 transition-colors" title="Set as default">
                        <Check size={14} />
                      </button>
                    )}
                    <button onClick={() => deleteAddress(addr.id)} className="p-1 text-brand-muted hover:text-red-400 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Address Modal */}
      <Modal open={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Address" size="md">
        <div className="space-y-3">
          <div className="flex gap-2">
            {['Home', 'Work', 'Other'].map((l) => (
              <button key={l} onClick={() => setNewAddr({ ...newAddr, label: l })}
                className={`flex-1 py-2 rounded-xl text-sm font-medium border transition-colors ${newAddr.label === l ? 'border-brand-red bg-brand-red/10 text-brand-red' : 'border-brand-border text-brand-muted'}`}>
                {l}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Full Name" value={newAddr.full_name} onChange={(e) => setNewAddr({ ...newAddr, full_name: e.target.value })} placeholder="Name" />
            <Input label="Phone" value={newAddr.phone} onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })} placeholder="Phone" />
          </div>
          <Input label="Address" value={newAddr.address_line1} onChange={(e) => setNewAddr({ ...newAddr, address_line1: e.target.value })} placeholder="Street, Building" />
          <div className="grid grid-cols-3 gap-3">
            <Input label="City" value={newAddr.city} onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })} placeholder="City" />
            <Input label="State" value={newAddr.state} onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })} placeholder="State" />
            <Input label="Pincode" value={newAddr.pincode} onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })} placeholder="560001" maxLength={6} />
          </div>
          <div className="flex gap-3 mt-4">
            <Button variant="secondary" onClick={() => setShowAddModal(false)} className="flex-1">Cancel</Button>
            <Button onClick={saveAddress} className="flex-1">Save Address</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
