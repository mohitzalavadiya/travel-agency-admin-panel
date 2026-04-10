"use client";

import React, { useEffect, useState } from "react";
import { 
  Search, 
  Filter, 
  Trash2, 
  CheckCircle, 
  Clock, 
  MoreVertical,
  Download,
  Mail,
  Phone,
  Calendar,
  Users,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function BookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDestination, setFilterDestination] = useState("All");

  const fetchData = async () => {
    try {
      const response = await fetch("/api/bookings");
      const json = await response.json();
      if (json.success) {
        setBookings(json.data);
      }
    } catch (error) {
      console.error("Error fetching bookings", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        body: JSON.stringify({ id, action: "status", status: newStatus }),
      });
      if (response.ok) {
        setBookings(prev => prev.map(b => b._id === id ? { ...b, status: newStatus } : b));
      }
    } catch (error) {
      console.error("Error updating status", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this booking?")) return;
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        body: JSON.stringify({ id, action: "delete" }),
      });
      if (response.ok) {
        setBookings(prev => prev.filter(b => b._id !== id));
      }
    } catch (error) {
      console.error("Error deleting booking", error);
    }
  };

  const exportToCSV = () => {
    const headers = ["Name", "Email", "Phone", "Destination", "Date", "People", "Status"];
    const rows = bookings.map(b => [
      b.name, 
      b.email, 
      b.phone, 
      b.destination, 
      new Date(b.travelDate).toLocaleDateString(), 
      b.people, 
      b.status
    ]);
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "travel_bookings.csv");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          b.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          b.destination.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterDestination === "All" || b.destination === filterDestination;
    return matchesSearch && matchesFilter;
  });

  const uniqueDestinations = ["All", ...Array.from(new Set(bookings.map(b => b.destination)))];

  if (loading) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-primary" size={40} />
        <p className="text-muted italic text-lg tracking-wide animate-pulse">Gathering all traveler requests...</p>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8 animate-fade-in bg-accent min-h-screen">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-heading tracking-tight uppercase">Bookings</h2>
          <p className="text-xs font-medium text-muted uppercase tracking-widest mt-1">Manage traveler requests and schedules</p>
        </div>
        <button 
          onClick={exportToCSV}
          className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-md text-[11px] font-bold hover:bg-primary-dark transition-all shadow-md shadow-primary/20 tracking-wider uppercase"
        >
          <Download size={16} /> EXPORT CSV
        </button>
      </div>

      <div className="bg-white rounded-md border border-border shadow-sm overflow-hidden min-h-[60vh] flex flex-col">
        <div className="p-6 border-b border-border flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative group flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary transition-colors" size={14} />
              <input 
                type="text" 
                placeholder="Search by name, email, or destination..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-accent border-transparent focus:bg-white focus:border-primary/20 rounded-md outline-none transition-all text-xs font-medium"
              />
            </div>
            <div className="flex items-center gap-2 px-3 py-2 bg-accent rounded-md border border-border/50 hover:border-primary/20 transition-all">
              <Filter size={14} className="text-muted" />
              <select 
                value={filterDestination}
                onChange={(e) => setFilterDestination(e.target.value)}
                className="bg-transparent outline-none text-[10px] font-bold text-heading uppercase tracking-widest cursor-pointer min-w-[120px]"
              >
                {uniqueDestinations.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          </div>
          <div className="text-[10px] font-bold text-muted uppercase tracking-widest">
            {filteredBookings.length} Requests Found
          </div>
        </div>

        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-accent/50 border-b border-border">
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest">Traveler</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest">Destination</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest">Schedule</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredBookings.length > 0 ? filteredBookings.map((booking) => (
                <tr key={booking._id} className="hover:bg-accent/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-md border border-border p-1 bg-accent shrink-0 flex items-center justify-center text-primary font-bold text-sm">
                        {booking.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-heading uppercase tracking-tight">{booking.name}</p>
                        <p className="text-[9px] font-medium text-muted uppercase tracking-widest mt-0.5">{booking.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <MapPin size={12} className="text-muted" />
                      <span className="text-xs font-bold text-heading uppercase tracking-widest">{booking.destination}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-heading space-x-2">
                        <Calendar size={12} className="inline text-muted/40 mr-1" />
                        {new Date(booking.travelDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </span>
                      <span className="text-[9px] font-medium text-muted uppercase tracking-widest">
                        <Users size={12} className="inline text-muted/20 mr-1" />
                        {booking.people} {booking.people === "1" ? "Traveler" : "Travelers"}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => handleStatusChange(booking._id, booking.status === "pending" ? "confirmed" : "pending")}
                      className={cn(
                        "flex items-center gap-2 px-3 py-1.5 rounded text-[9px] font-bold tracking-[1px] transition-all border",
                        booking.status === "confirmed" 
                          ? "bg-emerald-50 text-emerald-600 border-emerald-100" 
                          : "bg-amber-50 text-amber-600 border-amber-100"
                      )}
                    >
                      {booking.status === "confirmed" ? <CheckCircle size={12} /> : <Clock size={12} />}
                      {booking.status.toUpperCase()}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="w-8 h-8 flex items-center justify-center rounded bg-accent text-muted hover:bg-primary/10 hover:text-primary transition-all border border-border/50 shadow-sm">
                        <ExternalLink size={14} />
                      </button>
                      <button 
                        onClick={() => handleDelete(booking._id)}
                        className="w-8 h-8 flex items-center justify-center rounded bg-accent text-muted hover:bg-red-50 hover:text-white transition-all border border-border/50 shadow-sm"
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
                      <Search size={48} className="text-gray-400" />
                      <p className="text-sm font-black uppercase tracking-widest">No matching bookings found</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="p-6 bg-accent/30 border-t border-border flex items-center justify-between">
          <span className="text-[10px] font-bold text-muted uppercase tracking-widest">
            Showing {filteredBookings.length} of {bookings.length} Registered Requests
          </span>
          <div className="flex items-center gap-2">
            <button className="p-1.5 hover:bg-white rounded text-muted transition-all border border-transparent hover:border-border">
              <ChevronLeft size={14} />
            </button>
            <span className="px-3 py-1 bg-white rounded text-[10px] font-bold text-heading border border-border">01</span>
            <button className="p-1.5 hover:bg-white rounded text-muted transition-all border border-transparent hover:border-border">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
