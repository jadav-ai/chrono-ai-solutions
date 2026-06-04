import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ChevronDown, Zap } from "lucide-react";

const CALENDLY = "https://calendly.com/nisargj2006/30min";

export function Hero() {
  const orb1 = useRef<HTMLDivElement>(null);
  const orb2 = useRef<HTMLDivElement>(null);
  const orb3 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      [orb1, orb2, orb3].forEach((r, i) => {
        if (!r.current) return;
        gsap.to(r.current, {
          x: `random(-80, 80)`,
          y: `random(-60, 60)`,
          duration: 8 + i * 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    });
    return () => ctx.revert();
  }, []);

  const headlineLine1 = "We automate the parts of your business".split(" ");
  const headlineLine2 = "that are silently costing you money.".split(" ");

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16">
      {/* orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div ref={orb1} className="absolute top-[20%] left-[15%] w-[420px] h-[420px] rounded-full opacity-50"
          style={{ background: "radial-gradient(circle, rgba(34,211,238,0.45) 0%, transparent 70%)", filter: "blur(40px)" }} />
        <div ref={orb2} className="absolute top-[40%] right-[10%] w-[500px] h-[500px] rounded-full opacity-40"
          style={{ background: "radial-gradient(circle, rgba(129,140,248,0.45) 0%, transparent 70%)", filter: "blur(50px)" }} />
        <div ref={orb3} className="absolute bottom-[10%] left-[40%] w-[380px] h-[380px] rounded-full opacity-30"
          style={{ background: "radial-gradient(circle, rgba(34,211,238,0.35) 0%, transparent 70%)", filter: "blur(60px)" }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono mb-8"
          style={{ border: "1px solid rgba(34,211,238,0.3)", background: "rgba(34,211,238,0.05)" }}
        >
          <Zap className="w-3.5 h-3.5 text-primary" />
          <span className="text-foreground/90">AI Automation Agency — Deployed in Days</span>
        </motion.div>

        <h1 className="font-display font-extrabold leading-[1.05] mb-8" style={{ fontSize: "clamp(2.6rem, 6vw, 5.5rem)" }}>
          <div className="flex flex-wrap justify-center gap-x-3 text-foreground/85">
            {headlineLine1.map((w, i) => (
              <motion.span key={i} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.08, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}>
                {w}
              </motion.span>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-x-3 mt-2">
            {headlineLine2.map((w, i) => (
              <motion.span key={i} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 + (headlineLine1.length + i) * 0.08, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                className="text-gradient-cyan">
                {w}
              </motion.span>
            ))}
          </div>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="max-w-[620px] mx-auto text-base md:text-lg text-muted-foreground mb-10"
        >
          AI chatbots. Voice receptionists. Outreach systems. Appointment setters.
          Built fast. Deployed in days. Not months.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
        >
          <a href={CALENDLY} target="_blank" rel="noopener noreferrer"
            className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold hover:scale-105 transition-all glow-cyan">
            Book a free strategy call →
          </a>
          <a href="#process"
            className="border border-white/20 text-foreground px-8 py-4 rounded-full font-semibold hover:border-primary hover:text-primary transition-all">
            See how it works ↓
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="font-mono text-[11px] text-muted-foreground tracking-wider"
        >
          ✦ Rated 5★ by founders &nbsp; ✦ 48hr first prototype &nbsp; ✦ ROI-guaranteed results
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ delay: 2, duration: 2.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="text-primary w-6 h-6" />
      </motion.div>
    </section>
  );
}
