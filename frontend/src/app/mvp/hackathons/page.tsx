"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Trophy, Calendar, Users, Loader2, ArrowRight } from "lucide-react";
import { hackathonsApi } from "@/lib/api";

interface Hackathon {
  id: string; title: string; description: string;
  theme: string; prizePool: string; maxTeams: number; teamSize: number;
  startDate: string; endDate: string; reviewEndDate: string;
  registrationDeadline: string; status: string; registrationOpen: boolean;
}

const STATUS_BADGE: Record<string, string> = {
  UPCOMING: "text-yellow-400 bg-yellow-900/30 border-yellow-700",
  REGISTRATION_OPEN: "text-green-400 bg-green-900/30 border-green-700",
  ACTIVE: "text-brand-400 bg-brand-900/30 border-brand-700",
  REVIEW: "text-orange-400 bg-orange-900/30 border-orange-700",
  COMPLETED: "text-gray-400 bg-gray-900/30 border-gray-700",
};

export default function HackathonsPage() {
  const [hackathons, setHackathons] = useState<Hackathon[]>([]);
  const [loading, setLoading]       = useState(true);

  useEffect(() => {
    hackathonsApi.listPublic()
      .then((r) => setHackathons(r.data.data || []))
      .catch(() => setHackathons([]))
      .finally(() => setLoading(false));
  }, []);

  const fmt = (d: string) => d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "TBD";

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-label">7-Day Sprints</div>
        <h1 className="heading-xl mb-4">Hackathons</h1>
        <p className="text-[#8892a4] max-w-2xl mb-4">
          Each hackathon follows a 7-day sprint + 2-day review structure with teams of 5–8 people.
          Evaluation is based on reusability, architecture, and implementation — not just UI.
        </p>

        {/* Structure info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {[
            { icon: Calendar, label: "Sprint Duration",  value: "7 Days" },
            { icon: Calendar, label: "Review Period",    value: "2 Days" },
            { icon: Users,    label: "Team Size",        value: "5–8 Members" },
          ].map((item) => (
            <div key={item.label} className="card flex items-center gap-4">
              <div className="w-9 h-9 rounded-lg bg-brand-600/20 flex items-center justify-center shrink-0">
                <item.icon className="w-4 h-4 text-brand-400" />
              </div>
              <div>
                <div className="text-xs text-[#8892a4]">{item.label}</div>
                <div className="font-semibold text-white text-sm" style={{fontFamily:"'Syne',sans-serif"}}>{item.value}</div>
              </div>
            </div>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center gap-2 text-[#8892a4]"><Loader2 className="w-4 h-4 animate-spin" />Loading hackathons…</div>
        ) : hackathons.length === 0 ? (
          <div className="card text-center py-16 text-[#8892a4]">
            <Trophy className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>No active hackathons. Check back soon!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {hackathons.map((h) => (
              <div key={h.id} className="card hover:border-brand-700/60 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`text-xs font-mono px-2 py-0.5 rounded-full border ${STATUS_BADGE[h.status] || ""}`}>
                        {h.status.replace("_", " ")}
                      </span>
                      {h.registrationOpen && (
                        <span className="text-xs font-mono text-green-400">● Registration Open</span>
                      )}
                    </div>
                    <h2 className="font-bold text-xl text-white mb-2" style={{fontFamily:"'Syne',sans-serif"}}>{h.title}</h2>
                    {h.theme && <p className="text-xs text-brand-400 font-mono mb-2">Theme: {h.theme}</p>}
                    {h.description && <p className="text-sm text-[#8892a4] leading-relaxed mb-4">{h.description}</p>}
                    <div className="flex flex-wrap gap-4 text-xs text-[#8892a4]">
                      <span>📅 Start: {fmt(h.startDate)}</span>
                      <span>🏁 End: {fmt(h.endDate)}</span>
                      {h.registrationDeadline && <span>⏰ Register by: {fmt(h.registrationDeadline)}</span>}
                      {h.maxTeams && <span>👥 Max teams: {h.maxTeams}</span>}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-3 shrink-0">
                    {h.prizePool && (
                      <div className="card bg-brand-950/50 border-brand-800/40 text-center px-4 py-3">
                        <div className="text-xs text-[#8892a4] mb-1">Prize Pool</div>
                        <div className="font-bold text-brand-400 text-lg" style={{fontFamily:"'Syne',sans-serif"}}>{h.prizePool}</div>
                      </div>
                    )}
                    {h.registrationOpen && (
                      <button className="btn-primary text-sm">
                        Register Now <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Mandatory Deliverables */}
                <div className="mt-6 pt-6 border-t border-[#1e2535]">
                  <p className="text-xs text-[#8892a4] font-mono uppercase tracking-widest mb-3">Mandatory Deliverables</p>
                  <div className="flex flex-wrap gap-2">
                    {["Live Deployed MVP", "GitHub Repository", "Architecture Diagram", "Tool Usage Report", "Pain Points Report"].map((d) => (
                      <span key={d} className="text-xs font-mono text-[#8892a4] bg-white/5 px-2 py-1 rounded border border-[#1e2535]">{d}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
