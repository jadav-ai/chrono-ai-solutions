import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { TextReveal } from "../ui/TextReveal";

const tickerItems = [
  "↑ 340% more booked calls",
  "↓ 6hrs/day saved on admin",
  "↑ 89% lead response rate",
  "3x revenue growth in 60 days",
  "Zero missed calls after AI receptionist",
];

const testimonials = [
  {
    quote: "Nisarg's team deployed a chatbot + appointment setter in 4 days. We had 12 new consultations booked in the first week.",
    name: "Rahul M.",
    role: "Healthcare Clinic Owner",
    initials: "RM",
  },
  {
    quote: "I was sceptical about AI. Now I genuinely can't imagine running my agency without the outreach system they built.",
    name: "Priya S.",
    role: "Marketing Agency Founder",
    initials: "PS",
  },
  {
    quote: "The AI receptionist handles 80% of our inbound calls. Our team finally focuses on actual work.",
    name: "James K.",
    role: "Real Estate Broker",
    initials: "JK",
  },
];



export function SocialProof() {
  const loop = [...tickerItems, ...tickerItems];


  return (
    <section id="results" className="relative py-28 px-6 overflow-hidden">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-10 md:mb-14"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold">
          <TextReveal>Results that speak</TextReveal>
        </h2>
      </motion.div>



      {/* Stats ticker */}
      <div className="relative w-screen left-1/2 -translate-x-1/2 border-y border-border py-5 mb-20 overflow-hidden bg-background">
        <div className="flex gap-12 whitespace-nowrap animate-marquee font-mono text-sm">
          {loop.map((t, i) => (
            <span key={i} className="text-muted-foreground">
              {t.split(/(\d+%?|\d+x|Zero)/).map((part, idx) =>
                /^\d|Zero/.test(part) ? (
                  <span key={idx} className="text-primary font-bold">
                    {part}
                  </span>
                ) : (
                  part
                )
              )}
              <span className="ml-12 text-primary/40">✦</span>
            </span>
          ))}
        </div>
        <style>{`
          @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
          .animate-marquee { animation: marquee 40s linear infinite; }
        `}</style>
      </div>

      {/* Testimonials */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-5">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="group glass rounded-2xl p-8 flex flex-col hover:border-primary/30 transition-colors"
          >
            <div className="flex gap-1 mb-5">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-foreground/85 leading-relaxed mb-6 flex-1 text-[15px]">"{t.quote}"</p>
            <div className="flex items-center gap-3 pt-5 border-t border-border">
              <div className="w-11 h-11 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center font-mono font-bold text-primary text-sm">
                {t.initials}
              </div>
              <div>
                <div className="font-semibold text-sm">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
