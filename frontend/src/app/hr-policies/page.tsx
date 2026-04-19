import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Shield, Clock, Heart, Users, Award, FileText } from "lucide-react";

const POLICIES = [
  { icon: Shield,   title: "Code of Conduct",      cat: "Ethics",  excerpt: "Zero tolerance for discrimination. Respectful, inclusive, professional environment for all.",
    points: ["No harassment or discrimination", "Ethical AI usage", "Transparency & accountability", "Respectful communication"] },
  { icon: Clock,    title: "Work Hours",            cat: "Policy",  excerpt: "Outcome-oriented work with remote-first flexibility for everyone.",
    points: ["Core hours: 10 AM–5 PM IST", "Remote-first culture", "Flexible arrangements", "40-hour work week"] },
  { icon: Heart,    title: "Leave Policy",          cat: "Benefits", excerpt: "Generous leave provisions supporting a healthy work-life balance.",
    points: ["18 days earned leave", "12 days sick leave", "National holidays", "Maternity/Paternity leave"] },
  { icon: Users,    title: "Diversity & Inclusion", cat: "Culture", excerpt: "Equal opportunity employer committed to building diverse teams.",
    points: ["Equal opportunity hiring", "Inclusive practices", "Regular DEI training", "Diverse leadership"] },
  { icon: Award,    title: "Performance & Growth",  cat: "Career",  excerpt: "Clear growth paths, mentorship, and continuous learning opportunities.",
    points: ["Bi-annual reviews", "L&D budget", "Internal promotion preference", "1:1 mentorship program"] },
  { icon: FileText, title: "Intellectual Property", cat: "Legal",   excerpt: "Work products created during employment remain property of BrainTrain LLP.",
    points: ["IP assignment at onboarding", "Open-source guidelines", "Confidentiality obligations", "Post-employment restrictions"] },
];

export default function HRPoliciesPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-label">Workplace</div>
        <h1 className="heading-xl mb-4">HR Policies</h1>
        <p className="text-[#8892a4] mb-12 max-w-xl">Our workplace guidelines and policies defining the BrainTrain LLP culture and standards.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {POLICIES.map((p) => (
            <div key={p.title} className="card hover:border-brand-700/40 transition-colors group flex flex-col">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-brand-600/15 flex items-center justify-center shrink-0 group-hover:bg-brand-600/25 transition-colors">
                  <p.icon className="w-4 h-4 text-brand-400" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[#8892a4] uppercase tracking-widest">{p.cat}</span>
                  <h2 className="font-semibold text-white text-base" style={{fontFamily:"'Syne',sans-serif"}}>{p.title}</h2>
                </div>
              </div>
              <p className="text-sm text-[#8892a4] leading-relaxed mb-4">{p.excerpt}</p>
              <ul className="space-y-1.5 mt-auto">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-xs text-[#8892a4]">
                    <span className="text-brand-400 mt-0.5 shrink-0">›</span>{pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 card border-brand-800/30 bg-brand-950/30">
          <p className="text-sm text-[#8892a4]">
            <span className="text-white font-medium">Note:</span> Full policy documents are shared during onboarding.
            For queries contact{" "}
            <a href="mailto:hr@braintrainllp.in" className="text-brand-400 hover:underline">hr@braintrainllp.in</a>
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
