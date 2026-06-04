import { motion } from "framer-motion";

const CALENDLY = "https://calendly.com/nisargj2006/30min";

export function FinalCta() {
  return (
    <section className="relative py-32 px-6 overflow-hidden" style={{ background: "var(--surface)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-30"
          style={{ background: "radial-gradient(circle, rgba(34,211,238,0.5) 0%, transparent 60%)", filter: "blur(60px)" }} />
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-extrabold mb-4 leading-[1.1]"
        >
          Your competitors are already automating.
        </motion.h2>
        <motion.h3
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-extrabold mb-10 text-gradient-cyan"
        >
          How much longer can you afford to wait?
        </motion.h3>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-lg max-w-2xl mx-auto mb-4"
        >
          Book a free 30-minute strategy call. We'll audit your business, identify your biggest leaks, and show you exactly how AI can fix them. No pitch. No pressure. Just clarity.
        </motion.p>

        <p className="text-amber-400/90 text-sm mb-10">
          ⚠ We only onboard 3 new clients per month to ensure quality.
        </p>

        <motion.a
          href={CALENDLY}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.04 }}
          className="inline-block w-full sm:w-auto max-w-[400px] bg-primary text-primary-foreground px-10 py-5 rounded-2xl font-extrabold text-lg glow-cyan hover:shadow-[0_0_60px_-5px_rgba(34,211,238,0.8)] transition-all"
        >
          → Book My Free Strategy Call
        </motion.a>

        <p className="mt-6 text-xs text-muted-foreground font-mono">
          🔒 100% free · No credit card · No spam · Reply within 24hrs
        </p>
      </div>
    </section>
  );
}
