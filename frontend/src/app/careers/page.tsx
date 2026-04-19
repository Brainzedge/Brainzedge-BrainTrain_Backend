"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Briefcase, MapPin, Clock, ChevronDown, ChevronUp, Send, Loader2 } from "lucide-react";
import { careersApi } from "@/lib/api";

interface Job { id: string; title: string; department?: string; location: string; jobType: string; experience?: string; description: string; requirements?: string; salaryRange?: string; slug: string; }

export default function CareersPage() {
  const [jobs, setJobs]         = useState<Job[]>([]);
  const [loading, setLoading]   = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [applying, setApplying] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess]   = useState(false);
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", coverLetter: "", linkedinUrl: "" });

  useEffect(() => {
    careersApi.listJobs()
      .then((r) => setJobs(r.data.data || []))
      .catch(() => setJobs([]))
      .finally(() => setLoading(false));
  }, []);

  const handleApply = async (jobId: string) => {
    setSubmitting(true);
    try {
      await careersApi.apply(jobId, form);
      setSuccess(true); setApplying(null);
      setForm({ fullName: "", email: "", phone: "", coverLetter: "", linkedinUrl: "" });
    } catch { alert("Something went wrong. Please try again."); }
    finally { setSubmitting(false); }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-label">Join Us</div>
        <h1 className="heading-xl mb-4">Careers at BrainTrain LLP</h1>
        <p className="text-[#8892a4] mb-12 max-w-xl">
          Help us build India's AI ecosystem. We're looking for Java engineers, AI specialists, and builders.
        </p>

        {success && <div className="card border-emerald-700/40 bg-emerald-950/20 mb-8 text-emerald-400 text-sm">✓ Application submitted! We'll review it and get back to you soon.</div>}

        {loading ? (
          <div className="flex items-center gap-2 text-[#8892a4]"><Loader2 className="w-4 h-4 animate-spin" />Loading openings...</div>
        ) : jobs.length === 0 ? (
          <div className="card text-center text-[#8892a4] py-16"><Briefcase className="w-10 h-10 mx-auto mb-3 opacity-40" /><p>No open positions right now. Check back soon!</p></div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job) => (
              <div key={job.id} className="card hover:border-brand-700/60 transition-colors">
                <div className="flex items-start justify-between gap-4 cursor-pointer" onClick={() => setExpanded(expanded === job.id ? null : job.id)}>
                  <div>
                    <h2 className="font-bold text-white text-lg" style={{fontFamily:"'Syne',sans-serif"}}>{job.title}</h2>
                    <div className="flex flex-wrap gap-3 mt-2 text-xs text-[#8892a4]">
                      {job.department && <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{job.department}</span>}
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{job.jobType}</span>
                      {job.experience && <span>· {job.experience}</span>}
                      {job.salaryRange && <span className="text-brand-400">{job.salaryRange}</span>}
                    </div>
                  </div>
                  {expanded === job.id ? <ChevronUp className="w-5 h-5 text-[#8892a4] shrink-0" /> : <ChevronDown className="w-5 h-5 text-[#8892a4] shrink-0" />}
                </div>

                {expanded === job.id && (
                  <div className="mt-6 border-t border-[#1e2535] pt-6 space-y-4">
                    <div><h3 className="text-xs font-mono text-brand-400 mb-2">DESCRIPTION</h3><p className="text-sm text-[#8892a4] whitespace-pre-line">{job.description}</p></div>
                    {job.requirements && <div><h3 className="text-xs font-mono text-brand-400 mb-2">REQUIREMENTS</h3><p className="text-sm text-[#8892a4] whitespace-pre-line">{job.requirements}</p></div>}

                    {applying === job.id ? (
                      <div className="bg-[#0f1117] rounded-xl p-6 border border-[#1e2535] space-y-4">
                        <h3 className="font-bold text-white" style={{fontFamily:"'Syne',sans-serif"}}>Apply for {job.title}</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <input className="input-field" placeholder="Full Name *" value={form.fullName} onChange={(e) => setForm({...form, fullName: e.target.value})} />
                          <input className="input-field" placeholder="Email *" type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
                          <input className="input-field" placeholder="Phone" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} />
                          <input className="input-field" placeholder="LinkedIn URL" value={form.linkedinUrl} onChange={(e) => setForm({...form, linkedinUrl: e.target.value})} />
                        </div>
                        <textarea className="input-field resize-none" rows={4} placeholder="Cover Letter (optional)" value={form.coverLetter} onChange={(e) => setForm({...form, coverLetter: e.target.value})} />
                        <div className="flex gap-3">
                          <button onClick={() => handleApply(job.id)} disabled={submitting || !form.fullName || !form.email} className="btn-primary disabled:opacity-50">
                            {submitting ? <><Loader2 className="w-4 h-4 animate-spin" />Submitting…</> : <><Send className="w-4 h-4" />Submit</>}
                          </button>
                          <button onClick={() => setApplying(null)} className="btn-outline">Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <button onClick={() => setApplying(job.id)} className="btn-primary"><Send className="w-4 h-4" />Apply Now</button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
