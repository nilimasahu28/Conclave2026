"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import type { ProductRow } from "@/types";
import ProductForm from "./ProductForm";

interface ProductManagerProps {
  password: string;
}

export default function ProductManager({ password }: ProductManagerProps) {
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<ProductRow | null>(null);

  const fetchProducts = useCallback(async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  async function handleDelete(id: string) {
    if (!confirm("Delete this product? This cannot be undone.")) return;
    await fetch(`/api/products/${id}`, {
      method: "DELETE",
      headers: { "x-admin-password": password },
    });
    fetchProducts();
  }

  function handleEdit(product: ProductRow) {
    setEditing(product);
    setShowForm(true);
  }

  function handleFormDone() {
    setShowForm(false);
    setEditing(null);
    fetchProducts();
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-800">Product Catalog</h2>
        {!showForm && (
          <button
            onClick={() => {
              setEditing(null);
              setShowForm(true);
            }}
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold px-4 py-2 rounded-lg text-sm transition-colors"
          >
            + Add Product
          </button>
        )}
      </div>

      {showForm && (
        <ProductForm
          password={password}
          editing={editing}
          onDone={handleFormDone}
          onCancel={() => {
            setShowForm(false);
            setEditing(null);
          }}
        />
      )}

      {loading ? (
        <p className="text-sm text-gray-400">Loading...</p>
      ) : products.length === 0 ? (
        <p className="text-sm text-gray-400 italic">No products yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b border-gray-200">
                <th className="pb-2 font-semibold text-gray-600">Image</th>
                <th className="pb-2 font-semibold text-gray-600">SKU</th>
                <th className="pb-2 font-semibold text-gray-600">Name</th>
                <th className="pb-2 font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b border-gray-100 last:border-0">
                  <td className="py-3">
                    {p.imageUrl ? (
                      <Image
                        src={p.imageUrl}
                        alt={p.productName}
                        width={48}
                        height={48}
                        className="rounded object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center text-xs text-gray-400">
                        None
                      </div>
                    )}
                  </td>
                  <td className="py-3 text-gray-500">{p.skuCode}</td>
                  <td className="py-3 font-medium text-gray-800">{p.productName}</td>
                  <td className="py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(p)}
                        className="text-blue-600 hover:underline text-xs"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="text-red-500 hover:underline text-xs"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
