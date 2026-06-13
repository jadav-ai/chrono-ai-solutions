import { motion } from "framer-motion";
import { Zap, Target, Handshake, Check, X } from "lucide-react";
import { TextReveal } from "../ui/TextReveal";

const cols = [
  { icon: Zap, t: "Deployed in days", d: "Not weeks. Not months. Your first AI system is live within 7 days guaranteed." },
  { icon: Target, t: "ROI-first thinking", d: "Every solution we build is measured by revenue impact - not vanity metrics." },
  { icon: Handshake, t: "White-glove service", d: "You get direct access to the builder - no account managers, no middlemen." },
];

const rows = [
  ["Time to deploy", "7 days", "3+ months", "6+ months"],
  ["Cost", "$$", "$$$$", "$$$$$"],
  ["24/7 availability", true, false, false],
  ["Scalability", true, false, false],
  ["AI-native", true, false, false],
];

const Cell = ({ v }: { v: any }) =>
  v === true ? <Check className="w-5 h-5 text-primary mx-auto" /> :
  v === false ? <X className="w-5 h-5 text-red-500 mx-auto" /> :
  <span>{v}</span>;

export function WhyUs() {
  return (
    <section className="relative py-28 px-6" style={{ background: "var(--surface)" }}>
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-center mb-12 md:mb-16"
        >
          Why founders <span className="text-gradient-cyan"><TextReveal delay={0.2}>choose us</TextReveal></span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {cols.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={i}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-8 text-center md:text-left"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 text-primary mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{c.t}</h3>
                <p className="text-muted-foreground">{c.d}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="glass rounded-2xl overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-white/5 border-b border-border">
                  <th className="text-left p-5 font-mono text-xs uppercase tracking-wider text-muted-foreground"></th>
                  <th className="p-5 font-bold text-primary">jadav.ai</th>
                  <th className="p-5 font-semibold text-muted-foreground">Traditional Agency</th>
                  <th className="p-5 font-semibold text-muted-foreground">Hiring In-House</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className="border-b border-border last:border-0">
                    <td className="p-5 font-medium">{r[0]}</td>
                    <td className="p-5 text-center"><Cell v={r[1]} /></td>
                    <td className="p-5 text-center text-muted-foreground"><Cell v={r[2]} /></td>
                    <td className="p-5 text-center text-muted-foreground"><Cell v={r[3]} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
