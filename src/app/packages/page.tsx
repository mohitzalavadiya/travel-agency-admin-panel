"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Search, MapPin, Edit, Trash2, Loader2, Plane } from "lucide-react";
import Image from "next/image";
import { DeleteModal } from "@/components/DeleteModal";

interface Package {
  _id: string;
  title: string;
  location: string;
  image: string;
  price: number;
  duration: string;
}

export default function PackagesPage() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, id: "", name: "", loading: false });

  const fetchPackages = async () => {
    try {
      const res = await fetch("/api/package");
      const json = await res.json();
      if (json.success) {
        setPackages(json.data);
      }
    } catch (err) {
      console.error("Error fetching packages", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const handleDelete = async () => {
    const { id } = deleteModal;
    setDeleteModal(prev => ({ ...prev, loading: true }));
    try {
      const res = await fetch(`/api/package/${id}`, { method: "DELETE" });
      if (res.ok) {
        setPackages(prev => prev.filter(p => p._id !== id));
        setDeleteModal({ isOpen: false, id: "", name: "", loading: false });
      }
    } catch (err) {
      console.error("Error deleting package", err);
    } finally {
      setDeleteModal(prev => ({ ...prev, loading: false }));
    }
  };

  const filteredPackages = packages.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-primary" size={40} />
        <p className="text-muted italic text-lg tracking-wide animate-pulse">Curating exclusive deals...</p>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8 animate-fade-in bg-accent min-h-screen">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-heading tracking-tight uppercase">Packages</h2>
          <p className="text-xs font-medium text-muted uppercase tracking-widest mt-1">Manage curated travel experiences</p>
        </div>
        <Link 
          href="/packages/add" 
          className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-md text-[11px] font-bold hover:bg-primary-dark transition-all shadow-md shadow-primary/20 tracking-wider uppercase"
        >
          <Plus size={16} /> CREATE PACKAGE
        </Link>
      </div>

      <div className="bg-white rounded-md border border-border shadow-sm overflow-hidden min-h-[60vh]">
        <div className="p-6 border-b border-border flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary transition-colors" size={14} />
            <input 
              type="text" 
              placeholder="Search packages..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-accent border-transparent focus:bg-white focus:border-primary/20 rounded-md outline-none transition-all w-72 text-xs font-medium"
            />
          </div>
          <div className="text-[10px] font-bold text-muted uppercase tracking-widest">
            Showing {filteredPackages.length} results
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-accent/50 border-b border-border">
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest text-left">Package Details</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest text-left">Pricing</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest text-left">Duration</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest text-left">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredPackages.length > 0 ? filteredPackages.map((pkg) => (
                <tr key={pkg._id} className="hover:bg-accent/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="relative w-12 h-12 rounded-md overflow-hidden border border-border bg-accent group-hover:shadow-md transition-shadow">
                        <Image 
                          src={pkg.image || "https://images.pexels.com/photos/3225528/pexels-photo-3225528.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"} 
                          alt={pkg.title} 
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-700" 
                        />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-heading uppercase tracking-tight line-clamp-1">{pkg.title}</p>
                        <p className="text-[10px] font-medium text-muted uppercase tracking-widest mt-0.5"><MapPin size={10} className="inline mr-1" />{pkg.location}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-left">
                    <span className="text-xs font-bold text-heading">${pkg.price.toLocaleString()}</span>
                  </td>
                  <td className="px-6 py-4 text-left">
                    <span className="text-[10px] font-bold px-2 py-1 bg-accent text-muted rounded uppercase tracking-wider">
                      {pkg.duration}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-left">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                      <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Active Deal</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link 
                        href={`/packages/edit/${pkg._id}`}
                        className="w-8 h-8 flex items-center justify-center rounded bg-accent text-muted hover:bg-primary/10 hover:text-primary transition-all border border-border/50"
                      >
                        <Edit size={14} />
                      </Link>
                      <button 
                        onClick={() => setDeleteModal({ isOpen: true, id: pkg._id, name: pkg.title, loading: false })}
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
                      <Plane size={48} className="text-gray-400" />
                      <p className="text-sm font-black uppercase tracking-widest">No signature packages found</p>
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
        title="Burn Package"
        itemName={deleteModal.name}
        loading={deleteModal.loading}
      />
    </div>
  );
}
