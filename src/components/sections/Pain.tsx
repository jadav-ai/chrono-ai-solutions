import { motion } from "framer-motion";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { TextReveal } from "../ui/TextReveal";

const CALENDLY = "https://calendly.com/nisargj2006/30min";

const pains = [
  "Leads fall through the cracks after hours",
  "Your team wastes hours on repetitive admin",
  "Missed calls = missed revenue, every single day",
  "Manual follow-ups that never actually happen",
  "Paying for staff to do work AI can do in seconds",
  "Competitors already automating - you're falling behind",
];

const stats = [
  { n: "73%", l: "of SMB revenue leaks from poor follow-up systems" },
  { n: "4.2hrs", l: "avg time/day lost to manual repetitive tasks" },
  { n: "3x", l: "faster growth for businesses using AI automation" },
];

export function Pain() {
  return (
    <section className="relative py-28 px-6" style={{ background: "var(--surface)" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold">
            <TextReveal>Sound familiar?</TextReveal>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div className="space-y-3">
            {pains.map((p, i) => (
              <motion.div
                key={i}
                initial={{ x: -30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="flex items-center gap-4 p-5 rounded-lg"
                style={{ background: "rgba(255,255,255,0.02)", borderLeft: "2px solid #ef4444" }}
              >
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" />
                </span>
                <span className="text-foreground/80 line-through decoration-red-500/40">{p}</span>
              </motion.div>
            ))}
          </div>

          <div className="space-y-10 lg:pl-8 lg:border-l lg:border-border">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
              >
                <AnimatedCounter
                  value={s.n}
                  className="font-mono text-5xl md:text-6xl font-bold text-primary mb-2 block"
                />
                <p className="text-muted-foreground max-w-md">{s.l}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <p className="text-lg md:text-xl mb-6 text-foreground/80">
            We find exactly where <span className="text-primary font-semibold">YOUR</span> business is leaking.
          </p>
          <a
            href={CALENDLY}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold hover:scale-105 transition-all glow-cyan"
          >
            Book a free audit →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
