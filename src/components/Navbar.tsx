import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Results", href: "#results" },
];

const CALENDLY = "https://calendly.com/nisargj2006/30min";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.1, duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div
        className={`transition-all duration-500 ease-out ${
          scrolled
            ? "mx-4 mt-3 rounded-2xl backdrop-blur-2xl bg-background/60 border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
            : "mx-0 mt-0 bg-transparent"
        }`}
      >
        <div
          className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-500 ${
            scrolled ? "px-5 py-3" : "px-6 py-5"
          }`}
        >
          <a href="#home" className="flex items-center">
            <Logo 
              className={`transition-all duration-500 ${scrolled ? "h-6" : "h-8"}`}
              textClassName={scrolled ? "text-lg md:text-xl" : "text-xl md:text-2xl"}
            />
          </a>
          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative text-sm text-muted-foreground hover:text-foreground transition-colors px-4 py-2 rounded-lg hover:bg-white/[0.04]"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href={CALENDLY}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden md:inline-flex items-center gap-2 bg-primary text-primary-foreground rounded-full text-sm font-bold hover:scale-105 transition-all glow-cyan-soft ${
              scrolled ? "px-4 py-2 text-xs" : "px-5 py-2.5"
            }`}
          >
            Book a call →
          </a>
          <button
            className="md:hidden text-foreground p-2 rounded-lg hover:bg-white/[0.04]"
            onClick={() => setOpen(!open)}
            aria-label="menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden mx-4 mt-1 rounded-2xl bg-background/95 backdrop-blur-xl border border-white/[0.08]"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-foreground text-lg"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={CALENDLY}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-primary-foreground px-5 py-3 rounded-full text-sm font-bold text-center mt-2"
              >
                Book a call →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
