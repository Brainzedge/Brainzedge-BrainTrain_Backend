import Link from "next/link";
import { Brain, Mail, MapPin, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0a0d14] border-t border-[#1e2535] mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 w-fit">
              <div className="w-9 h-9 rounded-lg bg-brand-600 flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-bold text-white tracking-wide" style={{fontFamily:"'Syne',sans-serif"}}>BrainTrain LLP</div>
                <div className="text-[10px] text-brand-400 tracking-widest font-mono">AI INNOVATION COMPANY</div>
              </div>
            </Link>
            <p className="text-sm text-[#8892a4] leading-relaxed mb-4">
              Building India's AI innovation ecosystem through training, consulting, and incubation.
            </p>
            <div className="space-y-2 text-sm text-[#8892a4]">
              <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-brand-400" /><a href="mailto:hello@braintrainllp.in" className="hover:text-white">hello@braintrainllp.in</a></div>
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-brand-400" /><span>India</span></div>
            </div>
          </div>

          {[
            { title: "Company", links: [
              { label: "About", href: "/about" }, { label: "Services", href: "/services" },
              { label: "Products", href: "/products" }, { label: "Careers", href: "/careers" },
              { label: "HR Policies", href: "/hr-policies" },
            ]},
            { title: "MVP Lab", links: [
              { label: "Projects", href: "/mvp/projects" }, { label: "Module Library", href: "/mvp/modules" },
              { label: "Hackathons", href: "/mvp/hackathons" }, { label: "Teams", href: "/mvp/teams" },
            ]},
            { title: "Ecosystem", links: [
              { label: "BrainzTalks", href: "https://brainztalks.com", ext: true },
              { label: "AI Training", href: "https://learn.brainztalks.com", ext: true },
              { label: "Marketplace", href: "https://marketplace.brainztalks.com", ext: true },
              { label: "Consulting", href: "https://consult.brainztalks.com", ext: true },
            ]},
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-white text-sm mb-4" style={{fontFamily:"'Syne',sans-serif"}}>{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {"ext" in l && l.ext ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer"
                        className="text-sm text-[#8892a4] hover:text-brand-400 transition-colors flex items-center gap-1">
                        {l.label} <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <Link href={l.href} className="text-sm text-[#8892a4] hover:text-white transition-colors">{l.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-[#1e2535] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8892a4]">
          <span>© {new Date().getFullYear()} BrainTrain LLP. All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms"   className="hover:text-white">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
