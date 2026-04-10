"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { 
  LayoutDashboard, 
  BookCheck, 
  MapPin, 
  Users, 
  LogOut,
  Plane,
  Briefcase,
  Ticket
} from "lucide-react";
import { cn } from "@/lib/utils";

export const Sidebar = () => {
  const pathname = usePathname();

  if (pathname === "/login") return null;

  const navigation = [
    {
      title: "Main",
      items: [
        { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
        { icon: BookCheck, label: "Bookings", href: "/bookings" },
      ]
    },
    {
      title: "Management",
      items: [
        { icon: MapPin, label: "Destinations", href: "/destinations" },
        { icon: Briefcase, label: "Packages", href: "/packages" },
        { icon: Ticket, label: "Offers", href: "/banners" },
        { icon: Users, label: "Testimonials", href: "/testimonials" },
      ]
    }
  ];

  return (
    <aside className="w-64 bg-primary flex flex-col h-screen sticky top-0 z-50 shadow-xl shadow-primary/20">
      <div className="p-6">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center text-white">
            <Plane size={20} />
          </div>
          <span className="text-xl font-bold text-white tracking-tight uppercase">
            Robotech
          </span>
        </Link>
      </div>

      <nav className="flex-1 px-6 py-4 overflow-y-auto no-scrollbar space-y-8">
        {navigation.map((group) => (
          <div key={group.title} className="space-y-3">
            <h3 className="text-[11px] font-medium text-white/50 uppercase tracking-widest px-2 mb-2">
              {group.title}
            </h3>
            <div className="space-y-1">
              {group.items.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2.5 rounded-md transition-all duration-200 group",
                    pathname === item.href
                      ? "bg-white/10 text-white"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <item.icon size={18} className={cn(
                    pathname === item.href ? "text-white" : "text-white/40 group-hover:text-white transition-colors"
                  )} />
                  <span className="text-sm font-bold tracking-tight">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-6 border-t border-white/5 bg-secondary-dark/50">
        <button className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-gray-500 hover:bg-red-500/10 hover:text-red-500 transition-all duration-300 group" onClick={() => signOut({ callbackUrl: "/login" })}>
          <LogOut size={16} className="group-hover:scale-110 transition-transform" />
          <span className="text-[10px] font-black uppercase tracking-widest">Terminate Session</span>
        </button>
      </div>
    </aside>
  );
};
