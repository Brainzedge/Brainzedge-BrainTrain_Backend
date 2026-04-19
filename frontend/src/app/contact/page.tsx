"use client";
import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Mail, MapPin, Send, Loader2, CheckCircle } from "lucide-react";
import { contactApi } from "@/lib/api";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError]     = useState("");

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) { setError("Name, email and message are required."); return; }
    setLoading(true); setError("");
    try {
      await contactApi.submit(form);
      setSuccess(true);
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch { setError("Something went wrong. Please try again or email us directly."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-label">Get in Touch</div>
        <h1 className="heading-xl mb-4">Contact Us</h1>
        <p className="text-[#8892a4] mb-12 max-w-xl">Whether you want to partner, train, or just say hello — we'd love to hear from you.</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            {[
              { icon: Mail,    label: "Email",    value: "hello@braintrainllp.in", href: "mailto:hello@braintrainllp.in" },
              { icon: MapPin,  label: "Location", value: "India",                  href: null },
            ].map((item) => (
              <div key={item.label} className="card flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg bg-brand-600/20 flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4 text-brand-400" />
                </div>
                <div>
                  <div className="text-xs text-[#8892a4] font-mono mb-0.5">{item.label}</div>
                  {item.href ? <a href={item.href} className="text-white text-sm hover:text-brand-400 transition-colors">{item.value}</a>
                             : <span className="text-white text-sm">{item.value}</span>}
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2 card">
            {success ? (
              <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
                <CheckCircle className="w-12 h-12 text-emerald-400" />
                <h2 className="heading-md">Message Received!</h2>
                <p className="text-[#8892a4] text-sm">We'll get back to you within 24 hours.</p>
                <button onClick={() => setSuccess(false)} className="btn-outline text-xs py-2 px-4 mt-2">Send Another</button>
              </div>
            ) : (
              <div className="space-y-4">
                <h2 className="font-bold text-white text-lg mb-5" style={{fontFamily:"'Syne',sans-serif"}}>Send a Message</h2>
                {error && <div className="text-sm text-red-400 bg-red-950/20 border border-red-800/40 rounded-lg px-4 py-3">{error}</div>}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input className="input-field" placeholder="Your Name *" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} />
                  <input className="input-field" placeholder="Email Address *" type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
                  <input className="input-field" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} />
                  <input className="input-field" placeholder="Subject" value={form.subject} onChange={(e) => setForm({...form, subject: e.target.value})} />
                </div>
                <textarea className="input-field resize-none" rows={5} placeholder="Your Message *" value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} />
                <button onClick={handleSubmit} disabled={loading} className="btn-primary disabled:opacity-50">
                  {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Sending…</> : <><Send className="w-4 h-4" />Send Message</>}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
