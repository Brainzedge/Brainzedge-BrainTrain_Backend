import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { ArrowRight, Brain, Zap, Users, Rocket, BarChart3, Globe, ExternalLink, ChevronRight } from "lucide-react";

const STATS = [
  { value: "500+", label: "AI Professionals Trained" },
  { value: "50+",  label: "Enterprise Clients" },
  { value: "12",   label: "Active MVPs" },
  { value: "8",    label: "Ecosystem Portals" },
];

const SERVICES = [
  { icon: Brain,    title: "AI Strategy",   desc: "End-to-end AI adoption roadmap for enterprises.",        color: "from-brand-600/20 to-brand-900/5", border: "border-brand-800/40" },
  { icon: Users,    title: "Training",      desc: "Industry-focused AI training and certifications.",       color: "from-orange-600/20 to-orange-900/5", border: "border-orange-800/40" },
  { icon: Rocket,   title: "MVP Incubation",desc: "From idea to deployed product in days, not months.",    color: "from-emerald-600/20 to-emerald-900/5", border: "border-emerald-800/40" },
  { icon: BarChart3,title: "R&D",           desc: "Applied AI research, white papers, and experiments.",   color: "from-purple-600/20 to-purple-900/5", border: "border-purple-800/40" },
];

const MVP_SCENARIOS = [
  "AI Resume + Job Matching", "Telemedicine / Symptom Checker",
  "Marketplace System", "SaaS Subscription Tool", "Automation Workflow Tool",
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center dot-grid pt-16">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-accent-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-4xl">
            <div className="section-label"><Zap className="w-3 h-3" />India's AI Innovation Holding Company</div>
            <h1 className="heading-xl mb-6">
              Building the Future<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-accent-500">
                of AI in India
              </span>
            </h1>
            <p className="text-lg text-[#8892a4] max-w-2xl mb-10 leading-relaxed">
              BrainTrain LLP powers the BrainzTalks AI ecosystem — training talent, consulting enterprises,
              incubating MVPs with Java Spring Boot, and conducting cutting-edge AI research.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/mvp/projects" className="btn-primary">
                Explore MVP Lab <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/about" className="btn-outline">Learn More</Link>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="card text-center hover:border-brand-800/60 transition-colors">
                <div className="font-bold text-3xl text-white mb-1" style={{fontFamily:"'Syne',sans-serif"}}>{s.value}</div>
                <div className="text-xs text-[#8892a4]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="section-label mx-auto">What We Do</div>
          <h2 className="heading-lg">Corporate Services</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s) => (
            <div key={s.title} className={`card bg-gradient-to-br ${s.color} border ${s.border} hover:scale-[1.02] transition-all duration-300 group`}>
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-4 group-hover:bg-white/10 transition-colors">
                <s.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-white text-base mb-2" style={{fontFamily:"'Syne',sans-serif"}}>{s.title}</h3>
              <p className="text-sm text-[#8892a4] leading-relaxed">{s.desc}</p>
              <Link href="/services" className="mt-4 text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1 font-mono">
                Learn more <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* MVP Factory Section */}
      <section className="py-24 bg-[#0a0d14] border-y border-[#1e2535]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="section-label">MVP Factory</div>
              <h2 className="heading-lg mb-4">Build MVPs That Generate Reusable Modules</h2>
              <p className="text-[#8892a4] mb-6 leading-relaxed">
                Our MVP Factory follows a unique philosophy — every product built extracts reusable components
                that reduce development time from weeks to days. Built on Java Spring Boot + Next.js.
              </p>
              <div className="space-y-2 mb-8">
                {["7-Day Sprint Hackathons", "Reusable Module Library", "5 MVP Scenarios", "Full Stack Java + Next.js"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-[#8892a4]">
                    <span className="text-brand-400">›</span> {item}
                  </div>
                ))}
              </div>
              <Link href="/mvp/projects" className="btn-primary">
                Explore MVP Lab <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-mono text-[#8892a4] uppercase tracking-widest mb-4">MVP Scenarios</p>
              {MVP_SCENARIOS.map((s) => (
                <div key={s} className="card hover:border-brand-700/60 transition-colors flex items-center justify-between group">
                  <span className="text-sm text-[#8892a4] group-hover:text-white transition-colors">{s}</span>
                  <ChevronRight className="w-4 h-4 text-brand-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="section-label mx-auto">Tech Stack</div>
          <h2 className="heading-lg">Built on Production-Grade Technology</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Java Spring Boot", desc: "Backend APIs", color: "text-orange-400" },
            { name: "Next.js 14",       desc: "Frontend",     color: "text-white" },
            { name: "PostgreSQL",       desc: "Database",     color: "text-blue-400" },
            { name: "Docker",           desc: "DevOps",       color: "text-cyan-400" },
            { name: "JWT + Spring Security", desc: "Auth",   color: "text-green-400" },
            { name: "OpenAI APIs",      desc: "AI Layer",     color: "text-purple-400" },
            { name: "Razorpay",         desc: "Payments",     color: "text-brand-400" },
            { name: "GitHub Actions",   desc: "CI/CD",        color: "text-gray-400" },
          ].map((t) => (
            <div key={t.name} className="card hover:border-brand-700/40 transition-colors">
              <div className={`font-semibold text-sm mb-1 ${t.color}`} style={{fontFamily:"'Syne',sans-serif"}}>{t.name}</div>
              <div className="text-xs text-[#8892a4]">{t.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="card max-w-3xl mx-auto bg-gradient-to-br from-brand-950 to-[#161b27] border-brand-800/40">
          <Globe className="w-10 h-10 text-brand-400 mx-auto mb-4" />
          <h2 className="heading-lg mb-4">Ready to Build?</h2>
          <p className="text-[#8892a4] text-sm max-w-xl mx-auto mb-8">
            Join our MVP Factory, participate in hackathons, and contribute reusable modules to the ecosystem.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/mvp/hackathons" className="btn-primary"><Rocket className="w-4 h-4" /> Join Hackathon</Link>
            <Link href="/contact" className="btn-outline">Partner With Us</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
