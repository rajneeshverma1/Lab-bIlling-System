"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewProduct() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", category: "", price: "", quantity: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          quantity: Number(form.quantity),
        }),
      });
      if (res.ok) {
        router.push("/products");
      } else {
        alert("Failed to save product");
      }
    } catch (err) {
      alert("Error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-lg mx-auto">
      <div>
        <Link href="/products" className="text-zinc-400 hover:text-zinc-200 text-sm font-medium transition">&larr; Back to list</Link>
        <h1 className="text-2xl font-bold text-zinc-100 mt-3">Add Product</h1>
        <p className="text-sm text-zinc-400 mt-1">Register a new lab accessory to the catalog.</p>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
        <form onSubmit={submit} className="space-y-5 text-sm">
          <div>
            <label className="block text-zinc-400 font-medium mb-1.5">Product Name</label>
            <input 
              required 
              type="text" 
              placeholder="e.g. Logitech Wireless Mouse"
              className="bg-zinc-950 border border-zinc-800 focus:border-zinc-700 focus:outline-none rounded-lg px-4 py-2 text-sm text-zinc-100 w-full transition" 
              value={form.name} 
              onChange={(e) => setForm({...form, name: e.target.value})} 
            />
          </div>
          <div>
            <label className="block text-zinc-400 font-medium mb-1.5">Category</label>
            <input 
              required 
              type="text" 
              placeholder="e.g. Mouse, Keyboard, Cables"
              className="bg-zinc-950 border border-zinc-800 focus:border-zinc-700 focus:outline-none rounded-lg px-4 py-2 text-sm text-zinc-100 w-full transition" 
              value={form.category} 
              onChange={(e) => setForm({...form, category: e.target.value})} 
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-zinc-400 font-medium mb-1.5">Price (₹)</label>
              <input 
                required 
                type="number" 
                min="0"
                placeholder="0"
                className="bg-zinc-950 border border-zinc-800 focus:border-zinc-700 focus:outline-none rounded-lg px-4 py-2 text-sm text-zinc-100 w-full transition" 
                value={form.price} 
                onChange={(e) => setForm({...form, price: e.target.value})} 
              />
            </div>
            <div>
              <label className="block text-zinc-400 font-medium mb-1.5">Stock Quantity</label>
              <input 
                required 
                type="number" 
                min="0"
                placeholder="0"
                className="bg-zinc-950 border border-zinc-800 focus:border-zinc-700 focus:outline-none rounded-lg px-4 py-2 text-sm text-zinc-100 w-full transition" 
                value={form.quantity} 
                onChange={(e) => setForm({...form, quantity: e.target.value})} 
              />
            </div>
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#ff6600] text-black font-semibold py-2.5 rounded-lg hover:bg-[#ff8533] disabled:opacity-50 transition mt-2"
          >
            {loading ? "Saving..." : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
}
