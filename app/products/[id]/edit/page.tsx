"use client";

import React, { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const [form, setForm] = useState({ name: "", category: "", price: "", quantity: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setForm({
          name: data.name || "",
          category: data.category || "",
          price: data.price ? String(data.price) : "",
          quantity: data.quantity ? String(data.quantity) : "",
        });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "PUT",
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
        alert("Failed to update product");
      }
    } catch (err) {
      alert("Error occurred");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[300px]">
        <div className="animate-pulse text-zinc-500 text-sm font-mono">Loading product configuration...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-lg mx-auto">
      <div>
        <Link href="/products" className="text-zinc-400 hover:text-zinc-200 text-sm font-medium transition">&larr; Back to list</Link>
        <h1 className="text-2xl font-bold text-zinc-100 mt-3">Edit Product</h1>
        <p className="text-sm text-zinc-400 mt-1">Configure properties for the accessory.</p>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
        <form onSubmit={submit} className="space-y-5 text-sm">
          <div>
            <label className="block text-zinc-400 font-medium mb-1.5">Product Name</label>
            <input 
              required 
              type="text" 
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
                className="bg-zinc-950 border border-zinc-800 focus:border-zinc-700 focus:outline-none rounded-lg px-4 py-2 text-sm text-zinc-100 w-full transition" 
                value={form.quantity} 
                onChange={(e) => setForm({...form, quantity: e.target.value})} 
              />
            </div>
          </div>
          
          <button 
            type="submit" 
            disabled={saving}
            className="w-full bg-[#ff6600] text-black font-semibold py-2.5 rounded-lg hover:bg-[#ff8533] disabled:opacity-50 transition mt-2"
          >
            {saving ? "Updating..." : "Update Product"}
          </button>
        </form>
      </div>
    </div>
  );
}
