"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Search, Image as ImageIcon, Link as LinkIcon, Edit, Trash2, Loader2, Ticket } from "lucide-react";
import Image from "next/image";
import { DeleteModal } from "@/components/DeleteModal";

interface Banner {
  _id: string;
  title: string;
  subtitle?: string;
  image: string;
  isActive: boolean;
  discountCode?: string;
  link?: string;
}

export default function BannersPage() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, id: "", name: "", loading: false });

  const fetchBanners = async () => {
    try {
      const res = await fetch("/api/banner");
      const json = await res.json();
      if (json.success) {
        setBanners(json.data);
      }
    } catch (err) {
      console.error("Error fetching banners", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const toggleStatus = async (id: string, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/banner/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !currentStatus }),
      });
      if (res.ok) {
        setBanners(prev => prev.map(b => b._id === id ? { ...b, isActive: !currentStatus } : b));
      }
    } catch (err) {
      console.error("Error toggling banner status", err);
    }
  };

  const handleDelete = async () => {
    const { id } = deleteModal;
    setDeleteModal(prev => ({ ...prev, loading: true }));
    try {
      const res = await fetch(`/api/banner/${id}`, { method: "DELETE" });
      if (res.ok) {
        setBanners(prev => prev.filter(b => b._id !== id));
        setDeleteModal({ isOpen: false, id: "", name: "", loading: false });
      }
    } catch (err) {
      console.error("Error deleting banner", err);
    } finally {
      setDeleteModal(prev => ({ ...prev, loading: false }));
    }
  };

  const filteredBanners = banners.filter(b => 
    b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (b.subtitle && b.subtitle.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (loading) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-primary" size={40} />
        <p className="text-gray-400 font-medium font-serif italic text-lg tracking-wide animate-pulse">Syncing marketing assets...</p>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8 animate-fade-in bg-accent min-h-screen">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-secondary tracking-tight uppercase">Campaign Assets</h2>
          <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
            <span>Marketing</span>
            <span className="text-gray-300">/</span>
            <span className="text-primary text-[10px]">Banners Registry</span>
          </div>
        </div>
        <Link 
          href="/banners/add" 
          className="flex items-center gap-2 px-6 py-3 bg-secondary text-white rounded-xl text-xs font-black hover:bg-secondary-dark transition-all shadow-xl shadow-secondary/20 active:scale-95 uppercase tracking-widest"
        >
          <Plus size={16} /> NEW CAMPAIGN
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10 gap-4">
          <div className="relative flex-1 max-w-md group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={14} />
            <input 
              type="text" 
              placeholder="FILTER BY HEADLINE OR SUBTITLE..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-accent border-transparent focus:border-primary/20 focus:bg-white rounded-md outline-none transition-all text-[10px] font-bold tracking-widest"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-gray-300 uppercase tracking-[2px]">Count:</span>
            <span className="text-[10px] font-bold text-secondary uppercase bg-accent px-2 py-1 rounded-md">{filteredBanners.length}</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-accent/50">
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest">Visual</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest">Marketing Copy</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest">Type</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest text-center">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredBanners.map((banner) => (
                <tr key={banner._id} className="hover:bg-accent/30 transition-colors group">
                  <td className="p-6">
                    <div className="relative w-32 h-16 rounded-lg overflow-hidden border border-gray-100 bg-accent group-hover:shadow-md transition-shadow">
                      <Image 
                        src={banner.image || "https://images.pexels.com/photos/3225528/pexels-photo-3225528.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"} 
                        alt={banner.title} 
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700" 
                      />
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="space-y-1">
                      <p className="text-xs font-black text-secondary uppercase tracking-tight line-clamp-1">{banner.title}</p>
                      {banner.subtitle && (
                        <p className="text-[10px] font-bold text-gray-400 truncate max-w-[200px]">
                          {banner.subtitle}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Ticket size={12} className="text-primary" />
                        <span className="text-[10px] font-black text-secondary tracking-widest uppercase">{banner.discountCode || "NO CODE"}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <LinkIcon size={12} className="text-gray-300" />
                        <span className="text-[10px] font-bold text-gray-400 truncate max-w-[150px]">{banner.link}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <button 
                      onClick={() => toggleStatus(banner._id, banner.isActive)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${banner.isActive ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : "bg-gray-50 text-gray-400 border border-gray-100 hover:text-secondary hover:border-gray-200"}`}
                    >
                      <div className={`w-1.5 h-1.5 rounded-full ${banner.isActive ? "bg-emerald-500 animate-pulse" : "bg-gray-300"}`} />
                      {banner.isActive ? "Live" : "Draft"}
                    </button>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center justify-end gap-2">
                      <Link 
                        href={`/banners/edit/${banner._id}`}
                        className="p-2 text-gray-400 hover:text-secondary hover:bg-accent rounded-lg transition-all"
                      >
                        <Edit size={16} />
                      </Link>
                      <button 
                        onClick={() => setDeleteModal({ isOpen: true, id: banner._id, name: banner.title, loading: false })}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredBanners.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-20 text-center text-gray-400">
                    <div className="flex flex-col items-center gap-3">
                      <ImageIcon size={32} className="opacity-20" />
                      <p className="text-[10px] font-black uppercase tracking-[3px]">Target search returned zero assets</p>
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
        title="Remove Promotion"
        itemName={deleteModal.name}
        loading={deleteModal.loading}
      />
    </div>
  );
}
