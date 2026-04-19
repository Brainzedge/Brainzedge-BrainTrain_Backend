"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Package, ExternalLink, Loader2 } from "lucide-react";
import { productsApi } from "@/lib/api";

interface Product { id: string; name: string; slug: string; tagline?: string; description?: string; logoUrl?: string; websiteUrl?: string; category?: string; featured: boolean; }

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    productsApi.list().then((r) => setProducts(r.data.data || [])).catch(() => setProducts([])).finally(() => setLoading(false));
  }, []);

  const featured = products.filter((p) => p.featured);
  const rest      = products.filter((p) => !p.featured);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-label">Portfolio</div>
        <h1 className="heading-xl mb-4">Products & Initiatives</h1>
        <p className="text-[#8892a4] max-w-xl mb-12">AI-powered products and initiatives built, incubated, or supported by BrainTrain LLP.</p>

        {loading ? (
          <div className="flex items-center gap-2 text-[#8892a4]"><Loader2 className="w-4 h-4 animate-spin" />Loading...</div>
        ) : products.length === 0 ? (
          <div className="card text-center py-16 text-[#8892a4]">
            <Package className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>Products coming soon!</p>
          </div>
        ) : (
          <>
            {featured.length > 0 && (
              <>
                <h2 className="font-bold text-white text-lg mb-5" style={{fontFamily:"'Syne',sans-serif"}}>Featured</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  {featured.map((p) => (
                    <div key={p.id} className="card border-brand-800/40 bg-gradient-to-br from-brand-950 to-[#161b27] hover:border-brand-600/60 transition-all group flex flex-col">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-brand-600/20 border border-brand-700/40 flex items-center justify-center font-bold text-brand-300 text-lg" style={{fontFamily:"'Syne',sans-serif"}}>{p.name[0]}</div>
                        {p.websiteUrl && <a href={p.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-[#8892a4] hover:text-brand-400 transition-colors"><ExternalLink className="w-4 h-4" /></a>}
                      </div>
                      <h3 className="font-bold text-white text-xl mb-1" style={{fontFamily:"'Syne',sans-serif"}}>{p.name}</h3>
                      {p.tagline && <p className="text-brand-400 text-sm font-mono mb-3">{p.tagline}</p>}
                      {p.description && <p className="text-[#8892a4] text-sm leading-relaxed flex-1">{p.description}</p>}
                      {p.category && <span className="mt-4 self-start text-xs font-mono text-[#8892a4] bg-white/5 px-2 py-0.5 rounded-full border border-[#1e2535]">{p.category}</span>}
                    </div>
                  ))}
                </div>
              </>
            )}
            {rest.length > 0 && (
              <>
                <h2 className="font-bold text-white text-lg mb-5" style={{fontFamily:"'Syne',sans-serif"}}>All Initiatives</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {rest.map((p) => (
                    <div key={p.id} className="card hover:border-brand-700/60 transition-all group flex flex-col">
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center font-bold text-white text-sm" style={{fontFamily:"'Syne',sans-serif"}}>{p.name[0]}</div>
                        {p.websiteUrl && <a href={p.websiteUrl} target="_blank" rel="noopener noreferrer" className="opacity-0 group-hover:opacity-100 text-[#8892a4] hover:text-brand-400 transition-all"><ExternalLink className="w-3.5 h-3.5" /></a>}
                      </div>
                      <h3 className="font-bold text-white text-base mb-1" style={{fontFamily:"'Syne',sans-serif"}}>{p.name}</h3>
                      {p.tagline && <p className="text-xs text-[#8892a4]">{p.tagline}</p>}
                    </div>
                  ))}
                </div>
              </>
            )}
          </>
        )}

        <div className="mt-16 card border-dashed border-[#2a3545]">
          <div className="text-center">
            <p className="text-xs font-mono text-brand-400 mb-2">MVP Incubator</p>
            <h2 className="heading-md mb-3">Have a product idea?</h2>
            <p className="text-[#8892a4] text-sm mb-6 max-w-md mx-auto">Apply to the BrainzTalks MVP program — get resources, mentorship, and ecosystem access.</p>
            <a href="https://mvp.brainztalks.com" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Apply to MVP Program <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
