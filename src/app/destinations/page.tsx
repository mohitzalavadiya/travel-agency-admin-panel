"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Search, MapPin, Edit, Trash2, DollarSign, Loader2 } from "lucide-react";
import { DeleteModal } from "@/components/DeleteModal";

export default function DestinationsPage() {
  const [destinations, setDestinations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, id: "", name: "", loading: false });

  const fetchDestinations = async () => {
    try {
      const res = await fetch("/api/destination");
      const json = await res.json();
      if (json.success) {
        setDestinations(json.data);
      }
    } catch (err) {
      console.error("Error fetching destinations", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDestinations();
  }, []);

  const handleDelete = async () => {
    const { id } = deleteModal;
    setDeleteModal(prev => ({ ...prev, loading: true }));
    try {
      const res = await fetch(`/api/destination/${id}`, { method: "DELETE" });
      if (res.ok) {
        setDestinations(prev => prev.filter(d => d._id !== id));
        setDeleteModal({ isOpen: false, id: "", name: "", loading: false });
      }
    } catch (err) {
      console.error("Error deleting destination", err);
    } finally {
      setDeleteModal(prev => ({ ...prev, loading: false }));
    }
  };

  const filteredDestinations = destinations.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-primary" size={40} />
        <p className="text-muted italic text-lg tracking-wide animate-pulse">Gathering paradise locations...</p>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8 animate-fade-in bg-accent min-h-screen">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-heading tracking-tight uppercase">Destinations</h2>
          <p className="text-xs font-medium text-muted uppercase tracking-widest mt-1">Manage global travel locations</p>
        </div>
        <Link 
          href="/destinations/add" 
          className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-md text-[11px] font-bold hover:bg-primary-dark transition-all shadow-md shadow-primary/20 tracking-wider uppercase"
        >
          <Plus size={16} /> ADD NEW DESTINATION
        </Link>
      </div>

      <div className="bg-white rounded-md border border-border shadow-sm overflow-hidden min-h-[60vh]">
        <div className="p-6 border-b border-border flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary transition-colors" size={14} />
            <input 
              type="text" 
              placeholder="Search destinations..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-accent border-transparent focus:bg-white focus:border-primary/20 rounded-md outline-none transition-all w-72 text-xs font-medium"
            />
          </div>
          <div className="text-[10px] font-bold text-muted uppercase tracking-widest">
            Showing {filteredDestinations.length} results
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-accent/50 border-b border-border">
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest">Location</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest">Type</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredDestinations.length > 0 ? filteredDestinations.map((dest) => (
                <tr key={dest._id} className="hover:bg-accent/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-md border border-border bg-accent overflow-hidden group-hover:shadow-md transition-shadow">
                        <img 
                          src={dest.image} 
                          alt={dest.name} 
                          className="w-full h-full object-cover rounded-sm" 
                          onError={(e: any) => e.target.src = "https://images.pexels.com/photos/2161449/pexels-photo-2161449.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"}
                        />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-heading uppercase tracking-tight">{dest.name}</p>
                        <p className="text-[10px] font-medium text-muted uppercase tracking-widest mt-0.5 max-w-[200px] truncate">{dest.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] font-bold px-2 py-1 bg-accent text-muted rounded uppercase tracking-wider border border-border/50">
                      REMOTE ESCAPE
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                      <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Published</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link 
                        href={`/destinations/edit/${dest._id}`}
                        className="w-8 h-8 flex items-center justify-center rounded bg-accent text-muted hover:bg-primary/10 hover:text-primary transition-all border border-border/50 shadow-sm"
                      >
                        <Edit size={14} />
                      </Link>
                      <button 
                        onClick={() => setDeleteModal({ isOpen: true, id: dest._id, name: dest.name, loading: false })}
                        className="w-8 h-8 flex items-center justify-center rounded bg-accent text-muted hover:bg-red-50 hover:text-white transition-all border border-border/50 shadow-sm"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={4} className="px-6 py-32 text-center">
                    <div className="flex flex-col items-center gap-4 opacity-20">
                      <Search size={48} className="text-gray-400" />
                      <p className="text-sm font-black uppercase tracking-widest">No destinations recorded</p>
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
        title="Delete Paradise"
        itemName={deleteModal.name}
        loading={deleteModal.loading}
      />
    </div>
  );
}
