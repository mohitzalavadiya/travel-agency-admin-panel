"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Star, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import Link from "next/link";
import ImageUpload from "@/components/ImageUpload";

export default function AddTestimonialPage() {
  const [formData, setFormData] = useState({
    name: "",
    review: "",
    rating: 5,
    image: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const res = await fetch("/api/testimonial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const json = await res.json();
      if (json.success) {
        setMessage({ type: "success", text: "Testimonial registered! Redirecting..." });
        setTimeout(() => router.push("/testimonials"), 1500);
      } else {
        setMessage({ type: "error", text: json.message || "Failed to add review." });
      }
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "An error occurred. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-8 animate-fade-in bg-accent min-h-screen">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-secondary tracking-tight uppercase">Capture Story</h2>
          <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
            <Link href="/testimonials" className="hover:text-primary transition-colors">Feedback</Link>
            <span className="text-gray-300">/</span>
            <span className="text-primary">Registry New</span>
          </div>
        </div>
        <Link 
          href="/testimonials" 
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-500 rounded-xl text-xs font-black hover:bg-gray-50 transition-all shadow-sm"
        >
          <ArrowLeft size={14} /> BACK TO FEEDBACK
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
            <h3 className="text-sm font-black text-secondary uppercase tracking-widest">Experience Registry</h3>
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
                  Guest Identity
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g., Emily Richards"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-accent border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-xl outline-none transition-all text-xs font-bold"
                />
              </div>

              <div className="md:col-span-2 space-y-4">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  Experience Rating
                </label>
                <div className="bg-accent p-6 rounded-xl border border-gray-100 flex items-center justify-around max-w-sm">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setFormData({...formData, rating: i + 1})}
                      className={`p-2 transition-all duration-300 hover:scale-125 ${i < formData.rating ? "text-amber-400" : "text-gray-200"}`}
                    >
                      <Star size={24} fill={i < formData.rating ? "currentColor" : "none"} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  Narrative Experience
                </label>
                <textarea 
                  rows={5}
                  required
                  placeholder="The journey exceeded all expectations..."
                  value={formData.review}
                  onChange={(e) => setFormData({...formData, review: e.target.value})}
                  className="w-full px-4 py-3 bg-accent border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-xl outline-none transition-all text-xs font-bold resize-none leading-relaxed"
                />
              </div>
            </div>

            <div className="pt-8 border-t border-gray-100 flex justify-end">
              <button 
                type="submit" 
                disabled={loading}
                className="px-10 py-4 bg-primary text-white rounded-xl font-black text-xs uppercase tracking-[2px] hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 flex items-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed group"
              >
                {loading ? <Loader2 className="animate-spin" size={18} /> : <CheckCircle size={18} />}
                COMMIT TESTIMONIAL
              </button>
            </div>
          </form>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-sm font-black text-secondary uppercase tracking-widest border-b border-gray-100 pb-4">Guest Portrait</h3>
            <ImageUpload 
              value={formData.image}
              onChange={(url) => setFormData({...formData, image: url})}
              label="AVATAR"
            />
            <div className="p-4 bg-accent rounded-xl border-2 border-dashed border-gray-200">
              <p className="text-[10px] font-bold text-gray-400 leading-relaxed text-center uppercase tracking-tighter">
                Verification of the author adds significant trust-equity to the platform.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
