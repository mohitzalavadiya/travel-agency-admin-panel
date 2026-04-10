"use client";

import React, { useEffect, useState } from "react";
import { 
  Users, 
  BookOpen, 
  TrendingUp, 
  DollarSign, 
  Loader2,
  MapPin
} from "lucide-react";

interface Booking {
  _id: string;
  status: "pending" | "confirmed" | "cancelled";
}
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from "recharts";

const mockTrendData = [
  { name: "Jan", bookings: 12 },
  { name: "Feb", bookings: 19 },
  { name: "Mar", bookings: 15 },
  { name: "Apr", bookings: 22 },
  { name: "May", bookings: 30 },
  { name: "Jun", bookings: 45 },
];

const mockDestData = [
  { name: "Paris", count: 25 },
  { name: "Bali", count: 18 },
  { name: "Santorini", count: 22 },
  { name: "Swiss Alps", count: 15 },
  { name: "Kyoto", count: 12 },
];

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalBookings: 0,
    confirmedBookings: 0,
    pendingBookings: 0,
    revenue: "$42,500",
    growth: "+12.5%"
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch("/api/bookings");
        const json = await response.json();
        if (json.success) {
          const bookings = json.data;
          setStats(prev => ({
            ...prev,
            totalBookings: bookings.length,
            confirmedBookings: bookings.filter((b: Booking) => b.status === "confirmed").length,
            pendingBookings: bookings.filter((b: Booking) => b.status === "pending").length,
          }));
        }
      } catch (error) {
        console.error("Failed to fetch stats", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-primary" size={40} />
        <p className="text-muted italic text-lg tracking-wide animate-pulse">Designing your growth dashboard...</p>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-10 animate-fade-in bg-accent min-h-screen">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-heading tracking-tight uppercase">Performance Overview</h2>
          <p className="text-xs font-medium text-muted uppercase tracking-widest">Real-time analytics & booking data</p>
        </div>
        <button className="px-5 py-2 bg-white border border-border text-heading text-[11px] font-bold rounded-md hover:bg-gray-50 transition-all shadow-sm uppercase tracking-wider">
          DOWNLOAD REPORT
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard 
          icon={BookOpen} 
          label="Total Bookings" 
          value={stats.totalBookings} 
          trend="+18%" 
          positive={true} 
        />
        <StatCard 
          icon={TrendingUp} 
          label="Confirmed" 
          value={stats.confirmedBookings} 
          trend="+5%" 
          positive={true} 
        />
        <StatCard 
          icon={Users} 
          label="Travelers" 
          value={stats.pendingBookings} 
          trend="-2%" 
          positive={false} 
        />
        <StatCard 
          icon={DollarSign} 
          label="Revenue" 
          value={stats.revenue} 
          trend={stats.growth} 
          positive={true} 
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-md shadow-sm border border-border">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-heading tracking-tight uppercase">Booking Trends</h3>
              <p className="text-[10px] font-medium text-muted uppercase tracking-widest mt-1">Monthly performance analysis</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-accent rounded text-[10px] font-bold text-muted uppercase tracking-wider">
              Last 6 Months
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockTrendData}>
                <defs>
                  <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: "#9CA3AF", fontSize: 10, fontWeight: 700 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: "#9CA3AF", fontSize: 10, fontWeight: 700 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: "12px", 
                    border: "1px solid #F3F4F6", 
                    boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
                    padding: "12px",
                    fontSize: "12px",
                    fontWeight: "bold"
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="bookings" 
                  stroke="#6366f1" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorBookings)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-lg font-black text-secondary tracking-tight uppercase">Top Hubs</h3>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Most visited locations</p>
            </div>
            <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center text-primary">
              <MapPin size={18} />
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockDestData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F3F4F6" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: "#6B7280", fontSize: 11, fontWeight: 700 }}
                  width={80}
                />
                <Tooltip 
                  cursor={{ fill: "#F9FAFB", radius: 8 }}
                  contentStyle={{ borderRadius: "12px", border: "1px solid #F3F4F6", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
                />
                <Bar 
                  dataKey="count" 
                  fill="#6366f1" 
                  radius={[0, 6, 6, 0]} 
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, trend, positive }: { icon: React.ElementType, label: string, value: string | number, trend: string, positive: boolean }) {
  return (
    <div className="bg-white p-5 rounded-md border border-border hover:border-primary/20 transition-all duration-300 group shadow-sm">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 bg-accent rounded-md flex items-center justify-center text-muted group-hover:text-primary transition-colors border border-border/50">
            <Icon size={20} />
          </div>
          <div className={`text-[10px] font-bold px-2 py-0.5 rounded ${positive ? "bg-emerald-50 text-emerald-600 border border-emerald-100/50" : "bg-red-50 text-red-600 border border-red-100/50"}`}>
            {trend}
          </div>
        </div>
        <div>
          <h4 className="text-[10px] font-bold text-muted uppercase tracking-widest mb-1">{label}</h4>
          <p className="text-2xl font-bold text-heading tracking-tighter">{value}</p>
        </div>
      </div>
    </div>
  );
}
