import { useState } from "react";
import { motion } from "framer-motion";
import { Slider } from "../ui/slider";
import { TextReveal } from "../ui/TextReveal";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { ArrowRight } from "lucide-react";

export function RoiCalculator() {
  const [hours, setHours] = useState([20]);
  const [rate, setRate] = useState([35]);

  // Weeks per month ~4.33
  const monthlyCost = Math.round(hours[0] * rate[0] * 4.33);

  return (
    <section className="relative py-28 px-6 bg-background">
      <div className="max-w-4xl mx-auto glass rounded-3xl p-8 md:p-12 lg:p-16 border border-white/[0.06] overflow-hidden relative">
        <div className="absolute inset-0 bg-aurora pointer-events-none opacity-50" />
        
        <div className="relative z-10 text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            <TextReveal>Calculate your cost of inaction</TextReveal>
          </h2>
          <p className="text-muted-foreground text-lg">
            How much is manual admin actually costing your business every month?
          </p>
        </div>

        <div className="relative z-10 grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Sliders */}
          <div className="space-y-10">
            <div>
              <div className="flex justify-between items-end mb-4">
                <label className="font-semibold text-foreground/90">Hours wasted per week</label>
                <span className="font-mono text-primary font-bold text-xl">{hours[0]}h</span>
              </div>
              <Slider
                value={hours}
                onValueChange={setHours}
                max={100}
                min={5}
                step={5}
                className="cursor-ew-resize"
              />
            </div>

            <div>
              <div className="flex justify-between items-end mb-4">
                <label className="font-semibold text-foreground/90">Avg. hourly rate ($)</label>
                <span className="font-mono text-primary font-bold text-xl">${rate[0]}</span>
              </div>
              <Slider
                value={rate}
                onValueChange={setRate}
                max={150}
                min={15}
                step={5}
                className="cursor-ew-resize"
              />
            </div>
          </div>

          {/* Result */}
          <div className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-8 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="relative z-10">
            <h3 className="text-sm font-mono uppercase tracking-widest text-muted-foreground mb-4">
              Monthly Value Bleed
            </h3>
            <div className="flex justify-center items-center gap-1 text-5xl md:text-6xl font-extrabold text-red-500 mb-6 drop-shadow-[0_0_15px_rgba(239,68,68,0.3)]">
              <span>$</span>
              <AnimatedCounter value={monthlyCost.toString()} className="tabular-nums" />
            </div>
            
            <a
              href="https://calendly.com/nisargj2006/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors"
            >
              Stop the bleeding <ArrowRight className="w-4 h-4" />
            </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
