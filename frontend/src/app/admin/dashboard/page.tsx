"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Brain, Briefcase, Newspaper, Mail, Users, Package,
  LogOut, LayoutDashboard, Menu, X, Rocket, Code2,
  Trophy, TrendingUp, Database
} from "lucide-react";
import { authApi, careersApi, newsApi, contactApi, dashboardApi } from "@/lib/api";

const NAV = [
  { section: "Corporate",   items: [
    { label: "Dashboard",    href: "/admin/dashboard",      icon: LayoutDashboard },
    { label: "Jobs",         href: "/admin/jobs",           icon: Briefcase },
    { label: "News",         href: "/admin/news",           icon: Newspaper },
    { label: "Messages",     href: "/admin/messages",       icon: Mail },
    { label: "Team",         href: "/admin/team",           icon: Users },
    { label: "Products",     href: "/admin/products",       icon: Package },
  ]},
  { section: "MVP Factory", items: [
    { label: "Projects",     href: "/mvp/projects",         icon: Rocket },
    { label: "Modules",      href: "/mvp/modules",          icon: Code2 },
    { label: "Hackathons",   href: "/mvp/hackathons",       icon: Trophy },
    { label: "Teams",        href: "/mvp/teams",            icon: Users },
  ]},
];

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser]           = useState<any>(null);
  const [corporateStats, setCorp] = useState({ jobs: 0, messages: 0, news: 0 });
  const [mvpStats, setMvp]        = useState<any>(null);
  const [sidebarOpen, setSidebar] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("bt_token");
    if (!token) { router.push("/admin/login"); return; }

    authApi.me().then((r) => setUser(r.data.data)).catch(() => { localStorage.removeItem("bt_token"); router.push("/admin/login"); });

    Promise.all([careersApi.listJobs(), contactApi.list(), newsApi.listAll()])
      .then(([j, c, n]) => setCorp({ jobs: j.data.data?.length || 0, messages: c.data.data?.length || 0, news: n.data.data?.length || 0 }))
      .catch(() => {});

    dashboardApi.stats()
      .then((r) => setMvp(r.data.data))
      .catch(() => {});
  }, []);

  const logout = () => { localStorage.removeItem("bt_token"); router.push("/admin/login"); };

  return (
    <div className="min-h-screen bg-[#0a0d14] flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-60 bg-[#0f1117] border-r border-[#1e2535] flex flex-col transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="p-4 border-b border-[#1e2535] flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
            <Brain className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-sm font-bold text-white" style={{fontFamily:"'Syne',sans-serif"}}>BrainTrain</div>
            <div className="text-[10px] font-mono text-brand-400">Admin Panel</div>
          </div>
        </div>

        <nav className="flex-1 p-3 overflow-y-auto space-y-4">
          {NAV.map((section) => (
            <div key={section.section}>
              <p className="text-[10px] font-mono text-[#8892a4] uppercase tracking-widest px-3 mb-2">{section.section}</p>
              {section.items.map((item) => (
                <Link key={item.href} href={item.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#8892a4] hover:text-white hover:bg-white/5 transition-all">
                  <item.icon className="w-4 h-4" />{item.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-[#1e2535]">
          {user && <div className="px-3 py-2 mb-2"><div className="text-xs text-white font-medium truncate">{user.fullName}</div><div className="text-[10px] text-[#8892a4] font-mono">{user.role}</div></div>}
          <button onClick={logout} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#8892a4] hover:text-red-400 hover:bg-red-950/20 transition-all w-full">
            <LogOut className="w-4 h-4" />Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0">
        <div className="h-14 border-b border-[#1e2535] flex items-center px-6 gap-4">
          <button onClick={() => setSidebar(!sidebarOpen)} className="lg:hidden text-[#8892a4] hover:text-white">
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <h1 className="font-bold text-white" style={{fontFamily:"'Syne',sans-serif"}}>Dashboard</h1>
          <Link href="/" className="ml-auto text-xs text-[#8892a4] hover:text-white transition-colors">← View Site</Link>
        </div>

        <div className="p-6 max-w-6xl">
          {/* Welcome */}
          <div className="card mb-6 bg-gradient-to-br from-brand-950 to-[#161b27] border-brand-800/40">
            <p className="text-xs font-mono text-brand-400 mb-1">Welcome back</p>
            <h2 className="font-bold text-white text-xl" style={{fontFamily:"'Syne',sans-serif"}}>{user?.fullName || "Admin"}</h2>
            <p className="text-sm text-[#8892a4] mt-1">Role: <span className="text-brand-400">{user?.role}</span></p>
          </div>

          {/* Corporate Stats */}
          <h2 className="font-bold text-white mb-4" style={{fontFamily:"'Syne',sans-serif"}}>Corporate Platform</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {[
              { label: "Open Jobs",         value: corporateStats.jobs,     icon: Briefcase, color: "text-brand-400" },
              { label: "Messages",          value: corporateStats.messages, icon: Mail,      color: "text-accent-500" },
              { label: "Published Articles",value: corporateStats.news,     icon: Newspaper, color: "text-emerald-400" },
            ].map((s) => (
              <div key={s.label} className="card flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                  <s.icon className={`w-5 h-5 ${s.color}`} />
                </div>
                <div>
                  <div className="font-bold text-2xl text-white" style={{fontFamily:"'Syne',sans-serif"}}>{s.value}</div>
                  <div className="text-xs text-[#8892a4]">{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* MVP Stats */}
          {mvpStats && (
            <>
              <h2 className="font-bold text-white mb-4" style={{fontFamily:"'Syne',sans-serif"}}>MVP Factory</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                {[
                  { label: "Total Projects",   value: mvpStats.totalProjects,    icon: Rocket,    color: "text-brand-400" },
                  { label: "Active Projects",  value: mvpStats.activeProjects,   icon: TrendingUp, color: "text-orange-400" },
                  { label: "Modules",          value: mvpStats.publishedModules, icon: Code2,     color: "text-purple-400" },
                  { label: "Hackathons",       value: mvpStats.totalHackathons,  icon: Trophy,    color: "text-yellow-400" },
                ].map((s) => (
                  <div key={s.label} className="card flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                      <s.icon className={`w-4 h-4 ${s.color}`} />
                    </div>
                    <div>
                      <div className="font-bold text-xl text-white" style={{fontFamily:"'Syne',sans-serif"}}>{s.value}</div>
                      <div className="text-xs text-[#8892a4]">{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Quick Links */}
          <h2 className="font-bold text-white mb-4" style={{fontFamily:"'Syne',sans-serif"}}>Quick Actions</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {NAV.flatMap(s => s.items).slice(1).map((item) => (
              <Link key={item.href} href={item.href}
                className="card hover:border-brand-700/60 transition-all group flex items-center gap-3 py-4">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-brand-600/20 transition-colors shrink-0">
                  <item.icon className="w-4 h-4 text-[#8892a4] group-hover:text-brand-400" />
                </div>
                <span className="text-sm text-[#8892a4] group-hover:text-white transition-colors">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
