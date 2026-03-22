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

export default function BuildYourBox() {
  return (
    <section className="relative overflow-hidden bg-black">
      <div className="container-main relative py-16 md:py-24">
        {/* Promo Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-red mb-6">
            Build Your Own Box
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
            <span className="text-white">Your first box,</span>
            <br />
            <span className="text-white italic">on us at 20% off.</span>
          </h2>
        </motion.div>

        {/* Perks */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col items-center gap-4"
          >
            <Link
              to="/subscribe?box=custom"
              className="btn-primary flex items-center gap-2 text-base px-8 py-3.5"
            >
              Start Building
              <ArrowRight size={16} />
            </Link>
            <p className="text-xs text-brand-muted">
              Pause or cancel anytime — no questions asked.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
