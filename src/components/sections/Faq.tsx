import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  { q: "How fast can you actually deploy?",
    a: "First working prototype in 48 hours. Full system live within 7 days. We've never missed a deadline." },
  { q: "What if AI doesn't work for my specific business?",
    a: "We offer a free audit first. If we don't see a clear ROI path for you, we'll tell you honestly — we only take on projects we know we can win." },
  { q: "Do I need any technical knowledge?",
    a: "Zero. We handle everything from strategy to deployment to maintenance. You just watch the results come in." },
  { q: "How much does it cost?",
    a: "Every engagement is custom-scoped. Book a free call and we'll give you a transparent quote within 24 hours." },
  { q: "What industries do you work with?",
    a: "Healthcare, real estate, e-commerce, professional services, agencies, SaaS — if your business has repetitive processes, we can automate them." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.h2
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-center mb-10 md:mb-16"
        >
          Your questions, <span className="text-gradient-cyan">answered</span>
        </motion.h2>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={i}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-white/[0.02] transition-colors"
                >
                  <span className="font-semibold text-base md:text-lg pr-6">{f.q}</span>
                  <Plus className={`w-5 h-5 text-primary shrink-0 transition-transform ${isOpen ? "rotate-45" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-muted-foreground leading-relaxed">{f.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
