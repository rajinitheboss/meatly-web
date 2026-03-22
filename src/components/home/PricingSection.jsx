import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Package,
  CalendarDays,
  Truck,
  Shuffle,
} from "lucide-react";

const PERKS = [
  {
    icon: Shuffle,
    text: "Choose from 12+ premium cuts of chicken, mutton & seafood",
  },
  {
    icon: Package,
    text: "Build a box that fits your family — your picks, your quantities",
  },
  {
    icon: CalendarDays,
    text: "Subscribe weekly, bi-weekly, or monthly — change anytime",
  },
  { icon: Truck, text: "2 fresh deliveries every week, on days you choose" },
];

export default function PricingSection() {
  return (
    <section className="section-padding bg-black">
      <div className="container-main">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            {/* <p className="text-brand-red text-sm font-semibold uppercase tracking-widest mb-2">
              Subscription
            </p>
            <h2 className="text-heading text-3xl md:text-4xl font-bold mb-3">
              Build Your Own Box
            </h2>
            <p className="text-brand-muted max-w-md mx-auto">
              Handpick every cut, set your schedule, and get fresh meat delivered to your door — exactly the way you want it.
            </p> */}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="card-surface p-8 md:p-10"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
              {PERKS.map(({ icon: Icon, text }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-xl bg-brand-red/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon size={18} className="text-brand-red" />
                  </div>
                  <p className="text-sm text-brand-cream/80 leading-relaxed">
                    {text}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="border-t border-brand-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-brand-cream font-semibold">
                  Start from scratch or pick a template
                </p>
                <p className="text-xs text-brand-muted mt-0.5">
                  Popular templates like Chicken Box and Chicken + Seafood
                  available inside
                </p>
              </div>
              <Link
                to="/subscribe?box=custom"
                className="btn-primary flex items-center gap-2 text-sm px-6 py-3 whitespace-nowrap shrink-0"
              >
                Build Your Box
                <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>

          <p className="text-center text-xs text-brand-muted mt-5">
            Pause or cancel anytime — no questions asked.
          </p>
        </div>
      </div>
    </section>
  );
}
