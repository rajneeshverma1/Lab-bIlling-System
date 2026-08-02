"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface Product {
  _id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);

  const fetchProducts = () => {
    setLoading(true);
    fetch(`/api/products?search=${search}`)
      .then((res) => {
        if (!res.ok) {
          return res.json().then(data => {
            throw new Error(data.error || "Failed to fetch products");
          });
        }
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setProducts(data);
          setDbError(null);
        } else {
          setProducts([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        setDbError(err.message);
        setProducts([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProducts();
  }, [search]);

  const deleteProduct = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (res.ok) {
        setProducts(products.filter((p) => p._id !== id));
      } else {
        alert("Failed to delete product");
      }
    } catch (err) {
      alert("Failed to delete product");
    }
  };

  return (
    <div className="space-y-6">
      {/* Title & Action */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Products</h1>
          <p className="text-sm text-zinc-400 mt-1">Manage and track lab accessory stock.</p>
        </div>
        <Link 
          href="/products/new" 
          className="inline-flex items-center px-4 py-2 bg-[#ff6600] text-black font-semibold text-sm rounded-lg hover:bg-[#ff8533] transition"
        >
          Add Product
        </Link>
      </div>

      {dbError && (
        <div className="bg-orange-950/20 border border-orange-800/50 p-4 rounded-xl text-orange-400 text-sm flex flex-col space-y-1">
          <div className="font-semibold">⚠️ MongoDB Connection Error</div>
          <div>{dbError}. Ensure MongoDB is running locally or check your MONGODB_URI in .env.local</div>
        </div>
      )}

      {/* Search Filter */}
      <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
        <input 
          type="text" 
          placeholder="Search by product name..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)}
          className="bg-zinc-950 border border-zinc-800 focus:border-zinc-700 focus:outline-none rounded-lg px-4 py-2 text-sm text-zinc-100 placeholder-zinc-500 w-full sm:w-80 transition"
        />
      </div>

      {/* Table Container */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-zinc-500 font-mono text-sm">Loading stock list...</div>
        ) : products.length === 0 ? (
          <div className="p-8 text-center text-zinc-500 text-sm">
            {dbError ? "Database offline. Unable to query products." : "No products found. Add some to get started."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-400 font-medium">
                  <th className="px-6 py-4">Product Name</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Quantity</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {products.map((p) => (
                  <tr key={p._id} className="hover:bg-zinc-800/30 transition">
                    <td className="px-6 py-4 font-medium text-zinc-100">{p.name}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-800 text-zinc-300 border border-zinc-700">
                        {p.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-zinc-300">₹{p.price.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <span className={`font-mono text-sm ${p.quantity === 0 ? "text-red-500" : p.quantity < 5 ? "text-orange-400" : "text-zinc-300"}`}>
                        {p.quantity} {p.quantity === 0 ? "(Out of Stock)" : ""}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-3">
                      <Link 
                        href={`/products/${p._id}/edit`} 
                        className="text-zinc-400 hover:text-zinc-100 font-medium text-sm transition"
                      >
                        Edit
                      </Link>
                      <button 
                        onClick={() => deleteProduct(p._id)} 
                        className="text-red-400 hover:text-red-300 font-medium text-sm transition"
                      >
                        Delete
                      </button>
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
