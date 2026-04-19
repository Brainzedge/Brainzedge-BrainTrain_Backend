"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Brain, Loader2, Eye, EyeOff, Lock } from "lucide-react";
import { authApi } from "@/lib/api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw]     = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");

  const handleLogin = async () => {
    if (!email || !password) { setError("Please enter email and password."); return; }
    setLoading(true); setError("");
    try {
      const res = await authApi.login(email, password);
      localStorage.setItem("bt_token", res.data.data.token);
      router.push("/admin/dashboard");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Login failed. Check your credentials.");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-[#0a0d14] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-brand-600 flex items-center justify-center mb-3 shadow-lg shadow-brand-950/50">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <h1 className="font-bold text-white text-xl" style={{fontFamily:"'Syne',sans-serif"}}>Admin Portal</h1>
          <p className="text-xs text-[#8892a4] mt-1">BrainTrain LLP</p>
        </div>

        <div className="card space-y-4">
          <div className="flex items-center gap-2 text-xs text-[#8892a4] bg-[#0f1117] border border-[#1e2535] rounded-lg px-3 py-2">
            <Lock className="w-3 h-3 text-brand-400" />Secure admin area
          </div>

          {error && <div className="text-sm text-red-400 bg-red-950/20 border border-red-800/40 rounded-lg px-4 py-3">{error}</div>}

          <div>
            <label className="text-xs text-[#8892a4] font-mono mb-1.5 block">Email</label>
            <input className="input-field" type="email" placeholder="admin@braintrainllp.in" value={email}
              onChange={(e) => setEmail(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleLogin()} />
          </div>

          <div>
            <label className="text-xs text-[#8892a4] font-mono mb-1.5 block">Password</label>
            <div className="relative">
              <input className="input-field pr-10" type={showPw ? "text" : "password"} placeholder="••••••••"
                value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleLogin()} />
              <button onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8892a4] hover:text-white">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button onClick={handleLogin} disabled={loading} className="btn-primary w-full justify-center disabled:opacity-50">
            {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Signing in…</> : "Sign In"}
          </button>
        </div>

        <p className="text-center text-xs text-[#8892a4] mt-6">
          Forgot credentials? <a href="mailto:admin@braintrainllp.in" className="text-brand-400 hover:underline">Contact admin</a>
        </p>
      </div>
    </div>
  );
}
