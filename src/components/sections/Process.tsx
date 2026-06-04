import { motion } from "framer-motion";
import { Search, Lightbulb, Rocket } from "lucide-react";

const steps = [
  { n: "01", icon: Search, title: "Analyse & Consult", duration: "Day 1",
    desc: "We audit your business end-to-end. We map every revenue leak, every manual bottleneck, every missed touchpoint." },
  { n: "02", icon: Lightbulb, title: "Identify & Strategise", duration: "Day 2–3",
    desc: "We pinpoint the highest-ROI improvements and present a clear AI roadmap — no jargon, just results." },
  { n: "03", icon: Rocket, title: "Build & Deploy", duration: "Day 4–7",
    desc: "We build and ship your AI systems at speed. First prototype in 48hrs. Full deployment within days, not months." },
];

export function Process() {
  return (
    <section id="process" className="relative py-28 px-6" style={{ background: "var(--surface)" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-extrabold mb-5">How we work</h2>
          <p className="text-muted-foreground text-lg">Simple. Fast. No fluff.</p>
        </motion.div>

        <div className="relative grid md:grid-cols-3 gap-10 md:gap-6">
          {/* connecting dashed line */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              style={{ transformOrigin: "left", backgroundImage: "linear-gradient(to right, #22d3ee 50%, transparent 0%)", backgroundSize: "10px 1px", backgroundRepeat: "repeat-x" }}
              className="h-px w-full"
            />
          </div>

          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.n}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="relative text-center md:text-left"
              >
                <div className="mb-6 flex md:block flex-col items-center md:items-start">
                  <div className="w-24 h-24 rounded-full bg-background border border-border flex items-center justify-center font-mono text-2xl text-primary glow-cyan-soft">
                    {s.n}
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-3 justify-center md:justify-start">
                  <Icon className="w-4 h-4 text-primary" />
                  <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{s.duration}</span>
                </div>
                <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-20 italic text-muted-foreground"
        >
          Most agencies take 3 months. <span className="text-primary not-italic font-semibold">We ship in days.</span>
        </motion.p>
      </div>
    </section>
  );
}
