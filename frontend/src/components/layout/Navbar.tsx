"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Brain, ExternalLink } from "lucide-react";

const NAV = [
  { label: "About",    href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "MVP Lab",  href: "/mvp/projects" },
  { label: "Careers",  href: "/careers" },
  { label: "News",     href: "/news" },
  { label: "Contact",  href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-[#0f1117]/90 backdrop-blur-md border-b border-[#1e2535]" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center group-hover:bg-brand-500 transition-colors">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-sm text-white tracking-wide" style={{fontFamily:"'Syne',sans-serif"}}>BrainTrain</span>
              <span className="text-[10px] text-brand-400 tracking-widest font-mono">LLP</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {NAV.map((l) => (
              <Link key={l.href} href={l.href}
                className="px-3 py-2 text-sm text-[#8892a4] hover:text-white rounded-lg hover:bg-white/5 transition-all">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a href="https://brainztalks.com" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-brand-400 hover:text-brand-300 font-mono transition-colors">
              BrainzTalks <ExternalLink className="w-3 h-3" />
            </a>
            <Link href="/contact" className="btn-primary text-xs py-2 px-4">Get in Touch</Link>
          </div>

          <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-lg text-[#8892a4] hover:text-white hover:bg-white/5">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-[#161b27] border-b border-[#1e2535] px-4 pb-4">
          {NAV.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="block py-3 text-sm text-[#8892a4] hover:text-white border-b border-[#1e2535] last:border-0 transition-colors">
              {l.label}
            </Link>
          ))}
          <div className="pt-3">
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary text-xs py-2 px-4">
              Get in Touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
