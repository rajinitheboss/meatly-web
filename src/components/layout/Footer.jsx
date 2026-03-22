import { Link } from "react-router-dom";
import {
  Instagram,
  Twitter,
  Facebook,
  Mail,
  Phone,
  MapPin,
  Leaf,
  ShieldCheck,
  Truck,
  Thermometer,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-surface border-t border-brand-border mt-auto">
      {/* Trust Strip */}
      {/* <div className="border-b border-brand-border bg-brand-charcoal/50">
        <div className="container-main py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Leaf, label: 'Farm to Fork', sub: 'Sourced directly' },
              { icon: ShieldCheck, label: 'No Hormones', sub: 'Always natural' },
              { icon: Thermometer, label: 'Cold Chain', sub: 'Temperature controlled' },
              { icon: Truck, label: 'Fresh Delivery', sub: 'To your doorstep' },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-red/10 flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-brand-red" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-cream">{label}</p>
                  <p className="text-xs text-brand-muted">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div> */}

      <div className="container-main py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-red rounded-lg flex items-center justify-center">
                <span className="font-serif font-bold text-white text-sm">
                  M
                </span>
              </div>
              <span className="font-serif font-bold text-xl text-brand-cream">
                Meatly
              </span>
            </div>
            <p className="text-sm text-brand-muted leading-relaxed mb-4">
              Premium curated meat & seafood subscription boxes. Delivered
              fresh, straight to your door across India.
            </p>
            <div className="flex items-center gap-3">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-lg bg-brand-border flex items-center justify-center text-brand-muted hover:text-brand-cream hover:bg-brand-red/20 transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-brand-cream mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { to: "/products", label: "Products" },
                { to: "/subscribe", label: "Subscribe" },
                { to: "/about", label: "About Us" },
                { to: "/dashboard", label: "My Dashboard" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-brand-muted hover:text-brand-cream transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-brand-cream mb-4 uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-brand-muted">
                <Phone size={14} />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-brand-muted">
                <Mail size={14} />
                <span>hello@meatly.in</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-brand-muted">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span>Bangalore, Mumbai, Delhi, Chennai, Hyderabad</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-brand-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-muted">
            © {new Date().getFullYear()} Meatly Foods Pvt. Ltd. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-brand-muted">
            <Link
              to="/privacy"
              className="hover:text-brand-cream transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="hover:text-brand-cream transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              to="/refund"
              className="hover:text-brand-cream transition-colors"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
