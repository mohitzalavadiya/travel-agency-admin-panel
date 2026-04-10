"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, Plus, X, MapPin, AlignLeft, DollarSign, Loader2, CheckCircle, AlertCircle, Calendar, Tag } from "lucide-react";
import Link from "next/link";
import ImageUpload from "@/components/ImageUpload";

export default function EditPackagePage() {
  const params = useParams();
  const id = params.id as string;
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    price: "",
    duration: "",
    location: "",
  });
  const [includes, setIncludes] = useState<string[]>([]);
  const [newInclude, setNewInclude] = useState("");
  const [destinations, setDestinations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const res = await fetch("/api/destination");
        const json = await res.json();
        if (json.success) setDestinations(json.data);
      } catch (err) {
        console.error("Error fetching destinations", err);
      }
    };

    const fetchPackage = async () => {
      try {
        const res = await fetch(`/api/package/${id}`);
        const json = await res.json();
        if (json.success) {
          const { title, description, image, price, duration, location, includes } = json.data;
          setFormData({ title, description, image, price: String(price), duration, location });
          setIncludes(includes || []);
        } else {
          setMessage({ type: "error", text: "Could not find signature package." });
        }
      } catch (err) {
        console.error("Error fetching package", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
    if (id) fetchPackage();
  }, [id]);

  const handleAddInclude = (e: React.FormEvent) => {
    e.preventDefault();
    if (newInclude.trim()) {
      setIncludes([...includes, newInclude.trim()]);
      setNewInclude("");
    }
  };

  const removeInclude = (index: number) => {
    setIncludes(includes.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);

    try {
      const res = await fetch(`/api/package/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          includes,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setMessage({ type: "success", text: "Signature package refined successfully!" });
        setTimeout(() => router.push("/packages"), 1500);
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
        <p className="text-gray-400 font-medium font-serif italic text-lg tracking-wide animate-pulse">Recalling luxury data...</p>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8 animate-fade-in bg-accent min-h-screen">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-secondary tracking-tight uppercase">Edit Package</h2>
          <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
            <Link href="/packages" className="hover:text-primary transition-colors">Packages</Link>
            <span className="text-gray-300">/</span>
            <span className="text-primary">Update Experience</span>
          </div>
        </div>
        <Link 
          href="/packages" 
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-500 rounded-xl text-xs font-black hover:bg-gray-50 transition-all shadow-sm"
        >
          <ArrowLeft size={14} /> DISCARD CHANGES
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
            <h3 className="text-sm font-black text-secondary uppercase tracking-widest">Experience Configuration</h3>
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
                  Package Title
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g., Ultimate Overwater Escape"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-4 py-3 bg-accent border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-xl outline-none transition-all text-xs font-bold"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  Adjusted Price (USD)
                </label>
                <input 
                  type="number" 
                  required
                  placeholder="2500"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  className="w-full px-4 py-3 bg-accent border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-xl outline-none transition-all text-xs font-bold"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  Duration
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="5 Days / 4 Nights"
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                  className="w-full px-4 py-3 bg-accent border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-xl outline-none transition-all text-xs font-bold"
                />
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  Curated Location
                </label>
                <div className="relative">
                  <select 
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="w-full px-4 py-3 bg-accent border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-xl outline-none transition-all text-xs font-bold appearance-none cursor-pointer"
                  >
                    <option value="">Select a Destination</option>
                    {destinations.map(d => (
                      <option key={d._id} value={d.name}>{d.name}</option>
                    ))}
                    <option value="Global">Global / Multiple</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <Tag size={14} />
                  </div>
                </div>
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  Package Narrative
                </label>
                <textarea 
                  rows={4}
                  required
                  placeholder="Describe the journey..."
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-4 py-3 bg-accent border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-xl outline-none transition-all text-xs font-bold resize-none"
                />
              </div>
            </div>

            <div className="space-y-6 pt-8 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-black text-secondary uppercase tracking-widest flex items-center gap-2">
                  Inclusive Features
                </label>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{includes.length} Active Items</span>
              </div>

              <div className="flex flex-wrap gap-2 min-h-[48px] p-4 bg-accent rounded-xl border-2 border-dashed border-gray-200">
                {includes.length === 0 && <p className="text-[10px] text-gray-300 font-bold uppercase tracking-widest flex items-center h-full">No features registered</p>}
                {includes.map((item, index) => (
                  <div key={index} className="flex items-center gap-2 px-3 py-1.5 bg-white text-secondary rounded-lg text-[10px] font-black uppercase tracking-tight border border-gray-100 shadow-sm animate-fade-in group">
                    {item}
                    <button type="button" onClick={() => removeInclude(index)} className="text-gray-300 hover:text-red-500 transition-colors">
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <input 
                  type="text" 
                  placeholder="Add new feature..."
                  value={newInclude}
                  onChange={(e) => setNewInclude(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddInclude(e)}
                  className="flex-1 px-4 py-3 bg-accent border-2 border-transparent focus:border-primary/20 focus:bg-white rounded-xl outline-none transition-all text-[10px] font-black uppercase tracking-widest"
                />
                <button 
                  type="button"
                  onClick={handleAddInclude}
                  className="px-6 py-3 bg-secondary text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-secondary-dark transition-all shadow-lg shadow-secondary/20 flex items-center gap-2"
                >
                  <Plus size={14} /> ADD
                </button>
              </div>
            </div>

            <div className="pt-8 border-t border-gray-100 flex justify-end">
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
            <h3 className="text-sm font-black text-secondary uppercase tracking-widest border-b border-gray-100 pb-4">Promotional Visual</h3>
            <ImageUpload 
              value={formData.image}
              onChange={(url) => setFormData({...formData, image: url})}
              label="SIGNATURE IMAGE"
            />
            <div className="p-4 bg-accent rounded-xl border-2 border-dashed border-gray-200">
              <p className="text-[10px] font-bold text-gray-400 leading-relaxed text-center uppercase tracking-tighter">
                Visual assets represent the brand first impression. High-resolution orientation recommended.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
