import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { LayoutDashboard, Package, ShoppingBag, Boxes, MapPin, ShieldCheck } from 'lucide-react'
import Header from '@/components/layout/Header'
import AdminOverview from '@/components/admin/AdminOverview'
import ProductsManager from '@/components/admin/ProductsManager'
import OrdersManager from '@/components/admin/OrdersManager'
import InventoryManager from '@/components/admin/InventoryManager'
import ZonesManager from '@/components/admin/ZonesManager'

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'inventory', label: 'Inventory', icon: Boxes },
  { id: 'zones', label: 'Delivery Zones', icon: MapPin },
]

export default function Admin() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTab = searchParams.get('tab') || 'overview'

  function setTab(tab) {
    setSearchParams({ tab })
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="min-h-screen flex flex-col bg-brand-charcoal">
      <Header />
      <div className="flex flex-1 pt-16">
        {/* Admin Sidebar */}
        <aside className="w-56 shrink-0 bg-brand-surface border-r border-brand-border min-h-screen">
          <div className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <ShieldCheck size={16} className="text-brand-red" />
              <span className="text-sm font-bold text-brand-cream">Admin Panel</span>
            </div>
            <p className="text-xs text-brand-muted">Meatly Management</p>
          </div>

          <nav className="py-2">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors border-l-2 ${
                  activeTab === id
                    ? 'text-brand-red bg-brand-red/5 border-brand-red'
                    : 'text-brand-muted hover:text-brand-cream hover:bg-white/3 border-transparent'
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-6xl">
            {activeTab === 'overview' && <AdminOverview />}
            {activeTab === 'products' && <ProductsManager />}
            {activeTab === 'orders' && <OrdersManager />}
            {activeTab === 'inventory' && <InventoryManager />}
            {activeTab === 'zones' && <ZonesManager />}
          </div>
        </main>
      </div>
    </div>
  )
}
