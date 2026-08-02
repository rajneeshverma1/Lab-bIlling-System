import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import React from "react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lab Accessories Billing System",
  description: "College Mini Project - Computer Lab Accessories Billing System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-zinc-950 text-zinc-100 antialiased min-h-screen flex flex-col md:flex-row`}>
        {/* Sidebar Nav */}
        <aside className="w-full md:w-64 bg-zinc-900 border-b md:border-b-0 md:border-r border-zinc-800 flex flex-col shrink-0">
          <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-6 h-6 bg-[#ff6600] flex items-center justify-center text-black font-extrabold text-xs rounded-sm">
                Y
              </span>
              <span className="font-semibold tracking-tight text-zinc-100">Lab Billing</span>
            </div>
            <span className="text-[10px] bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-full border border-zinc-700">v1.0</span>
          </div>

          <nav className="flex-1 p-4 space-y-1.5">
            <Link 
              href="/" 
              className="flex items-center space-x-3 px-3 py-2 rounded-lg text-zinc-300 hover:text-zinc-100 hover:bg-zinc-800/60 transition-all border border-transparent hover:border-zinc-800"
            >
              <span>Dashboard</span>
            </Link>
            <Link 
              href="/products" 
              className="flex items-center space-x-3 px-3 py-2 rounded-lg text-zinc-300 hover:text-zinc-100 hover:bg-zinc-800/60 transition-all border border-transparent hover:border-zinc-800"
            >
              <span>Products</span>
            </Link>
            <Link 
              href="/bills/new" 
              className="flex items-center space-x-3 px-3 py-2 rounded-lg text-zinc-300 hover:text-zinc-100 hover:bg-zinc-800/60 transition-all border border-transparent hover:border-zinc-800"
            >
              <span>Create Bill</span>
            </Link>
            <Link 
              href="/bills" 
              className="flex items-center space-x-3 px-3 py-2 rounded-lg text-zinc-300 hover:text-zinc-100 hover:bg-zinc-800/60 transition-all border border-transparent hover:border-zinc-800"
            >
              <span>Bills History</span>
            </Link>
          </nav>

          <div className="p-4 border-t border-zinc-800 text-center text-xs text-zinc-500">
            Computer Lab Mini Project
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-6 md:p-10 overflow-y-auto bg-zinc-950">
          <div className="max-w-5xl mx-auto space-y-8">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
