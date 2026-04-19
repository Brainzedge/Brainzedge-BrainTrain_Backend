import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ExternalLink, Shield, Globe } from "lucide-react";

// All 8 portals from PDF Section 5 & 6
const PORTALS = [
  { subdomain: "learn",        name: "AI Training Platform",      category: "TRAINING",    color: "text-brand-400",   border: "border-brand-800/40",
    desc: "AI courses, lab sessions, industry training, skill certification and student internships.",
    features: ["AI courses", "AI lab sessions", "Industry training", "Skill certification", "Student internships"] },
  { subdomain: "marketplace",  name: "AI Marketplace",            category: "MARKETPLACE", color: "text-orange-400",  border: "border-orange-800/40",
    desc: "AI tools, automation services, digital products, AI APIs and model libraries.",
    features: ["AI tools", "Automation services", "AI APIs", "Model libraries", "Digital products"] },
  { subdomain: "mvp",          name: "MVP Incubator Platform",    category: "INCUBATOR",   color: "text-emerald-400", border: "border-emerald-800/40",
    desc: "Test early-stage business ideas. Successful MVPs may become independent platforms.",
    features: ["livestock", "agriculture", "homefoods", "kirana", "cosmetology", "healthcare"] },
  { subdomain: "consult",      name: "AI Consulting Platform",    category: "CONSULTING",  color: "text-purple-400",  border: "border-purple-800/40",
    desc: "AI strategy, automation consulting, enterprise AI solutions and adoption roadmaps.",
    features: ["AI strategy", "Automation consulting", "Enterprise AI", "AI adoption roadmap"] },
  { subdomain: "hackathon",    name: "Hackathon & Talent",        category: "HACKATHON",   color: "text-yellow-400",  border: "border-yellow-800/40",
    desc: "Hackathons, student competitions, internship opportunities, and skill repository.",
    features: ["Hackathons", "Student competitions", "Internships", "Skill repository", "Research collaboration"] },
  { subdomain: "tools",        name: "AI Tools Platform",         category: "TOOLS",       color: "text-cyan-400",    border: "border-cyan-800/40",
    desc: "AI utilities, automation tools, developer APIs, AI assistants and micro SaaS tools.",
    features: ["AI utilities", "Automation tools", "Developer APIs", "AI assistants", "Micro SaaS"] },
  { subdomain: "research",     name: "Research & Development",    category: "RESEARCH",    color: "text-pink-400",    border: "border-pink-800/40",
    desc: "Industrial AI research, academic collaborations, white papers and technology experiments.",
    features: ["Industrial AI research", "Academic collaborations", "White papers", "Technology experiments"] },
  { subdomain: "aatmanirbhar", name: "AI Awareness Initiative",   category: "AWARENESS",   color: "text-green-400",   border: "border-green-800/40",
    desc: "AI awareness programs, digital literacy, government collaborations and community training.",
    features: ["AI awareness", "Digital literacy", "Government collaborations", "Community training"] },
];

const SSO_INFO = {
  domain: "auth.brainztalks.com",
  desc: "Single Sign-On — user logs in once and can access all portals without logging in again.",
  portals: ["AI training", "marketplace", "hackathons", "consulting services"],
};

const GATEWAY_INFO = {
  domain: "api.brainztalks.com",
  benefits: ["Central security", "Logging", "Rate limiting", "API management"],
  routes: ["training service", "marketplace service", "consulting service", "auth service"],
};

export default function EcosystemPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="section-label">Innovation Ecosystem</div>
        <h1 className="heading-xl mb-4">BrainzTalks Ecosystem</h1>
        <p className="text-[#8892a4] max-w-2xl mb-4 leading-relaxed">
          Eight modular portals under one AI ecosystem — each independently scalable with its own backend service.
          All connected via SSO and the central API Gateway.
        </p>
        <p className="text-xs font-mono text-[#8892a4] mb-12">
          Source: BrainTrain Platform Architecture & Development Document (Sections 5, 6, 8, 10)
        </p>

        {/* SSO Info from PDF Section 8 */}
        <div className="card border-brand-800/40 bg-gradient-to-br from-brand-950/50 to-[#161b27] mb-8">
          <div className="flex items-start gap-4">
            <Shield className="w-6 h-6 text-brand-400 shrink-0 mt-1" />
            <div>
              <p className="text-xs font-mono text-brand-400 mb-1">PDF Section 8 — SSO Authentication</p>
              <h2 className="font-bold text-white text-lg mb-2" style={{fontFamily:"'Syne',sans-serif"}}>
                {SSO_INFO.domain}
              </h2>
              <p className="text-sm text-[#8892a4] mb-3">{SSO_INFO.desc}</p>
              <div className="flex flex-wrap gap-2">
                {SSO_INFO.portals.map((p) => (
                  <span key={p} className="text-xs font-mono text-brand-400 bg-brand-950 border border-brand-900 px-2 py-0.5 rounded-full">{p}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* API Gateway from PDF Section 10 */}
        <div className="card border-purple-800/40 bg-gradient-to-br from-purple-950/30 to-[#161b27] mb-12">
          <div className="flex items-start gap-4">
            <Globe className="w-6 h-6 text-purple-400 shrink-0 mt-1" />
            <div className="flex-1">
              <p className="text-xs font-mono text-purple-400 mb-1">PDF Section 10 — API Gateway</p>
              <h2 className="font-bold text-white text-lg mb-2" style={{fontFamily:"'Syne',sans-serif"}}>
                {GATEWAY_INFO.domain}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-[#8892a4] font-mono mb-2">BENEFITS</p>
                  {GATEWAY_INFO.benefits.map((b) => (
                    <p key={b} className="text-sm text-[#8892a4]">› {b}</p>
                  ))}
                </div>
                <div>
                  <p className="text-xs text-[#8892a4] font-mono mb-2">ROUTES TO</p>
                  {GATEWAY_INFO.routes.map((r) => (
                    <p key={r} className="text-sm text-[#8892a4]">› {r}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 8 Portals from PDF Section 5 & 6 */}
        <h2 className="heading-lg mb-8">8 Ecosystem Portals</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PORTALS.map((portal) => (
            <div key={portal.subdomain}
              className={`card border ${portal.border} hover:bg-[#1a2036] transition-all duration-300 group`}>
              <div className="flex items-start justify-between mb-3">
                <span className={`text-xs font-mono font-bold ${portal.color}`}>{portal.category}</span>
                <a href={`https://${portal.subdomain}.brainztalks.com`} target="_blank" rel="noopener noreferrer"
                  className="text-[#8892a4] hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
              <h3 className="font-bold text-white text-lg mb-1" style={{fontFamily:"'Syne',sans-serif"}}>{portal.name}</h3>
              <p className={`text-xs font-mono mb-3 ${portal.color}`}>{portal.subdomain}.brainztalks.com</p>
              <p className="text-sm text-[#8892a4] mb-4 leading-relaxed">{portal.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {portal.features.map((f) => (
                  <span key={f} className="text-[10px] font-mono text-[#8892a4] bg-white/5 px-2 py-0.5 rounded-full border border-[#1e2535]">{f}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
