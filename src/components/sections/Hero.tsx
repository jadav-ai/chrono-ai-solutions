import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ArrowUpRight, Sparkles, Bot, PhoneCall, CalendarCheck } from "lucide-react";
import { MagneticButton } from "../ui/MagneticButton";

const CALENDLY = "https://calendly.com/nisargj2006/30min";

// Orchestrated stagger for the page load
const stagger = {
  badge: 0.3,
  headline: 0.6,
  sub: 1.0,
  cta: 1.3,
  proof: 1.6,
  visual: 1.0,
  marquee: 1.8,
};

export function Hero() {
  const orb1 = useRef<HTMLDivElement>(null);
  const orb2 = useRef<HTMLDivElement>(null);
  const orb3 = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const gridX = useTransform(sx, (v) => v * -20);
  const gridY = useTransform(sy, (v) => v * -20);
  const orbX = useTransform(sx, (v) => v * 40);
  const orbY = useTransform(sy, (v) => v * 40);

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
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", onMove);
    };
  }, [mx, my]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-20"
    >
      {/* layered background */}
      <div className="absolute inset-0 bg-aurora pointer-events-none" />
      <motion.div
        style={{ x: gridX, y: gridY }}
        className="absolute -inset-32 bg-grid pointer-events-none"
      />
      <div className="absolute inset-0 bg-noise pointer-events-none" />

      {/* orbs */}
      <motion.div
        style={{ x: orbX, y: orbY }}
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        <div
          ref={orb1}
          className="absolute top-[18%] left-[10%] w-[480px] h-[480px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(34,211,238,0.55) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
        <div
          ref={orb2}
          className="absolute top-[35%] right-[5%] w-[560px] h-[560px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(129,140,248,0.5) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          ref={orb3}
          className="absolute bottom-[5%] left-[35%] w-[420px] h-[420px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(34,211,238,0.35) 0%, transparent 70%)",
            filter: "blur(70px)",
          }}
        />
      </motion.div>

      {/* corner label */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.2, duration: 0.6 }}
        className="hidden md:flex absolute top-24 left-8 font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase items-center gap-2"
      >
        <span className="w-6 h-px bg-primary/60" />
        <span>(01) - Index / Live</span>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Copy */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: -10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: stagger.badge, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] font-mono uppercase tracking-[0.2em] mb-8 glass"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
            </span>
            <Sparkles className="w-3 h-3 text-primary" />
            <span className="text-foreground/80">AI Automation · Deployed in days</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: stagger.headline, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-extrabold leading-[1.08] mb-6 text-foreground"
            style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)" }}
          >
            We automate the parts of your business that are{" "}
            <span className="text-gradient-cyan">silently costing you money.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: stagger.sub, duration: 0.6 }}
            className="max-w-[540px] mx-auto lg:mx-0 text-base md:text-lg text-muted-foreground mb-10 leading-relaxed"
          >
            AI chatbots. Voice receptionists. Outreach systems. Appointment setters.
            <br className="hidden md:block" />
            Built fast. Deployed in days -{" "}
            <span className="text-foreground/80 italic font-semibold">not months.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: stagger.cta, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 mb-10"
          >
            <MagneticButton asChild>
              <a
                href={CALENDLY}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center gap-2 bg-primary text-primary-foreground pl-7 pr-3 py-3.5 rounded-full font-bold hover:scale-[1.03] transition-all glow-cyan overflow-hidden"
                data-cursor="view"
              >
                <span className="absolute inset-0 shimmer opacity-60" />
                <span className="relative">Book a free strategy call</span>
                <span className="relative w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>
            </MagneticButton>
            <a
              href="#process"
              className="group inline-flex items-center gap-2 border border-white/15 text-foreground px-7 py-3.5 rounded-full font-semibold hover:border-primary/60 hover:text-primary transition-all"
            >
              See how it works
              <span className="inline-block group-hover:translate-y-0.5 transition-transform">↓</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: stagger.proof }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 font-mono text-[11px] text-muted-foreground tracking-[0.15em] uppercase"
          >
            <span>★ Rated 5/5 by founders</span>
            <span className="w-1 h-1 rounded-full bg-primary/60" />
            <span>48hr first prototype</span>
            <span className="w-1 h-1 rounded-full bg-primary/60" />
            <span>ROI-guaranteed</span>
          </motion.div>
        </div>

        {/* Right: Visual Anchor - Animated Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: stagger.visual, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:block relative"
        >
          <div className="relative glass rounded-3xl p-6 border border-white/[0.08] shadow-2xl overflow-hidden">
            {/* Floating glow behind */}
            <div
              className="absolute -top-20 -right-20 w-[300px] h-[300px] rounded-full pointer-events-none"
              style={{
                background: "radial-gradient(circle, rgba(34,211,238,0.4) 0%, transparent 70%)",
                filter: "blur(60px)",
              }}
            />

            {/* Mock header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <div className="font-mono text-[10px] text-muted-foreground tracking-wider">jadav.ai / dashboard</div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              {[
                { label: "Leads Today", value: "47", change: "+23%" },
                { label: "Calls Booked", value: "12", change: "+340%" },
                { label: "Response Rate", value: "98%", change: "+61%" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: stagger.visual + 0.3 + i * 0.15 }}
                  className="bg-white/[0.03] rounded-xl p-4 border border-white/[0.06]"
                >
                  <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-1">
                    {stat.label}
                  </div>
                  <div className="text-2xl font-extrabold text-foreground">{stat.value}</div>
                  <div className="text-xs font-mono text-green-400">{stat.change}</div>
                </motion.div>
              ))}
            </div>

            {/* Activity feed */}
            <div className="space-y-2">
              {[
                { icon: Bot, text: "AI Chatbot qualified a new lead", time: "2m ago", color: "text-cyan-400" },
                { icon: CalendarCheck, text: "Appointment booked automatically", time: "5m ago", color: "text-indigo-400" },
                { icon: PhoneCall, text: "Voice agent handled inbound call", time: "12m ago", color: "text-emerald-400" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: stagger.visual + 0.8 + i * 0.2 }}
                    className="flex items-center gap-3 bg-white/[0.02] rounded-lg p-3 border border-white/[0.04]"
                  >
                    <div className={`w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center ${item.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-foreground/80 truncate">{item.text}</div>
                    </div>
                    <div className="text-[10px] font-mono text-muted-foreground shrink-0">{item.time}</div>
                  </motion.div>
                );
              })}
            </div>

            {/* Shimmer overlay */}
            <div className="absolute inset-0 shimmer opacity-20 pointer-events-none rounded-3xl" />
          </div>
        </motion.div>
      </div>

      {/* marquee strip at bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: stagger.marquee }}
        className="absolute bottom-0 left-0 right-0 overflow-hidden border-y border-white/5 bg-black/30 backdrop-blur-sm py-4"
      >
        <div className="marquee-track flex whitespace-nowrap gap-8 md:gap-12 text-xl md:text-3xl font-display font-bold uppercase tracking-tight">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex items-center gap-8 md:gap-12 shrink-0">
              {[
                "AI Chatbots",
                "Voice Agents",
                "Appointment Setters",
                "Outreach Systems",
                "Award-Winning Websites",
                "Custom Automations",
              ].map((t, i) => (
                <span key={`${k}-${i}`} className="flex items-center gap-8 md:gap-12 shrink-0">
                  <span className="text-foreground/80">{t}</span>
                  <span className="italic font-bold text-primary text-xl md:text-3xl">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
