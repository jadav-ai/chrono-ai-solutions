import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ArrowUpRight, Sparkles } from "lucide-react";

const CALENDLY = "https://calendly.com/nisargj2006/30min";

export function Hero() {
  const orb1 = useRef<HTMLDivElement>(null);
  const orb2 = useRef<HTMLDivElement>(null);
  const orb3 = useRef<HTMLDivElement>(null);

  // mouse parallax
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
      mx.set((e.clientX / window.innerWidth) - 0.5);
      my.set((e.clientY / window.innerHeight) - 0.5);
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", onMove);
    };
  }, [mx, my]);

  const word = (text: string, delay: number, className = "") => (
    <motion.span
      initial={{ y: 60, opacity: 0, filter: "blur(8px)" }}
      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
      transition={{ delay, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-block ${className}`}
    >
      {text}
    </motion.span>
  );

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

      {/* orbs with parallax */}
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

      {/* corner labels (editorial chrome) */}
      <div className="hidden md:flex absolute top-24 left-8 font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase items-center gap-2">
        <span className="w-6 h-px bg-primary/60" />
        <span>(01) — Index / Live</span>
      </div>
      <div className="hidden md:block absolute top-24 right-8 font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase text-right">
        <div>Bengaluru ⇄ Worldwide</div>
        <div className="text-primary/80 mt-1">◉ Accepting 3 projects · Q3</div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] font-mono uppercase tracking-[0.2em] mb-10 glass"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
          </span>
          <Sparkles className="w-3 h-3 text-primary" />
          <span className="text-foreground/80">AI Automation · Deployed in days</span>
        </motion.div>

        <h1
          className="font-display font-extrabold leading-[0.95] mb-10 text-gradient-fade"
          style={{ fontSize: "clamp(2.8rem, 8.5vw, 7.5rem)" }}
        >
          <div className="flex flex-wrap justify-center gap-x-[0.25em] gap-y-2">
            {word("We", 0.35)}
            {word("automate", 0.42)}
            {word("the", 0.49)}
            {word("parts", 0.56)}
          </div>
          <div className="flex flex-wrap justify-center gap-x-[0.25em] gap-y-2 mt-1">
            {word("of", 0.63)}
            {word("your", 0.7)}
            {word("business", 0.77, "text-stroke")}
          </div>
          <div className="flex flex-wrap justify-center gap-x-[0.25em] gap-y-2 mt-1">
            {word("that", 0.86)}
            {word("are", 0.93)}
            {word("silently", 1.0, "font-serif-italic text-gradient-cyan font-normal")}
          </div>
          <div className="flex flex-wrap justify-center gap-x-[0.25em] gap-y-2 mt-1">
            {word("costing", 1.07)}
            {word("you", 1.14)}
            {word("money.", 1.21, "font-serif-italic font-normal")}
          </div>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="max-w-[640px] mx-auto text-base md:text-lg text-muted-foreground mb-12 leading-relaxed"
        >
          AI chatbots. Voice receptionists. Outreach systems. Appointment setters.
          <br className="hidden sm:block" />
          Built fast. Deployed in days — <span className="text-foreground/80 font-serif-italic">not months.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.6, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
          <a
            href={CALENDLY}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2 bg-primary text-primary-foreground pl-7 pr-3 py-3 rounded-full font-bold hover:scale-[1.03] transition-all glow-cyan overflow-hidden"
          >
            <span className="absolute inset-0 shimmer opacity-60" />
            <span className="relative">Book a free strategy call</span>
            <span className="relative w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </a>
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
          transition={{ delay: 1.9 }}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] text-muted-foreground tracking-[0.15em] uppercase"
        >
          <span>★ Rated 5/5 by founders</span>
          <span className="w-1 h-1 rounded-full bg-primary/60" />
          <span>48hr first prototype</span>
          <span className="w-1 h-1 rounded-full bg-primary/60" />
          <span>ROI-guaranteed</span>
        </motion.div>
      </div>

      {/* marquee strip at bottom */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden border-y border-white/5 bg-black/30 backdrop-blur-sm py-4">
        <div className="marquee-track flex whitespace-nowrap gap-12 text-2xl md:text-3xl font-display font-bold uppercase tracking-tight">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex items-center gap-12 shrink-0">
              {[
                "AI Chatbots",
                "Voice Agents",
                "Appointment Setters",
                "Outreach Systems",
                "Award-Winning Websites",
                "Custom Automations",
              ].map((t, i) => (
                <span key={`${k}-${i}`} className="flex items-center gap-12 shrink-0">
                  <span className="text-foreground/80">{t}</span>
                  <span className="font-serif-italic text-primary text-2xl md:text-3xl">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
