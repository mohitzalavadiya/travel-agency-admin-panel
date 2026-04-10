import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { Navbar } from "@/components/Navbar";
import { NextAuthProvider } from "@/components/SessionProvider";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "TravelAgency | Admin Panel",
  description: "Manage your travel agency with ease.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="bg-accent font-sans text-heading min-h-screen flex antialiased">
        <NextAuthProvider>
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0">
            <Navbar />
            <main className="flex-1 p-6 md:p-10 overflow-y-auto">
              {children}
            </main>
          </div>
        </NextAuthProvider>
      </body>
    </html>
  );
}
