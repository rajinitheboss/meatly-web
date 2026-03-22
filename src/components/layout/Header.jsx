import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  User,
  LogOut,
  LayoutDashboard,
  ShieldCheck,
  Package,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";

export default function Header() {
  const { user, profile, signOut, isAdmin } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  async function handleSignOut() {
    try {
      await signOut();
      navigate("/");
      toast.success("Signed out successfully");
    } catch {
      toast.error("Failed to sign out");
    }
  }

  const navLinks = [
    { to: "/products", label: "Products" },
    { to: "/about", label: "About Us" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-brand-charcoal/90 backdrop-blur-md border-b border-brand-border">
      <div className="container-main">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-brand-red rounded-lg flex items-center justify-center">
              <span className="font-serif font-bold text-white text-sm">M</span>
            </div>
            <span className="font-serif font-bold text-xl text-brand-cream group-hover:text-white transition-colors">
              Meatly
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? "text-brand-red"
                      : "text-brand-cream/70 hover:text-brand-cream"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-brand-surface border border-brand-border hover:border-brand-red/50 transition-colors"
                >
                  <div className="w-6 h-6 bg-brand-red/20 rounded-full flex items-center justify-center">
                    <User size={14} className="text-brand-red" />
                  </div>
                  <span className="hidden sm:block text-sm text-brand-cream truncate max-w-[100px]">
                    {profile?.full_name || "Account"}
                  </span>
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setDropdownOpen(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-52 bg-brand-surface border border-brand-border rounded-xl shadow-2xl z-20 overflow-hidden"
                      >
                        <div className="px-4 py-3 border-b border-brand-border">
                          <p className="text-xs text-brand-muted">
                            Signed in as
                          </p>
                          <p className="text-sm font-medium text-brand-cream truncate">
                            {profile?.phone || user.phone}
                          </p>
                        </div>
                        <div className="py-1">
                          <DropdownItem
                            icon={LayoutDashboard}
                            label="Dashboard"
                            to="/dashboard"
                            onClick={() => setDropdownOpen(false)}
                          />
                          <DropdownItem
                            icon={Package}
                            label="My Orders"
                            to="/dashboard/orders"
                            onClick={() => setDropdownOpen(false)}
                          />
                          {isAdmin && (
                            <DropdownItem
                              icon={ShieldCheck}
                              label="Admin Panel"
                              to="/admin"
                              onClick={() => setDropdownOpen(false)}
                            />
                          )}
                          <button
                            onClick={() => {
                              handleSignOut();
                              setDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:bg-red-900/20 transition-colors"
                          >
                            <LogOut size={15} />
                            Sign Out
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link to="/login" className="btn-primary text-sm px-4 py-2">
                Sign In
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-brand-cream/70 hover:text-brand-cream"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-brand-border bg-brand-surface"
          >
            <div className="container-main py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "text-brand-red bg-brand-red/10"
                        : "text-brand-cream/70 hover:text-brand-cream hover:bg-white/5"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              {user && (
                <>
                  <NavLink
                    to="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-3 rounded-xl text-sm font-medium text-brand-cream/70 hover:text-brand-cream hover:bg-white/5 transition-colors"
                  >
                    Dashboard
                  </NavLink>
                  {isAdmin && (
                    <NavLink
                      to="/admin"
                      onClick={() => setMobileOpen(false)}
                      className="px-4 py-3 rounded-xl text-sm font-medium text-brand-cream/70 hover:text-brand-cream hover:bg-white/5 transition-colors"
                    >
                      Admin Panel
                    </NavLink>
                  )}
                  <button
                    onClick={handleSignOut}
                    className="px-4 py-3 text-left rounded-xl text-sm font-medium text-red-400 hover:bg-red-900/20 transition-colors"
                  >
                    Sign Out
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function DropdownItem({ icon: Icon, label, to, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="flex items-center gap-3 px-4 py-2.5 text-sm text-brand-cream/80 hover:text-brand-cream hover:bg-white/5 transition-colors"
    >
      <Icon size={15} />
      {label}
    </Link>
  );
}
