import { motion } from "framer-motion";
import { Instagram, ArrowUpRight } from "lucide-react";
import { Logo } from "../Logo";

const CALENDLY = "https://calendly.com/nisargj2006/30min";

const footerLinks = [
  {
    title: "Navigation",
    links: [
      { label: "Home", href: "#home" },
      { label: "Services", href: "#services" },
      { label: "Process", href: "#process" },
      { label: "Results", href: "#results" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "AI Chatbots", href: "#services" },
      { label: "Voice Agents", href: "#services" },
      { label: "Appointment Setters", href: "#services" },
      { label: "Outreach Systems", href: "#services" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Book a Call", href: CALENDLY, external: true },
      { label: "Instagram", href: "https://www.instagram.com/jadav_ai/", external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-background">
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
      >
        {/* Large typography CTA */}
        <div className="border-t border-border pt-20 pb-16 px-6">
          <div className="max-w-7xl mx-auto text-center mb-16">
            <h2
              className="font-display font-extrabold leading-[1.05] text-foreground mb-8"
              style={{ fontSize: "clamp(2rem, 5vw, 5rem)" }}
            >
              Let's build something{" "}
              <span className="text-gradient-cyan">extraordinary.</span>
            </h2>
            <a
              href={CALENDLY}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all glow-cyan group"
            >
              Start a conversation
              <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform" />
            </a>
          </div>

          {/* Footer grid */}
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
            <div className="col-span-2 md:col-span-1">
              <Logo className="h-7 mb-4" />
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                AI automation agency. We build systems that save you time and make you money.
              </p>
              <div className="flex items-center gap-2 mt-6">
                {[Instagram].map((Icon, i) => (
                  <a
                    key={i}
                    href="https://www.instagram.com/jadav_ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {footerLinks.map((group, i) => (
              <div key={i}>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-5">
                  {group.title}
                </h4>
                <ul className="space-y-3">
                  {group.links.map((link, j) => (
                    <li key={j}>
                      <a
                        href={link.href}
                        target={(link as any).external ? "_blank" : undefined}
                        rel={(link as any).external ? "noopener noreferrer" : undefined}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
                      >
                        {link.label}
                        {(link as any).external && <ArrowUpRight className="w-3 h-3" />}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border py-6 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-xs text-muted-foreground font-mono">
              © 2026 jadav.ai - AI automation, deployed in days.
            </div>
            <div className="text-xs text-muted-foreground font-mono flex items-center gap-4">
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <span>Built with ♥</span>
            </div>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
