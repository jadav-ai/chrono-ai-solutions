import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Bot, CalendarCheck, Globe, PhoneCall, Radio, X, ArrowUpRight } from "lucide-react";
import { TextReveal } from "../ui/TextReveal";

const CALENDLY = "https://calendly.com/nisargj2006/30min";

const services = [
  {
    icon: Bot,
    title: "AI Chatbot Agents",
    body: "24/7 intelligent assistants that qualify leads, answer questions, and book appointments - while you sleep.",
    tag: "Most popular",
    reveal: ["Lead qualification flows", "Knowledge-base trained", "Books straight to Calendly"],
    detailedBody: "Our AI Chatbots are trained on your entire knowledge base, acting as 24/7 support and sales reps. They integrate directly with your CRM and calendar, ensuring that site visitors are instantly engaged, qualified, and converted into booked appointments.",
    suitableFor: "E-commerce, Healthcare Clinics, Professional Services, and any business with high website traffic or customer inquiries.",
    span: "lg:col-span-2",
  },
  {
    icon: CalendarCheck,
    title: "AI Appointment Setters",
    body: "Never lose a warm lead. Our AI follows up, negotiates timing, and fills your calendar automatically.",
    reveal: ["Integrates with: Calendly · Cal.com · Google Calendar"],
    detailedBody: "An automated follow-up machine that contacts every new lead instantly via SMS or Email. It handles back-and-forth scheduling, negotiates times, handles objections, and ensures a high show-up rate for your calls.",
    suitableFor: "Agencies, Consultants, Real Estate Brokers, and B2B companies relying on booked discovery calls.",
    span: "lg:col-span-1",
  },
  {
    icon: PhoneCall,
    title: "AI Voice Receptionists",
    body: "Human-sounding AI that handles inbound calls, qualifies prospects, and routes to the right person.",
    reveal: ["Works 24/7 · No hold times · Multi-language ready"],
    detailedBody: "Stop missing calls after hours or when your team is busy. Our Voice AI sounds completely human, answers every inbound call instantly, qualifies the caller, routes them, or takes a message. It operates 24/7 without hold times.",
    suitableFor: "Local Service Businesses, Clinics, Real Estate Agencies, and High-Volume Call Centers.",
    span: "lg:col-span-1",
  },
  {
    icon: Radio,
    title: "Automatic Outreach",
    body: "Cold outreach on autopilot. AI personalises every message and books calls for you.",
    reveal: ["Email · LinkedIn · SMS - all unified"],
    detailedBody: "Scale your outbound pipeline infinitely. We build systems that scrape targeted leads, research their background, and send hyper-personalized cold emails and LinkedIn messages, following up systematically until a positive reply is generated.",
    suitableFor: "B2B Agencies, SaaS Companies, Marketing Firms, and High-Ticket Service Providers.",
    span: "lg:col-span-1",
  },
  {
    icon: Globe,
    title: "Award-Winning Websites",
    body: "Awwwards-calibre websites that convert. Stunning design, blazing speed, built to rank.",
    tag: "New",
    reveal: ["Lighthouse 90+ scores", "Framer Motion & GSAP animations", "SEO-optimised from day one"],
    detailedBody: "We don't just build functional sites; we build visual experiences that establish absolute authority. Leveraging modern web technologies, smooth animations, and psychological design principles, we turn visitors into raving fans.",
    suitableFor: "Premium Brands, Creative Agencies, High-End Real Estate, and Tech Startups.",
    span: "lg:col-span-1",
  },
];

function ServiceCard({
  s,
  i,
  onClick,
}: {
  s: (typeof services)[0];
  i: number;
  onClick: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const Icon = s.icon;

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setMousePos({ x: e.clientX - r.left, y: e.clientY - r.top });
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const isFeatured = s.span?.includes("col-span-2");

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.08, duration: 0.6 }}
      ref={ref}
      onMouseMove={onMove}
      onClick={onClick}
      data-cursor="view"
      className={`group relative glass rounded-2xl overflow-hidden hover:border-primary/40 transition-colors cursor-pointer ${s.span || ""} ${
        isFeatured ? "p-10 md:p-12" : "p-7 md:p-8"
      }`}
    >
      {/* Spotlight */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(500px circle at var(--mx, 50%) var(--my, 50%), rgba(34,211,238,0.1), transparent 60%)`,
        }}
      />

      {s.tag && (
        <span className="absolute top-6 right-6 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/30">
          {s.tag}
        </span>
      )}

      <div className="relative">
        <div
          className={`inline-flex items-center justify-center rounded-xl bg-primary/10 border border-primary/30 text-primary group-hover:scale-110 transition-transform ${
            isFeatured ? "w-16 h-16 mb-8" : "w-12 h-12 mb-5"
          }`}
        >
          <Icon className={isFeatured ? "w-8 h-8" : "w-6 h-6"} strokeWidth={1.5} />
        </div>

        <h3 className={`font-bold mb-3 group-hover:text-primary transition-colors ${isFeatured ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"}`}>
          {s.title}
        </h3>
        <p className={`text-muted-foreground leading-relaxed ${isFeatured ? "text-base md:text-lg mb-8 max-w-lg" : "text-sm mb-4"}`}>
          {s.body}
        </p>

        {isFeatured && (
          <div className="flex flex-wrap gap-2">
            {s.reveal.map((r, idx) => (
              <span
                key={idx}
                className="text-[11px] font-mono px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-muted-foreground"
              >
                {r}
              </span>
            ))}
          </div>
        )}

        {!isFeatured && (
          <div className="flex items-center gap-2 text-xs font-mono text-primary/70 group-hover:text-primary transition-colors">
            <span>Learn more</span>
            <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function Services() {
  const [selectedService, setSelectedService] = useState<(typeof services)[0] | null>(null);

  return (
    <section id="services" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-5">
            <TextReveal>What we build for you</TextReveal>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Five systems that pay for themselves within the first month.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {services.map((s, i) => (
            <ServiceCard key={i} s={s} i={i} onClick={() => setSelectedService(s)} />
          ))}
        </div>

        <div className="text-center mt-14">
          <a
            href={CALENDLY}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-semibold inline-flex items-center gap-2 group"
          >
            Not sure which you need? Book a free consult and we'll tell you.
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg glass rounded-3xl p-8 overflow-hidden shadow-2xl"
              style={{ background: "var(--surface)" }}
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 border border-primary/30 text-primary">
                <selectedService.icon className="w-8 h-8" strokeWidth={1.5} />
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold mb-4">{selectedService.title}</h3>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-mono text-primary uppercase tracking-wider mb-2">The Solution</h4>
                  <p className="text-foreground/90 leading-relaxed text-sm sm:text-base">
                    {selectedService.detailedBody}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-mono text-primary uppercase tracking-wider mb-2">Suitable For</h4>
                  <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                    {selectedService.suitableFor}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <a
                    href={CALENDLY}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center bg-primary text-primary-foreground py-3.5 rounded-xl font-bold hover:scale-[1.02] transition-transform glow-cyan-soft"
                  >
                    Discuss this solution
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
