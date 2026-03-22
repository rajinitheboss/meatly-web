import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { LayoutDashboard, Package, ClipboardList, User, Star, Menu, X } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import DashboardOverview from '@/components/dashboard/DashboardOverview'
import ManageSubscription from '@/components/dashboard/ManageSubscription'
import OrderHistory from '@/components/dashboard/OrderHistory'
import Profile from '@/components/dashboard/Profile'
import LoyaltyReferral from '@/components/dashboard/LoyaltyReferral'

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'subscription', label: 'Subscription', icon: Package },
  { id: 'orders', label: 'Orders', icon: ClipboardList },
  { id: 'loyalty', label: 'Loyalty & Referrals', icon: Star },
  { id: 'profile', label: 'Profile', icon: User },
]

export default function Dashboard() {
  const { profile } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const activeTab = searchParams.get('tab') || 'overview'

  function setTab(tab) {
    setSearchParams({ tab })
    setSidebarOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16">
        <div className="container-main py-6">
          <div className="flex gap-6">
            {/* Sidebar Desktop */}
            <aside className="hidden lg:flex flex-col w-56 shrink-0">
              <div className="card-surface p-4 mb-4">
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-10 h-10 rounded-full bg-brand-red/20 flex items-center justify-center text-sm font-bold text-brand-red">
                    {profile?.full_name?.[0] || profile?.phone?.[3] || 'M'}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-brand-cream truncate">
                      {profile?.full_name || 'Meatly User'}
                    </p>
                    <p className="text-xs text-brand-muted truncate">{profile?.phone}</p>
                  </div>
                </div>
                {profile?.loyalty_points > 0 && (
                  <div className="mt-3 flex items-center gap-1.5 text-xs text-brand-gold">
                    <Star size={12} className="fill-brand-gold" />
                    {profile.loyalty_points} loyalty points
                  </div>
                )}
              </div>
              <nav className="card-surface overflow-hidden">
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

            {/* Mobile Tab Bar */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-brand-surface border-t border-brand-border px-2 py-2">
              <div className="flex items-center justify-around">
                {TABS.map(({ id, label, icon: Icon }) => (
                  <button key={id} onClick={() => setTab(id)}
                    className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors ${activeTab === id ? 'text-brand-red' : 'text-brand-muted'}`}>
                    <Icon size={18} />
                    <span className="text-[10px] font-medium">{label.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 min-w-0 pb-20 lg:pb-0">
              {activeTab === 'overview' && <DashboardOverview onTabChange={setTab} />}
              {activeTab === 'subscription' && <ManageSubscription />}
              {activeTab === 'orders' && <OrderHistory />}
              {activeTab === 'loyalty' && <LoyaltyReferral />}
              {activeTab === 'profile' && <Profile />}
            </div>
          </div>
        </div>
      </main>
      <div className="lg:block hidden">
        <Footer />
      </div>
    </div>
  )
}
