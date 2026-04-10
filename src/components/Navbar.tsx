"use client";

import React from "react";
import { Bell, Search, UserCircle, LogOut } from "lucide-react";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const pathname = usePathname();
  const { data: session } = useSession();

  const getBreadcrumbs = (path: string) => {
    const parts = path.split("/").filter(Boolean);
    const crumbs = [{ label: "Robotech", href: "/dashboard" }];
    
    parts.forEach((part, index) => {
      const href = "/" + parts.slice(0, index + 1).join("/");
      // Skip if it is the root /dashboard which we already added manually above
      if (href === "/dashboard") return;
      
      crumbs.push({
        label: part.charAt(0).toUpperCase() + part.slice(1),
        href
      });
    });
    
    return crumbs;
  };

  if (pathname === "/login") return null;

  const breadcrumbs = getBreadcrumbs(pathname);

  return (
    <header className="h-16 bg-white border-b border-gray-100 sticky top-0 z-40 flex items-center justify-between px-8">
      <div className="flex items-center gap-6">
        <button className="text-gray-400 hover:text-primary transition-colors lg:hidden">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </button>
        
        <div className="flex items-center gap-2">
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={crumb.href}>
              {index > 0 && <span className="text-gray-300">/</span>}
              <Link 
                href={crumb.href} 
                className={cn(
                  "transition-colors hover:text-primary uppercase tracking-widest text-[10px] font-bold",
                  index === breadcrumbs.length - 1 ? "text-heading" : "text-muted"
                )}
              >
                {crumb.label}
              </Link>
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="hidden md:flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary text-[11px] font-bold rounded-md hover:bg-primary hover:text-white transition-all tracking-wider uppercase">
          <span className="text-sm font-light">+</span> NEW TASK
        </button>

        <div className="flex items-center gap-2">
          {[Search, Bell, UserCircle].map((Icon, i) => (
            <button key={i} className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-50 hover:text-primary transition-all relative">
              <Icon size={18} />
              {i === 1 && <span className="absolute top-2 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>}
            </button>
          ))}
        </div>

        <div className="h-8 w-px bg-gray-100 mx-2"></div>

        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => signOut({ callbackUrl: "/login" })}>
          <div className="flex flex-col items-end">
            <span className="text-xs font-bold text-heading leading-none mb-0.5 uppercase tracking-tight">
              {session?.user?.name?.split(" ")[0] || "ADMIN"}
            </span>
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest leading-none">
              Online
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-primary group-hover:text-white transition-all duration-500 overflow-hidden relative">
             <UserCircle size={24} className="group-hover:opacity-0 transition-opacity" />
             <LogOut size={20} className="absolute opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </div>
    </header>
  );
};
