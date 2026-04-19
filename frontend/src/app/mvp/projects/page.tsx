"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { Rocket, Loader2, ExternalLink, Github, ChevronRight, Plus } from "lucide-react";
import { projectsApi } from "@/lib/api";

interface Project {
  id: string; title: string; description: string;
  scenario: string; status: string;
  teamName?: string; githubUrl?: string; deployedUrl?: string;
  progressPercent: number; selectedModules: string[];
  createdAt: string;
}

const STATUS_COLOR: Record<string, string> = {
  DRAFT: "text-gray-400 bg-gray-900/40 border-gray-700",
  IN_PROGRESS: "text-blue-400 bg-blue-900/40 border-blue-700",
  REVIEW: "text-yellow-400 bg-yellow-900/40 border-yellow-700",
  DEPLOYED: "text-green-400 bg-green-900/40 border-green-700",
  COMPLETED: "text-brand-400 bg-brand-900/40 border-brand-700",
};

export default function MvpProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading]   = useState(true);
  const [filter, setFilter]     = useState("");

  useEffect(() => {
    projectsApi.list()
      .then((r) => setProjects(r.data.data || []))
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter ? projects.filter(p => p.status === filter) : projects;

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-start justify-between mb-12 flex-wrap gap-4">
          <div>
            <div className="section-label">MVP Factory</div>
            <h1 className="heading-xl mb-4">MVP Projects</h1>
            <p className="text-[#8892a4] max-w-xl">
              Each project extracts reusable modules — reducing development time from weeks to days.
            </p>
          </div>
          <Link href="/mvp/projects/new" className="btn-primary shrink-0">
            <Plus className="w-4 h-4" /> New Project
          </Link>
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {["", "DRAFT", "IN_PROGRESS", "REVIEW", "DEPLOYED", "COMPLETED"].map((s) => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                filter === s ? "border-brand-600 text-white bg-brand-600/20" : "border-[#1e2535] text-[#8892a4] hover:border-brand-600/50"
              }`}>
              {s || "All"}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center gap-2 text-[#8892a4]">
            <Loader2 className="w-4 h-4 animate-spin" /> Loading projects…
          </div>
        ) : filtered.length === 0 ? (
          <div className="card text-center py-16 text-[#8892a4]">
            <Rocket className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>No projects yet. Create your first MVP!</p>
            <Link href="/mvp/projects/new" className="btn-primary mt-4 inline-flex">Create Project</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <div key={p.id} className="card hover:border-brand-700/60 transition-all duration-300 group flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <span className={`text-xs font-mono px-2 py-0.5 rounded-full border ${STATUS_COLOR[p.status] || "text-gray-400"}`}>
                    {p.status.replace("_", " ")}
                  </span>
                  <span className="text-xs text-[#8892a4] font-mono">{p.progressPercent}%</span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-[#1e2535] rounded-full h-1 mb-4">
                  <div className="bg-brand-600 h-1 rounded-full transition-all" style={{width:`${p.progressPercent}%`}} />
                </div>

                <h3 className="font-semibold text-white text-lg mb-1 group-hover:text-brand-300 transition-colors" style={{fontFamily:"'Syne',sans-serif"}}>
                  {p.title}
                </h3>
                {p.teamName && <p className="text-xs text-brand-400 font-mono mb-2">Team: {p.teamName}</p>}
                {p.description && <p className="text-sm text-[#8892a4] line-clamp-2 mb-4">{p.description}</p>}

                {/* Modules */}
                {p.selectedModules?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    {p.selectedModules.slice(0, 4).map((m) => (
                      <span key={m} className="text-[10px] font-mono text-brand-400 bg-brand-950 border border-brand-900 px-2 py-0.5 rounded-full">{m}</span>
                    ))}
                    {p.selectedModules.length > 4 && (
                      <span className="text-[10px] text-[#8892a4]">+{p.selectedModules.length - 4}</span>
                    )}
                  </div>
                )}

                <div className="flex items-center gap-3 mt-auto">
                  {p.githubUrl && (
                    <a href={p.githubUrl} target="_blank" rel="noopener noreferrer"
                      className="text-[#8892a4] hover:text-white transition-colors">
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {p.deployedUrl && (
                    <a href={p.deployedUrl} target="_blank" rel="noopener noreferrer"
                      className="text-[#8892a4] hover:text-brand-400 transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <Link href={`/mvp/projects/${p.id}`}
                    className="ml-auto text-xs text-brand-400 font-mono flex items-center gap-1 hover:text-brand-300">
                    View details <ChevronRight className="w-3 h-3" />
                  </Link>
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
