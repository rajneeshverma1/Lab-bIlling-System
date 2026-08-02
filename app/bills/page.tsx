"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface Bill {
  _id: string;
  invoiceNumber: string;
  customerName: string;
  grandTotal: number;
  createdAt: string;
}

export default function BillsPage() {
  const [bills, setBills] = useState<Bill[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/bills?search=${search}`)
      .then((res) => {
        if (!res.ok) {
          return res.json().then(data => {
            throw new Error(data.error || "Failed to fetch bills");
          });
        }
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setBills(data);
          setDbError(null);
        } else {
          setBills([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        setDbError(err.message);
        setBills([]);
        setLoading(false);
      });
  }, [search]);

  return (
    <div className="space-y-6">
      {/* Title & Action */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Invoices</h1>
          <p className="text-sm text-zinc-400 mt-1">Audit, search, and view all system invoices.</p>
        </div>
        <Link 
          href="/bills/new" 
          className="inline-flex items-center px-4 py-2 bg-[#ff6600] text-black font-semibold text-sm rounded-lg hover:bg-[#ff8533] transition"
        >
          Create Invoice
        </Link>
      </div>

      {dbError && (
        <div className="bg-orange-950/20 border border-orange-800/50 p-4 rounded-xl text-orange-400 text-sm flex flex-col space-y-1">
          <div className="font-semibold">⚠️ MongoDB Connection Error</div>
          <div>{dbError}. Ensure MongoDB is running locally or check your MONGODB_URI in .env.local</div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
        <input 
          type="text" 
          placeholder="Search by customer name or invoice number..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)}
          className="bg-zinc-950 border border-zinc-800 focus:border-zinc-700 focus:outline-none rounded-lg px-4 py-2 text-sm text-zinc-100 placeholder-zinc-500 w-full sm:w-96 transition"
        />
      </div>

      {/* Table Container */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-zinc-500 font-mono text-sm">Querying billing ledger...</div>
        ) : bills.length === 0 ? (
          <div className="p-8 text-center text-zinc-500 text-sm">
            {dbError ? "Database offline. Unable to query bills." : "No invoices found. Generate a new bill first."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-400 font-medium">
                  <th className="px-6 py-4">Invoice #</th>
                  <th className="px-6 py-4">Customer Name</th>
                  <th className="px-6 py-4">Total Amount</th>
                  <th className="px-6 py-4">Issued At</th>
                  <th className="px-6 py-4 text-right">Invoice Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {bills.map((b) => (
                  <tr key={b._id} className="hover:bg-zinc-800/30 transition">
                    <td className="px-6 py-4 font-mono font-medium text-zinc-100">{b.invoiceNumber}</td>
                    <td className="px-6 py-4 text-zinc-300">{b.customerName}</td>
                    <td className="px-6 py-4 text-[#ff6600] font-semibold">₹{b.grandTotal.toFixed(2)}</td>
                    <td className="px-6 py-4 text-zinc-400">
                      {new Date(b.createdAt).toLocaleDateString()} {new Date(b.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link 
                        href={`/bills/${b._id}`} 
                        className="text-zinc-400 hover:text-zinc-100 font-medium text-sm transition"
                      >
                        View Invoice &rarr;
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
