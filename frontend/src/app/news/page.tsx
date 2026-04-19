"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { Newspaper, Calendar, Loader2, ArrowRight } from "lucide-react";
import { newsApi } from "@/lib/api";

interface Article { id: string; title: string; slug: string; summary?: string; category: string; coverImage?: string; publishedAt?: string; createdAt: string; }

export default function NewsPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    newsApi.list().then((r) => setArticles(r.data.data || [])).catch(() => setArticles([])).finally(() => setLoading(false));
  }, []);

  const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  return (
    <div className="min-h-screen"><Navbar />
    <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="section-label">Updates</div>
      <h1 className="heading-xl mb-4">News & Announcements</h1>
      <p className="text-[#8892a4] mb-12 max-w-xl">Latest from BrainTrain LLP — announcements, partnerships, and events.</p>

      {loading ? (
        <div className="flex items-center gap-2 text-[#8892a4]"><Loader2 className="w-4 h-4 animate-spin" />Loading...</div>
      ) : articles.length === 0 ? (
        <div className="card text-center py-16 text-[#8892a4]"><Newspaper className="w-10 h-10 mx-auto mb-3 opacity-40" /><p>No articles yet. Check back soon!</p></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((a) => (
            <Link key={a.id} href={`/news/${a.slug}`}
              className="card group hover:border-brand-700/60 hover:bg-[#1a2036] transition-all duration-300 flex flex-col">
              {a.coverImage && (
                <div className="rounded-lg overflow-hidden mb-4 aspect-video bg-[#1e2535]">
                  <img src={a.coverImage} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
              )}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-mono text-brand-400 bg-brand-950 border border-brand-900 px-2 py-0.5 rounded-full">{a.category}</span>
                <span className="text-xs text-[#8892a4] flex items-center gap-1"><Calendar className="w-3 h-3" />{fmt(a.publishedAt || a.createdAt)}</span>
              </div>
              <h2 className="font-bold text-white text-base mb-2 flex-1 line-clamp-2 group-hover:text-brand-300 transition-colors" style={{fontFamily:"'Syne',sans-serif"}}>{a.title}</h2>
              {a.summary && <p className="text-sm text-[#8892a4] line-clamp-2 mb-4">{a.summary}</p>}
              <div className="flex items-center gap-1 text-xs text-brand-400 font-mono mt-auto">Read more <ArrowRight className="w-3 h-3" /></div>
            </Link>
          ))}
        </div>
      )}
    </div><Footer /></div>
  );
}
