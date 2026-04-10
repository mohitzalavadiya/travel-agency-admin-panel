"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Plane, Mail, Lock, Loader2, AlertCircle } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (result?.error) {
        setError("Invalid email or password. Please try again.");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch {
      setError("An unexpected error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-accent flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent">
      <div className="w-full max-w-[440px] bg-white rounded-2xl shadow-sm border border-gray-100 p-12 md:p-16 animate-fade-in relative overflow-hidden">
        {/* Subtle decorative element */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        
        <div className="flex flex-col items-center mb-12 relative z-10">
          <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl shadow-secondary/10">
            <Plane size={28} />
          </div>
          <h1 className="text-2xl font-black text-secondary tracking-tighter uppercase mb-1">
            Robotech<span className="text-primary italic">Admin</span>
          </h1>
          <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[3px] mt-1">
            <span>Terminal</span>
            <span className="text-gray-300">/</span>
            <span className="text-primary">v2.0.4</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
          {error && (
            <div className="bg-red-50 border border-red-100 text-red-500 p-4 rounded-xl flex items-center gap-3 animate-shake">
              <AlertCircle size={16} className="shrink-0" />
              <p className="text-[10px] font-black uppercase tracking-wider leading-tight">{error}</p>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Identity Protocol</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary transition-colors" size={16} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ADMIN@ROBOTECH.IO"
                className="w-full pl-12 pr-4 py-3.5 bg-accent border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-xl outline-none transition-all text-xs font-bold placeholder:text-gray-300 uppercase tracking-widest"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Access Cipher</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary transition-colors" size={16} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-3.5 bg-accent border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-xl outline-none transition-all text-xs font-bold placeholder:text-gray-300"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-secondary text-white py-4.5 rounded-xl font-black text-xs uppercase tracking-[3px] hover:bg-secondary-dark transition-all shadow-xl shadow-secondary/10 flex items-center justify-center gap-3 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed group"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <>
                AUTHENTICATE & ACCESS
                <Plane size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-gray-50 text-center">
          <p className="text-[9px] text-gray-400 font-bold uppercase tracking-[4px]">Secure Infrastructure Layer</p>
        </div>
      </div>
      
      <div className="mt-10 flex items-center gap-6 opacity-30">
        <p className="text-[10px] font-black text-secondary tracking-widest uppercase">System Operational</p>
        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
      </div>
    </div>
  );
}
