"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Package, Github, ExternalLink, Loader2, TrendingUp } from "lucide-react";
import { modulesApi } from "@/lib/api";

interface Module {
  id: string; name: string; description: string;
  category: string; version: string; reuseCount: number;
  githubUrl?: string; documentationUrl?: string;
  tags: string[]; published: boolean;
}

const CATEGORY_COLOR: Record<string, string> = {
  AUTH: "text-blue-400", PAYMENT: "text-green-400", AI: "text-purple-400",
  NOTIFICATION: "text-yellow-400", DATABASE: "text-cyan-400",
  DEVOPS: "text-orange-400", FRONTEND: "text-pink-400",
  API_GATEWAY: "text-brand-400", ANALYTICS: "text-red-400", STORAGE: "text-emerald-400",
};

export default function ModulesPage() {
  const [modules, setModules] = useState<Module[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");

  useEffect(() => {
    modulesApi.listPublished(category || undefined)
      .then((r) => setModules(r.data.data || []))
      .catch(() => setModules([]))
      .finally(() => setLoading(false));
  }, [category]);

  const handleUse = async (id: string) => {
    await modulesApi.incrementUse(id);
    setModules(prev => prev.map(m => m.id === id ? { ...m, reuseCount: m.reuseCount + 1 } : m));
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-label">Module Library</div>
        <h1 className="heading-xl mb-4">Reusable Module Library</h1>
        <p className="text-[#8892a4] max-w-2xl mb-12">
          Every MVP contributes reusable modules. The more modules, the faster future MVPs get built.
          This is the core success metric of the MVP Factory.
        </p>

        {/* Category filter */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {["", "AUTH", "PAYMENT", "AI", "NOTIFICATION", "DATABASE", "DEVOPS", "FRONTEND", "API_GATEWAY", "ANALYTICS"].map((c) => (
            <button key={c} onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors border ${
                category === c ? "border-brand-600 text-white bg-brand-600/20" : "border-[#1e2535] text-[#8892a4] hover:border-brand-600/50"
              }`}>
              {c || "All"}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center gap-2 text-[#8892a4]">
            <Loader2 className="w-4 h-4 animate-spin" /> Loading modules…
          </div>
        ) : modules.length === 0 ? (
          <div className="card text-center py-16 text-[#8892a4]">
            <Package className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>No modules yet. Build an MVP to extract the first module!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {modules.map((m) => (
              <div key={m.id} className="card hover:border-brand-700/60 transition-all duration-300 group flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <span className={`text-xs font-mono font-semibold ${CATEGORY_COLOR[m.category] || "text-gray-400"}`}>
                    {m.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-[#8892a4]">
                    <TrendingUp className="w-3 h-3" /> {m.reuseCount} uses
                  </div>
                </div>

                <h3 className="font-semibold text-white text-base mb-1 group-hover:text-brand-300 transition-colors" style={{fontFamily:"'Syne',sans-serif"}}>
                  {m.name}
                </h3>
                {m.version && <p className="text-[10px] text-[#8892a4] font-mono mb-2">v{m.version}</p>}
                {m.description && <p className="text-sm text-[#8892a4] line-clamp-2 mb-4">{m.description}</p>}

                {m.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    {m.tags.slice(0, 3).map((t) => (
                      <span key={t} className="text-[10px] font-mono text-[#8892a4] bg-white/5 px-2 py-0.5 rounded-full border border-[#1e2535]">{t}</span>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-3 mt-auto">
                  {m.githubUrl && (
                    <a href={m.githubUrl} target="_blank" rel="noopener noreferrer" className="text-[#8892a4] hover:text-white transition-colors">
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {m.documentationUrl && (
                    <a href={m.documentationUrl} target="_blank" rel="noopener noreferrer" className="text-[#8892a4] hover:text-brand-400 transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <button onClick={() => handleUse(m.id)}
                    className="ml-auto text-xs btn-primary py-1.5 px-3">
                    Use Module
                  </button>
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
