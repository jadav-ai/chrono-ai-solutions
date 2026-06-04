import { Linkedin, Twitter, Instagram } from "lucide-react";
import { Logo } from "../Logo";

const CALENDLY = "https://calendly.com/nisargj2006/30min";

export function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
          <Logo className="h-7" />
          <nav className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <a href="#home" className="hover:text-foreground">Home</a>
            <a href="#services" className="hover:text-foreground">Services</a>
            <a href="#process" className="hover:text-foreground">Process</a>
            <a href="#results" className="hover:text-foreground">Results</a>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="hover:text-primary">Book a Call</a>
          </nav>
          <div className="flex items-center gap-3">
            {[Linkedin, Twitter, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="pt-6 border-t border-border text-center text-xs text-muted-foreground font-mono">
          © 2025 jadav.ai — AI automation, deployed in days.
        </div>
      </div>
    </footer>
  );
}
