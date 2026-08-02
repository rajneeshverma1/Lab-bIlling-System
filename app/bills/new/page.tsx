"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Product {
  _id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

interface CartItem {
  productId: string;
  name: string;
  price: number;
  qty: number;
  maxQty: number;
}

export default function CreateBill() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [dbError, setDbError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/products")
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
      })
      .catch((err) => {
        setDbError(err.message);
        setProducts([]);
      });
  }, []);

  const addToCart = (product: Product) => {
    if (product.quantity <= 0) {
      alert("This accessory is out of stock.");
      return;
    }
    const existing = cart.find((c) => c.productId === product._id);
    if (existing) {
      if (existing.qty >= product.quantity) {
        alert(`Cannot add more than ${product.quantity} items.`);
        return;
      }
      setCart(
        cart.map((c) =>
          c.productId === product._id ? { ...c, qty: c.qty + 1 } : c
        )
      );
    } else {
      setCart([
        ...cart,
        {
          productId: product._id,
          name: product.name,
          price: product.price,
          qty: 1,
          maxQty: product.quantity,
        },
      ]);
    }
  };

  const updateCartQty = (productId: string, quantity: number) => {
    const item = cart.find((c) => c.productId === productId);
    if (!item) return;

    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    if (quantity > item.maxQty) {
      alert(`Max stock limits exceeded (only ${item.maxQty} available).`);
      return;
    }

    setCart(
      cart.map((c) =>
        c.productId === productId ? { ...c, qty: quantity } : c
      )
    );
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter((c) => c.productId !== id));
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const generateBill = async () => {
    if (!customerName.trim()) {
      alert("Customer Name is required.");
      return;
    }
    if (cart.length === 0) {
      alert("Add at least one item to generate a bill.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/bills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          items: cart.map((c) => ({
            productId: c.productId,
            name: c.name,
            price: c.price,
            quantity: c.qty,
            total: c.price * c.qty,
          })),
          subtotal,
          grandTotal: subtotal,
        }),
      });

      if (res.ok) {
        const generatedBill = await res.json();
        router.push(`/bills/${generatedBill._id}`);
      } else {
        alert("Failed to save invoice.");
      }
    } catch (err) {
      alert("An error occurred during billing.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold text-zinc-100">Create Bill</h1>
        <p className="text-sm text-zinc-400 mt-1">Select items to dynamically build and print invoices.</p>
      </div>

      {dbError && (
        <div className="bg-orange-950/20 border border-orange-800/50 p-4 rounded-xl text-orange-400 text-sm flex flex-col space-y-1">
          <div className="font-semibold">⚠️ MongoDB Connection Error</div>
          <div>{dbError}. Ensure MongoDB is running locally or check your MONGODB_URI in .env.local</div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Product Selector */}
        <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
          <h2 className="font-semibold text-zinc-200 text-base">Lab Catalog</h2>
          
          <div className="overflow-hidden border border-zinc-800 rounded-lg">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-950 text-zinc-400 font-medium">
                  <th className="px-4 py-3">Accessory</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/40">
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-4 text-center text-zinc-500">
                      {dbError ? "Database offline." : "No stock products found."}
                    </td>
                  </tr>
                ) : (
                  products.map((p) => (
                    <tr key={p._id} className="hover:bg-zinc-800/20 transition">
                      <td className="px-4 py-3 font-medium text-zinc-100">{p.name}</td>
                      <td className="px-4 py-3 text-zinc-300">₹{p.price.toFixed(2)}</td>
                      <td className="px-4 py-3 font-mono text-xs">
                        {p.quantity > 0 ? (
                          <span className="text-emerald-400">{p.quantity} units</span>
                        ) : (
                          <span className="text-red-500">Sold out</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => addToCart(p)}
                          disabled={p.quantity <= 0 || !!dbError}
                          className="bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 text-zinc-100 px-3 py-1 text-xs font-semibold rounded-md transition disabled:opacity-50"
                        >
                          Add to Bill
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side: Invoice Constructor */}
        <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
          <h2 className="font-semibold text-zinc-200 text-base">Invoice Details</h2>

          {/* Form */}
          <div className="space-y-4 text-sm">
            <div>
              <label className="block text-zinc-400 font-medium mb-1.5">Customer / Lab User Name</label>
              <input
                type="text"
                placeholder="Enter customer name"
                className="bg-zinc-950 border border-zinc-800 focus:border-zinc-700 focus:outline-none rounded-lg px-4 py-2 text-sm text-zinc-100 w-full transition"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                disabled={!!dbError}
              />
            </div>

            <div className="border-t border-zinc-800 pt-4">
              <h3 className="text-zinc-300 font-semibold mb-3">Invoice Contents</h3>

              {cart.length === 0 ? (
                <div className="text-center py-6 text-zinc-500 border border-dashed border-zinc-800 rounded-lg">
                  Cart is empty. Add accessories to bill.
                </div>
              ) : (
                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                  {cart.map((c) => (
                    <div
                      key={c.productId}
                      className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-800 rounded-lg text-sm"
                    >
                      <div className="space-y-0.5">
                        <div className="font-medium text-zinc-100 line-clamp-1">{c.name}</div>
                        <div className="text-xs text-zinc-500">₹{c.price.toFixed(2)} each</div>
                      </div>

                      <div className="flex items-center space-x-3">
                        <div className="flex items-center border border-zinc-800 rounded-md overflow-hidden bg-zinc-900">
                          <button
                            onClick={() => updateCartQty(c.productId, c.qty - 1)}
                            className="px-2 py-0.5 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            value={c.qty}
                            onChange={(e) => updateCartQty(c.productId, parseInt(e.target.value) || 0)}
                            className="w-10 bg-transparent text-center text-xs font-mono text-zinc-100 focus:outline-none border-none py-0.5 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                          />
                          <button
                            onClick={() => updateCartQty(c.productId, c.qty + 1)}
                            className="px-2 py-0.5 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(c.productId)}
                          className="text-red-400 hover:text-red-300 hover:bg-red-950/20 p-1.5 rounded-md transition"
                        >
                          X
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Calculations & Submit */}
            <div className="border-t border-zinc-800 pt-4 space-y-3">
              <div className="flex justify-between items-center text-base font-semibold">
                <span className="text-zinc-300">Grand Total</span>
                <span className="text-[#ff6600]">₹{subtotal.toFixed(2)}</span>
              </div>

              <button
                onClick={generateBill}
                disabled={submitting || !!dbError}
                className="w-full bg-[#ff6600] text-black font-bold py-2.5 rounded-lg hover:bg-[#ff8533] disabled:opacity-50 transition"
              >
                {submitting ? "Generating Invoice..." : "Finalize & Generate Invoice"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
