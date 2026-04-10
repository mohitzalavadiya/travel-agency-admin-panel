"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import Link from "next/link";
import ImageUpload from "@/components/ImageUpload";

export default function EditBannerPage() {
  const params = useParams();
  const id = params.id as string;
  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    image: "",
    discountCode: "",
    link: "/packages",
    isActive: true,
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchBanner = async () => {
      try {
        const res = await fetch(`/api/banner/${id}`);
        const json = await res.json();
        if (json.success) {
          setFormData(json.data);
        } else {
          setMessage({ type: "error", text: "Could not find promotion." });
        }
      } catch (err) {
        console.error("Error fetching banner", err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchBanner();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);

    try {
      const res = await fetch(`/api/banner/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const json = await res.json();
      if (json.success) {
        setMessage({ type: "success", text: "Promotion refined successfully!" });
        setTimeout(() => router.push("/banners"), 1500);
      } else {
        setMessage({ type: "error", text: json.message || "Update failed." });
      }
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "An error occurred. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-primary" size={40} />
        <p className="text-gray-400 font-medium font-serif italic text-lg tracking-wide animate-pulse">Recalling campaign data...</p>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8 animate-fade-in bg-accent min-h-screen">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-secondary tracking-tight uppercase">Edit Promotion</h2>
          <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
            <Link href="/banners" className="hover:text-primary transition-colors">Banners</Link>
            <span className="text-gray-300">/</span>
            <span className="text-primary">Registry Update</span>
          </div>
        </div>
        <Link 
          href="/banners" 
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-500 rounded-xl text-xs font-black hover:bg-gray-50 transition-all shadow-sm"
        >
          <ArrowLeft size={14} /> DISCARD CHANGES
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
            <h3 className="text-sm font-black text-secondary uppercase tracking-widest">Promotion Refinement</h3>
            {message && (
              <div className={`text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${message.type === "success" ? "text-emerald-500" : "text-red-500"}`}>
                {message.type === "success" ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
                {message.text}
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  Banner Headline
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g., Summer Getaway Special"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-4 py-3 bg-accent border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-xl outline-none transition-all text-xs font-bold"
                />
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  Subtitle / Callout
                </label>
                <input 
                  type="text" 
                  placeholder="e.g., Up to 30% Off on Exotic Islands"
                  value={formData.subtitle}
                  onChange={(e) => setFormData({...formData, subtitle: e.target.value})}
                  className="w-full px-4 py-3 bg-accent border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-xl outline-none transition-all text-xs font-bold"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  Promo Code
                </label>
                <input 
                  type="text" 
                  placeholder="SUMMER30"
                  value={formData.discountCode}
                  onChange={(e) => setFormData({...formData, discountCode: e.target.value.toUpperCase()})}
                  className="w-full px-4 py-3 bg-accent border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-xl outline-none transition-all text-xs font-bold uppercase tracking-widest"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  Redirect Link
                </label>
                <input 
                  type="text" 
                  placeholder="/packages"
                  value={formData.link}
                  onChange={(e) => setFormData({...formData, link: e.target.value})}
                  className="w-full px-4 py-3 bg-accent border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-xl outline-none transition-all text-xs font-bold"
                />
              </div>
            </div>

            <div className="pt-8 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button 
                  type="button"
                  onClick={() => setFormData({...formData, isActive: !formData.isActive})}
                  className={`w-12 h-6 rounded-full p-1 transition-all duration-300 ${formData.isActive ? "bg-emerald-500" : "bg-gray-300"}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full transition-all duration-300 shadow-sm ${formData.isActive ? "translate-x-6" : "translate-x-0"}`} />
                </button>
                <span className="text-[10px] font-black text-secondary uppercase tracking-widest">
                  {formData.isActive ? "Live Broadcasting" : "Draft / Inactive"}
                </span>
              </div>
              <button 
                type="submit" 
                disabled={submitting}
                className="px-10 py-4 bg-primary text-white rounded-xl font-black text-xs uppercase tracking-[2px] hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 flex items-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed group"
              >
                {submitting ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                SYNCHRONIZE & UPDATE
              </button>
            </div>
          </form>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-sm font-black text-secondary uppercase tracking-widest border-b border-gray-100 pb-4">Background Visual</h3>
            <ImageUpload 
              value={formData.image}
              onChange={(url) => setFormData({...formData, image: url})}
              label="BANNER IMAGE"
            />
            <div className="p-4 bg-accent rounded-xl border-2 border-dashed border-gray-200">
              <p className="text-[10px] font-bold text-gray-400 leading-relaxed text-center uppercase tracking-tighter">
                Wide aspect-ratio images recommended for optimal display on web and mobile interfaces.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
