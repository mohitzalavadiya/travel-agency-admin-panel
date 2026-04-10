"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Search, Star, Edit, Trash2, User, Loader2, Quote } from "lucide-react";
import { DeleteModal } from "@/components/DeleteModal";

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, id: "", name: "", loading: false });

  const fetchTestimonials = async () => {
    try {
      const res = await fetch("/api/testimonial");
      const json = await res.json();
      if (json.success) {
        setTestimonials(json.data);
      }
    } catch (err) {
      console.error("Error fetching testimonials", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const handleDelete = async () => {
    const { id } = deleteModal;
    setDeleteModal(prev => ({ ...prev, loading: true }));
    try {
      const res = await fetch(`/api/testimonial/${id}`, { method: "DELETE" });
      if (res.ok) {
        setTestimonials(prev => prev.filter(t => t._id !== id));
        setDeleteModal({ isOpen: false, id: "", name: "", loading: false });
      }
    } catch (err) {
      console.error("Error deleting testimonial", err);
    } finally {
      setDeleteModal(prev => ({ ...prev, loading: false }));
    }
  };

  const filteredTestimonials = testimonials.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.review.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star 
        key={i} 
        size={14} 
        className={i < rating ? "text-amber-400 fill-amber-400" : "text-gray-200"} 
      />
    ));
  };

  if (loading) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-primary" size={40} />
        <p className="text-muted italic text-lg tracking-wide animate-pulse">Listening to traveler voices...</p>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8 animate-fade-in bg-accent min-h-screen">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-heading tracking-tight uppercase">Testimonials</h2>
          <p className="text-xs font-medium text-muted uppercase tracking-widest mt-1">Guest experiences and feedback</p>
        </div>
        <Link 
          href="/testimonials/add" 
          className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-md text-[11px] font-bold hover:bg-primary-dark transition-all shadow-md shadow-primary/20 tracking-wider uppercase"
        >
          <Plus size={16} /> ADD NEW REVIEW
        </Link>
      </div>

      <div className="bg-white rounded-md border border-border shadow-sm overflow-hidden min-h-[60vh]">
        <div className="p-6 border-b border-border flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary transition-colors" size={14} />
            <input 
              type="text" 
              placeholder="Search reviews..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-accent border-transparent focus:bg-white focus:border-primary/20 rounded-md outline-none transition-all w-72 text-xs font-medium"
            />
          </div>
          <div className="text-[10px] font-bold text-muted uppercase tracking-widest">
            {filteredTestimonials.length} Reviews Found
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-accent/50 border-b border-border">
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest">Customer</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest">Review Snippet</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest">Rating</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredTestimonials.length > 0 ? filteredTestimonials.map((t) => (
                <tr key={t._id} className="hover:bg-accent/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full border border-border p-0.5 bg-accent shrink-0 overflow-hidden">
                        {t.image ? (
                          <img 
                            src={t.image} 
                            alt={t.name} 
                            className="w-full h-full object-cover rounded-full" 
                            onError={(e: any) => e.target.src = ""} 
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-muted">
                            <User size={18} />
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-heading uppercase tracking-tight">{t.name}</p>
                        <p className="text-[9px] font-medium text-muted uppercase tracking-widest mt-0.5">{new Date(t.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-[10px] font-medium text-muted leading-relaxed italic line-clamp-1 max-w-xs transition-opacity group-hover:line-clamp-none group-hover:max-w-md">
                      &quot;{t.review}&quot;
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-0.5">
                      {renderStars(t.rating)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                      <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Verified</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link 
                        href={`/testimonials/edit/${t._id}`}
                        className="w-8 h-8 flex items-center justify-center rounded bg-accent text-muted hover:bg-primary/10 hover:text-primary transition-all border border-border/50"
                      >
                        <Edit size={14} />
                      </Link>
                      <button 
                        onClick={() => setDeleteModal({ isOpen: true, id: t._id, name: t.name, loading: false })}
                        className="w-8 h-8 flex items-center justify-center rounded bg-accent text-muted hover:bg-red-50 hover:text-white transition-all border border-border/50"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="px-6 py-32 text-center">
                    <div className="flex flex-col items-center gap-4 opacity-20">
                      <Quote size={48} className="text-gray-400" />
                      <p className="text-sm font-black uppercase tracking-widest">No customer reviews yet</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <DeleteModal 
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, id: "", name: "", loading: false })}
        onConfirm={handleDelete}
        title="Delete Feedback"
        itemName={deleteModal.name}
        loading={deleteModal.loading}
      />
    </div>
  );
}
