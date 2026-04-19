import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Eye, Target, Users, Code2, Brain, Rocket } from "lucide-react";

export const metadata: Metadata = { title: "About Us" };

const TEAM_STRUCTURE = [
  { role: "Platform Architect",    desc: "Vision & technical decisions" },
  { role: "Backend Engineers (2)", desc: "Java Spring Boot APIs" },
  { role: "Frontend Engineers",    desc: "Next.js UI components" },
  { role: "DevOps Engineer",       desc: "Docker, CI/CD, deployment" },
  { role: "AI Engineer",           desc: "OpenAI integration & workflows" },
  { role: "QA Engineer",           desc: "Testing & quality assurance" },
];

const PHASES = [
  { phase: "Phase 1", timeline: "Weeks 1–6",   title: "Foundation",  color: "text-brand-400", border: "border-brand-800/40",
    items: ["Auth system (JWT)", "API Gateway", "Spring Boot boilerplate", "PostgreSQL + ORM", "CI/CD pipeline", "Admin dashboard"] },
  { phase: "Phase 2", timeline: "Weeks 7–12",  title: "Enhancement", color: "text-orange-400", border: "border-orange-800/40",
    items: ["Multi-tenant system", "Feature flags", "Razorpay payments", "Analytics", "Search", "File storage"] },
  { phase: "Phase 3", timeline: "Weeks 13–20", title: "AI Power",    color: "text-purple-400", border: "border-purple-800/40",
    items: ["LLM integration (OpenAI)", "Prompt management", "AI workflows", "Recommendation engine"] },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="section-label">Company Profile</div>
          <h1 className="heading-xl mb-4">About BrainTrain LLP</h1>
          <p className="text-[#8892a4] text-lg leading-relaxed">
            BrainTrain LLP is India's AI innovation holding company — the parent organization
            behind the BrainzTalks ecosystem. We operate at the intersection of AI education,
            consulting, product incubation, and research.
          </p>
        </div>

        {/* Vision & Mission */}
        <div id="vision" className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="card border-brand-800/40 bg-gradient-to-br from-brand-950 to-[#161b27]">
            <Eye className="w-8 h-8 text-brand-400 mb-4" />
            <h2 className="heading-md mb-3">Our Vision</h2>
            <p className="text-[#8892a4] text-sm leading-relaxed">
              To become India's leading AI innovation holding company — nurturing talent,
              incubating transformative products, and powering enterprise AI adoption at scale.
            </p>
          </div>
          <div className="card border-orange-800/40 bg-gradient-to-br from-orange-950/30 to-[#161b27]">
            <Target className="w-8 h-8 text-accent-400 mb-4" />
            <h2 className="heading-md mb-3">Our Mission</h2>
            <p className="text-[#8892a4] text-sm leading-relaxed">
              To democratize AI in India by training the next generation of AI professionals,
              building accessible AI tools, and partnering with industries to implement intelligent automation.
            </p>
          </div>
        </div>

        {/* Key Principle */}
        <div className="card border-brand-800/40 bg-gradient-to-br from-brand-950/50 to-[#161b27] mb-16">
          <div className="flex items-start gap-4">
            <Brain className="w-8 h-8 text-brand-400 shrink-0 mt-1" />
            <div>
              <h2 className="heading-md mb-3">Key Success Principle</h2>
              <p className="text-[#8892a4] text-sm leading-relaxed mb-3">
                We do not measure success by the number of apps built.
              </p>
              <p className="text-white font-semibold text-sm">
                We measure success by the number of reusable modules created.
              </p>
              <p className="text-[#8892a4] text-sm mt-2">
                Each MVP should contribute to platform growth. Follow the iterative cycle:
                <span className="text-brand-400 font-mono ml-2">Build → Use → Improve → Standardize</span>
              </p>
            </div>
          </div>
        </div>

        {/* MVP Factory Phases */}
        <div className="mb-16">
          <div className="section-label">Roadmap</div>
          <h2 className="heading-lg mb-8">MVP Factory Phases</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PHASES.map((p) => (
              <div key={p.phase} className={`card border ${p.border} flex flex-col`}>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-mono font-bold ${p.color}`}>{p.phase}</span>
                  <span className="text-xs text-[#8892a4] font-mono">{p.timeline}</span>
                </div>
                <h3 className="font-bold text-white text-lg mb-4" style={{fontFamily:"'Syne',sans-serif"}}>{p.title}</h3>
                <ul className="space-y-2 flex-1">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-[#8892a4]">
                      <span className={p.color}>›</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Team Structure */}
        <div id="team">
          <div className="section-label">Team</div>
          <h2 className="heading-lg mb-8">Team Structure</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TEAM_STRUCTURE.map((m) => (
              <div key={m.role} className="card hover:border-brand-700/60 transition-colors group flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-600/20 flex items-center justify-center shrink-0 group-hover:bg-brand-600/30 transition-colors">
                  <Users className="w-5 h-5 text-brand-400" />
                </div>
                <div>
                  <div className="font-semibold text-white text-sm" style={{fontFamily:"'Syne',sans-serif"}}>{m.role}</div>
                  <div className="text-xs text-[#8892a4]">{m.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-16 card">
          <div className="flex items-center gap-3 mb-6">
            <Code2 className="w-6 h-6 text-brand-400" />
            <h2 className="heading-md">Mandatory Tech Stack</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
            {[
              { label: "Backend",    value: "Java Spring Boot" },
              { label: "Frontend",   value: "Next.js App Router" },
              { label: "Database",   value: "PostgreSQL" },
              { label: "Deployment", value: "DigitalOcean + Vercel" },
              { label: "AI",         value: "OpenAI APIs" },
              { label: "Payments",   value: "Razorpay" },
              { label: "Auth",       value: "JWT + Spring Security" },
              { label: "DevOps",     value: "Docker + GitHub Actions" },
              { label: "Hosting",    value: "DigitalOcean VPS" },
              { label: "Notify",     value: "Email / SMS" },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-xs text-[#8892a4] font-mono mb-1">{item.label}</div>
                <div className="text-white font-medium">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
