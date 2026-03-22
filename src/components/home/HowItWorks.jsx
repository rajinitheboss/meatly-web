import { motion } from "framer-motion";
import {
  BoxSelect,
  CalendarCheck,
  CalendarDays,
  Clock,
  PackageCheck,
} from "lucide-react";

const STEPS = [
  {
    step: "01",
    icon: BoxSelect,
    title: "Choose Your Box",
    desc: "Pick from popular templates or build your own from 12+ premium cuts.",
  },
  {
    step: "02",
    icon: CalendarCheck,
    title: "Pick Frequency",
    desc: "Weekly, bi-weekly, or monthly. Longer plans save you more automatically.",
  },
  {
    step: "03",
    icon: CalendarDays,
    title: "Select Days",
    desc: "Choose 2 days of the week you want delivery — any combo Mon-Sun.",
  },
  {
    step: "04",
    icon: Clock,
    title: "Pick a Time Slot",
    desc: "7-10 am for early birds or 5-8 pm for evening. Always waiting at your door.",
  },
  {
    step: "05",
    icon: PackageCheck,
    title: "We Handle the Rest",
    desc: "Auto-renews, WhatsApp reminders, and you manage everything from your dashboard.",
  },
];

export default function HowItWorks() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-brand-red text-sm font-semibold uppercase tracking-widest mb-2">
            Simple & Flexible
          </p>
          <h2 className="text-heading text-3xl md:text-4xl font-bold mb-3">
            Five steps to your first box
          </h2>
          <p className="text-brand-muted max-w-lg mx-auto">
            From choosing your proteins to getting WhatsApp updates at your door
            — we've made it effortless.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-10 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-brand-border to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4">
            {STEPS.map(({ step, icon: Icon, title, desc }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-brand-surface border border-brand-border flex items-center justify-center">
                    <Icon size={32} className="text-brand-red" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 bg-brand-red rounded-lg flex items-center justify-center">
                    <span className="text-xs font-bold text-white">
                      {i + 1}
                    </span>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-brand-cream mb-2">
                  {title}
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed">
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
