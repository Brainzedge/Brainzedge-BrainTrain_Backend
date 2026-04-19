"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Users, Loader2, Plus, Github } from "lucide-react";
import { mvpTeamsApi } from "@/lib/api";

interface Team { id: string; name: string; description?: string; lead?: { fullName: string; email: string }; members: any[]; active: boolean; createdAt: string; }

export default function TeamsPage() {
  const [teams, setTeams]   = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mvpTeamsApi.list().then((r) => setTeams(r.data.data || [])).catch(() => setTeams([])).finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen"><Navbar />
    <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-start justify-between mb-12 flex-wrap gap-4">
        <div>
          <div className="section-label">MVP Factory</div>
          <h1 className="heading-xl mb-4">Teams</h1>
          <p className="text-[#8892a4] max-w-xl">Each team of 5–8 members builds MVPs and contributes reusable modules to the platform.</p>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 text-[#8892a4]"><Loader2 className="w-4 h-4 animate-spin" />Loading teams...</div>
      ) : teams.length === 0 ? (
        <div className="card text-center py-16 text-[#8892a4]"><Users className="w-10 h-10 mx-auto mb-3 opacity-40" /><p>No teams yet.</p></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.map((t) => (
            <div key={t.id} className="card hover:border-brand-700/60 transition-all duration-300 group">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-brand-600/20 border border-brand-700/40 flex items-center justify-center font-bold text-brand-300 text-lg" style={{fontFamily:"'Syne',sans-serif"}}>
                  {t.name[0]}
                </div>
                <span className="text-xs font-mono text-[#8892a4] bg-white/5 px-2 py-0.5 rounded-full border border-[#1e2535]">
                  {t.members?.length || 0} members
                </span>
              </div>
              <h3 className="font-bold text-white text-lg mb-1 group-hover:text-brand-300 transition-colors" style={{fontFamily:"'Syne',sans-serif"}}>{t.name}</h3>
              {t.lead && <p className="text-xs text-brand-400 font-mono mb-2">Lead: {t.lead.fullName}</p>}
              {t.description && <p className="text-sm text-[#8892a4] line-clamp-2">{t.description}</p>}
            </div>
          ))}
        </div>
      )}
    </div><Footer /></div>
  );
}
