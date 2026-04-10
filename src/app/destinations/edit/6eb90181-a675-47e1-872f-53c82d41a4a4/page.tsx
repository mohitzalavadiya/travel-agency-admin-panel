"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, MapPin, Image as ImageIcon, AlignLeft, DollarSign, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function EditDestinationPage() {
  const params = useParams();
  const id = params.id as string;
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: "",
    price: "",
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        const res = await fetch(`/api/destination/${id}`);
        const json = await res.json();
        if (json.success) {
          const { name, description, image, price } = json.data;
          setFormData({ 
            name, 
            description: description || "", 
            image, 
            price: price ? String(price) : "" 
          });
        } else {
          setMessage({ type: "error", text: "Could not find destination." });
        }
      } catch (err) {
        console.error("Error fetching destination", err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchDestination();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);

    try {
      const res = await fetch(`/api/destination/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          price: formData.price ? Number(formData.price) : undefined,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setMessage({ type: "success", text: "Destination updated successfully!" });
        setTimeout(() => router.push("/destinations"), 1500);
      } else {
        setMessage({ type: "error", text: json.message || "Update failed." });
      }
    } catch (err) {
      setMessage({ type: "error", text: "An error occurred. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-primary" size={40} />
        <p className="text-gray-400 font-medium font-serif italic text-lg tracking-wide animate-pulse">Recalling paradise data...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-slide-up">
      <div className="flex items-center justify-between">
        <Link href="/destinations" className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors font-bold text-sm uppercase tracking-widest">
          <ArrowLeft size={16} /> Back to Catalog
        </Link>
        <div className="text-right">
          <h1 className="text-3xl font-black font-serif text-secondary tracking-tight">Refine paradise</h1>
          <p className="text-gray-400 font-medium text-xs uppercase tracking-widest mt-1">Registry Update</p>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] shadow-2xl shadow-gray-200/50 border border-gray-100 overflow-hidden relative">
        {message && (
          <div className={`p-6 text-center animate-fade-in flex items-center justify-center gap-3 font-bold text-sm uppercase tracking-wider ${message.type === "success" ? "bg-emerald-50 text-emerald-600 border-b border-emerald-100" : "bg-red-50 text-red-600 border-b border-red-100"}`}>
            {message.type === "success" ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-12 md:p-16 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-8">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                  <MapPin size={12} className="text-primary" /> Location Name
                </label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-6 py-4.5 bg-gray-50 border-2 border-transparent focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 rounded-2xl outline-none transition-all text-sm font-bold placeholder:text-gray-300"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                  <DollarSign size={12} className="text-primary" /> Adjusted Pricing (USD)
                </label>
                <input 
                  type="number" 
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  className="w-full px-6 py-4.5 bg-gray-50 border-2 border-transparent focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 rounded-2xl outline-none transition-all text-sm font-bold placeholder:text-gray-300"
                />
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                  <ImageIcon size={12} className="text-primary" /> Hero Image URL
                </label>
                <input 
                  type="text" 
                  required
                  value={formData.image}
                  onChange={(e) => setFormData({...formData, image: e.target.value})}
                  className="w-full px-6 py-4.5 bg-gray-50 border-2 border-transparent focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 rounded-2xl outline-none transition-all text-sm font-bold placeholder:text-gray-300"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                  <AlignLeft size={12} className="text-primary" /> Revised Narrative
                </label>
                <textarea 
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-6 py-4.5 bg-gray-50 border-2 border-transparent focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 rounded-2xl outline-none transition-all text-sm font-bold placeholder:text-gray-300 resize-none"
                />
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-gray-50">
            <button 
              type="submit" 
              disabled={submitting}
              className="w-full bg-secondary text-white py-5 rounded-2xl font-bold text-lg hover:bg-secondary-dark transition-all shadow-xl shadow-secondary/20 flex items-center justify-center gap-3 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed group"
            >
              {submitting ? (
                <Loader2 className="animate-spin" size={24} />
              ) : (
                <>
                  <Save size={20} />
                  Update Registry
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
