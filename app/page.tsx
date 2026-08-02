"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function Dashboard() {
  const [stats, setStats] = useState({ totalProducts: 0, totalBills: 0, totalSales: 0 });
  const [loading, setLoading] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((res) => {
        if (!res.ok) {
          return res.json().then(data => {
            throw new Error(data.error || "Failed to fetch dashboard data");
          });
        }
        return res.json();
      })
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch((err) => {
        setDbError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-100">Overview</h1>
        <p className="text-sm text-zinc-400 mt-1">Real-time status of lab inventory and billing activities.</p>
      </div>

      {dbError && (
        <div className="bg-orange-950/20 border border-orange-800/50 p-4 rounded-xl text-orange-400 text-sm flex flex-col space-y-1">
          <div className="font-semibold">⚠️ MongoDB Connection Error</div>
          <div>{dbError}. Ensure MongoDB is running locally or check your MONGODB_URI in .env.local</div>
        </div>
      )}

      {/* Grid of Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl hover:border-zinc-700 transition">
          <div className="text-xs text-zinc-500 font-medium tracking-wider uppercase">Total Products</div>
          <div className="text-3xl font-bold text-zinc-100 mt-2">{loading ? "..." : stats.totalProducts}</div>
          <div className="text-xs text-zinc-400 mt-2">Accessories currently tracked</div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl hover:border-zinc-700 transition">
          <div className="text-xs text-zinc-500 font-medium tracking-wider uppercase">Total Bills</div>
          <div className="text-3xl font-bold text-zinc-100 mt-2">{loading ? "..." : stats.totalBills}</div>
          <div className="text-xs text-zinc-400 mt-2">Invoices generated in system</div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl hover:border-zinc-700 transition">
          <div className="text-xs text-zinc-500 font-medium tracking-wider uppercase">Total Sales</div>
          <div className="text-3xl font-bold text-[#ff6600] mt-2">₹{loading ? "0" : stats.totalSales.toLocaleString("en-IN")}</div>
          <div className="text-xs text-zinc-400 mt-2">Total gross revenue recorded</div>
        </div>
      </div>

      {/* Quick Actions Panel */}
      <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
        <h3 className="font-semibold text-zinc-200 text-base mb-4">Quick Operations</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          <Link href="/bills/new" className="flex items-center justify-center p-4 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 hover:border-zinc-600 rounded-lg text-sm text-zinc-100 font-medium transition">
            Create New Bill
          </Link>
          <Link href="/products/new" className="flex items-center justify-center p-4 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 hover:border-zinc-600 rounded-lg text-sm text-zinc-100 font-medium transition">
            Add Product to Stock
          </Link>
          <Link href="/bills" className="flex items-center justify-center p-4 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 hover:border-zinc-600 rounded-lg text-sm text-zinc-100 font-medium transition">
            View Billing Logs
          </Link>
        </div>
      </div>
    </div>
  );
}
