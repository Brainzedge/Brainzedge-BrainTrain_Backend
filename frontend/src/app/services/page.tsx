import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { Brain, Users, Rocket, BarChart3, CheckCircle, ArrowRight } from "lucide-react";

const SERVICES = [
  { id: "ai-strategy", icon: Brain, title: "AI Strategy Consulting", tagline: "Define your AI roadmap",
    desc: "End-to-end AI adoption roadmap — from assessment to full deployment.", accent: "text-brand-400",
    border: "border-brand-800/40", bg: "from-brand-950",
    features: ["AI readiness assessment", "Use-case prioritization", "Technology stack selection", "ROI modeling", "Change management", "Vendor evaluation"] },
  { id: "training", icon: Users, title: "Training & Upskilling", tagline: "Build your AI workforce",
    desc: "Industry-aligned AI training programs for professionals, students, and enterprises.", accent: "text-orange-400",
    border: "border-orange-800/40", bg: "from-orange-950/30",
    features: ["Corporate AI workshops", "Certification programs", "Student internships", "AI lab sessions", "Custom curriculum", "Placement support"] },
  { id: "incubation", icon: Rocket, title: "MVP Incubation", tagline: "From idea to product",
    desc: "Validate and build AI-powered MVPs using Java Spring Boot + Next.js in days.", accent: "text-emerald-400",
    border: "border-emerald-800/40", bg: "from-emerald-950/30",
    features: ["Idea validation", "Rapid MVP development", "Technical co-founding", "Go-to-market strategy", "Investor readiness", "Ecosystem access"] },
  { id: "research", icon: BarChart3, title: "Research & Development", tagline: "Push the frontier",
    desc: "Applied AI research with academic institutions and industries.", accent: "text-purple-400",
    border: "border-purple-800/40", bg: "from-purple-950/30",
    features: ["Industrial AI research", "Academic collaborations", "White papers", "Technology experiments", "Open-source contributions", "Grant support"] },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-label">What We Offer</div>
        <h1 className="heading-xl mb-4">Corporate Services</h1>
        <p className="text-[#8892a4] max-w-2xl mb-16">End-to-end AI capabilities for enterprises, institutions, and startups across India.</p>
        <div className="space-y-8">
          {SERVICES.map((s) => (
            <div key={s.id} id={s.id} className={`card bg-gradient-to-br ${s.bg} to-[#161b27] border ${s.border} grid grid-cols-1 lg:grid-cols-2 gap-8`}>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                    <s.icon className={`w-5 h-5 ${s.accent}`} />
                  </div>
                  <div>
                    <p className={`text-xs font-mono ${s.accent}`}>{s.tagline}</p>
                    <h2 className="font-bold text-white text-xl" style={{fontFamily:"'Syne',sans-serif"}}>{s.title}</h2>
                  </div>
                </div>
                <p className="text-[#8892a4] text-sm leading-relaxed mb-6">{s.desc}</p>
                <Link href="/contact" className="btn-primary text-xs py-2 px-4">
                  Enquire Now <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
              <div>
                <h3 className="text-xs font-mono text-[#8892a4] mb-3 uppercase tracking-widest">What's Included</h3>
                <ul className="space-y-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-[#8892a4]">
                      <CheckCircle className={`w-3.5 h-3.5 ${s.accent} shrink-0`} />{f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
