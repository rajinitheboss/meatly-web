import { motion } from "framer-motion";

export default function PromoBanner() {
  return (
    <section className="relative overflow-hidden bg-[#2a6a8a]">
      <div className="absolute inset-0 bg-black" />

      <div className="container-main relative py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-red mb-6">
            Build Your Own Box
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
            <span className="text-[#ffffff]">Your first box,</span>
            <br />
            <span className="text-[#ffffff] italic">on us at 20% off.</span>
          </h2>

          {/* <p className="text-[#d0e8f0] text-base md:text-lg leading-relaxed max-w-lg mx-auto">
            Subscribe monthly, get the discount locked in forever. Cancel before
            your second renewal — no questions asked.
          </p> */}
        </motion.div>
      </div>
    </section>
  );
}
