import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, Lightbulb, Rocket } from "lucide-react";
import { TextReveal } from "../ui/TextReveal";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    n: "01",
    icon: Search,
    title: "Analyse & Consult",
    duration: "Day 1",
    desc: "We audit your business end-to-end. We map every revenue leak, every manual bottleneck, every missed touchpoint.",
  },
  {
    n: "02",
    icon: Lightbulb,
    title: "Identify & Strategise",
    duration: "Day 2–3",
    desc: "We pinpoint the highest-ROI improvements and present a clear AI roadmap - no jargon, just results.",
  },
  {
    n: "03",
    icon: Rocket,
    title: "Build & Deploy",
    duration: "Day 4–7",
    desc: "We build and ship your AI systems at speed. First prototype in 48hrs. Full deployment within days, not months.",
  },
];

export function Process() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  
  const mobileContainer = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: mobileContainer,
    offset: ["start center", "end center"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(max-width: 768px), (prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (!track.current || !wrap.current) return;
      const distance = track.current.scrollWidth - window.innerWidth + 96;
      gsap.to(track.current, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: wrap.current,
          start: "top top",
          end: () => `+=${distance + 200}`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progress.current) progress.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={wrap}
      className="relative md:h-screen md:overflow-hidden py-28 md:py-0 px-6 md:px-0"
      style={{ background: "var(--surface)" }}
    >
      <div className="md:h-full md:flex md:flex-col md:justify-center">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16 px-6"
        >
          <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-primary mb-4">
            - Process · Pinned scroll
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4">
            <TextReveal>How we work</TextReveal>
          </h2>
          <p className="text-muted-foreground text-lg">Simple. Fast. No fluff.</p>
        </motion.div>

        {/* desktop horizontal track */}
        <div className="hidden md:block relative">
          <div ref={track} className="flex gap-10 px-[10vw] will-change-transform">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.n}
                  data-cursor="view"
                  className="shrink-0 w-[520px] glass rounded-3xl p-10 relative overflow-hidden group"
                >
                  <div className="absolute -top-6 -right-6 font-display font-extrabold text-[10rem] leading-none text-white/[0.03]">
                    {s.n}
                  </div>
                  <div className="relative">
                    <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-6 glow-cyan-soft group-hover:scale-105 transition-transform">
                      <Icon className="w-9 h-9 text-primary" strokeWidth={1.5} />
                    </div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="font-mono text-xs text-primary">{s.n}</span>
                      <span className="w-8 h-px bg-primary/50" />
                      <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                        {s.duration}
                      </span>
                    </div>
                    <h3 className="text-3xl font-bold mb-4">{s.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-lg">{s.desc}</p>
                  </div>
                </div>
              );
            })}
            <div className="shrink-0 w-[420px] flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl font-display font-extrabold text-gradient-cyan mb-3">
                  Ship.
                </div>
                <p className="italic text-muted-foreground text-xl">
                  Most agencies take 3 months.
                  <br />
                  We ship in days.
                </p>
              </div>
            </div>
          </div>

          {/* progress bar */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-64 h-px bg-white/10 overflow-hidden">
            <div
              ref={progress}
              className="h-full w-full bg-primary origin-left"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>

        {/* mobile timeline */}
        <div ref={mobileContainer} className="md:hidden relative max-w-md mx-auto mt-12 pb-10">
          {/* Background line */}
          <div className="absolute left-[29px] top-6 bottom-16 w-px bg-white/10 z-0" />
          
          {/* Animated line */}
          <motion.div 
            className="absolute left-[29px] top-6 w-px bg-primary origin-top z-0"
            style={{ height: lineHeight }}
          />

          <div className="space-y-10 relative z-10">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.n} className="flex gap-5 relative">
                  {/* Icon circle matching timeline */}
                  <div className="shrink-0 w-[58px] bg-transparent py-1 flex flex-col items-center z-10">
                    <div className="w-14 h-14 rounded-full bg-background border border-primary/30 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.15)] text-primary">
                       <Icon className="w-6 h-6" strokeWidth={1.5} />
                    </div>
                  </div>
                  
                  {/* Content card */}
                  <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5 }}
                    className="glass rounded-2xl p-6 relative overflow-hidden flex-1"
                  >
                    <div className="absolute -top-2 -right-2 font-display font-extrabold text-6xl text-white/[0.04] pointer-events-none">
                      {s.n}
                    </div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-primary mb-2">
                      {s.duration}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">{s.desc}</p>
                  </motion.div>
                </div>
              );
            })}
          </div>
          <div className="pl-[78px] pt-10 relative z-10">
            <p className="italic text-muted-foreground text-sm">
              Most agencies take 3 months.{" "}
              <span className="text-primary not-italic font-semibold block mt-1">We ship in days.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
