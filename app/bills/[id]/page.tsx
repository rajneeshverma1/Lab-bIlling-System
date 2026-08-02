"use client";

import React, { useEffect, useState, use } from "react";
import Link from "next/link";

interface BillItem {
  name: string;
  price: number;
  quantity: number;
  total: number;
}

interface Bill {
  invoiceNumber: string;
  customerName: string;
  items: BillItem[];
  subtotal: number;
  grandTotal: number;
  createdAt: string;
}

export default function BillDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [bill, setBill] = useState<Bill | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/bills/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setBill(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[300px]">
        <div className="animate-pulse text-zinc-500 text-sm font-mono">Retrieving invoice...</div>
      </div>
    );
  }

  if (!bill) {
    return (
      <div className="text-center py-10">
        <p className="text-red-500 text-sm">Invoice not found.</p>
        <Link href="/bills" className="text-[#ff6600] hover:underline text-sm mt-3 inline-block">Back to invoices</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Action Header */}
      <div className="flex justify-between items-center print:hidden">
        <Link 
          href="/bills" 
          className="text-zinc-400 hover:text-zinc-200 text-sm font-medium transition"
        >
          &larr; Back to Invoices
        </Link>
        <button 
          onClick={() => window.print()}
          className="px-4 py-2 border border-zinc-700 hover:border-zinc-600 rounded-lg text-sm text-zinc-300 font-semibold transition"
        >
          Print Invoice
        </button>
      </div>

      {/* Bill Card */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 space-y-8 text-zinc-100 shadow-xl print:border-none print:shadow-none print:bg-transparent print:p-0">
        {/* Invoice Header */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 border-b border-zinc-800/80 pb-6 print:border-zinc-300">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="w-5 h-5 bg-[#ff6600] flex items-center justify-center text-black font-extrabold text-[10px] rounded-sm print:bg-[#ff6600]">
                Y
              </span>
              <span className="font-semibold text-zinc-100 print:text-black">Lab Billing</span>
            </div>
            <p className="text-xs text-zinc-500 font-mono pt-1 print:text-zinc-600">INVENTORY LOG & BILLING</p>
          </div>
          <div className="text-left sm:text-right space-y-1">
            <div className="text-lg font-bold font-mono tracking-tight text-zinc-100 print:text-black">{bill.invoiceNumber}</div>
            <div className="text-xs text-zinc-500 print:text-zinc-600">
              Date: {new Date(bill.createdAt).toLocaleDateString()} {new Date(bill.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        </div>

        {/* Customer Info */}
        <div className="space-y-1">
          <div className="text-xs text-zinc-500 uppercase tracking-wider font-semibold print:text-zinc-600">Billed To</div>
          <div className="text-base font-semibold text-zinc-200 print:text-black">{bill.customerName}</div>
        </div>

        {/* Line Items */}
        <div className="space-y-3">
          <div className="text-xs text-zinc-500 uppercase tracking-wider font-semibold print:text-zinc-600">Line Items</div>
          <div className="overflow-hidden border border-zinc-800/85 rounded-xl print:border-zinc-300">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-950/60 text-zinc-400 font-medium print:border-zinc-300 print:bg-zinc-100 print:text-black">
                  <th className="px-4 py-3">Accessory</th>
                  <th className="px-4 py-3">Unit Price</th>
                  <th className="px-4 py-3">Quantity</th>
                  <th className="px-4 py-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50 print:divide-zinc-300 print:text-black">
                {bill.items.map((item, i) => (
                  <tr key={i} className="hover:bg-zinc-800/10 transition">
                    <td className="px-4 py-3 font-medium text-zinc-100 print:text-black">{item.name}</td>
                    <td className="px-4 py-3 text-zinc-300 print:text-zinc-700">₹{item.price.toFixed(2)}</td>
                    <td className="px-4 py-3 text-zinc-400 font-mono print:text-zinc-600">{item.quantity}</td>
                    <td className="px-4 py-3 text-right text-zinc-200 font-semibold print:text-black">₹{item.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Totals */}
        <div className="flex justify-end pt-4 border-t border-zinc-800/80 print:border-zinc-300">
          <div className="w-64 space-y-2 text-sm text-zinc-300 print:text-black">
            <div className="flex justify-between">
              <span className="text-zinc-500 print:text-zinc-600">Subtotal</span>
              <span className="font-mono">₹{bill.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-base font-semibold border-t border-zinc-800/80 pt-2 print:border-zinc-300">
              <span className="text-zinc-100 print:text-black">Grand Total</span>
              <span className="text-[#ff6600] font-mono print:text-[#ff6600]">₹{bill.grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
