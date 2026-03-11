"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import type { ProductRow } from "@/types";

interface ProductFormProps {
  password: string;
  editing: ProductRow | null;
  onDone: () => void;
  onCancel: () => void;
}

export default function ProductForm({
  password,
  editing,
  onDone,
  onCancel,
}: ProductFormProps) {
  const [skuCode, setSkuCode] = useState(editing?.skuCode ?? "");
  const [productName, setProductName] = useState(editing?.productName ?? "");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function uploadImage(file: File): Promise<string | null> {
    const ext = file.name.split(".").pop();
    const path = `${Date.now()}.${ext}`;
    const { error: uploadError } = await supabase.storage
      .from("product-images")
      .upload(path, file, { upsert: true });
    if (uploadError) {
      console.error("Image upload error:", uploadError);
      return null;
    }
    const { data } = supabase.storage
      .from("product-images")
      .getPublicUrl(path);
    return data.publicUrl;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!skuCode.trim() || !productName.trim()) {
      setError("SKU Code and Product Name are required.");
      return;
    }
    setUploading(true);
    try {
      let imageUrl: string | undefined = editing?.imageUrl ?? undefined;
      if (imageFile) {
        const uploaded = await uploadImage(imageFile);
        if (uploaded) imageUrl = uploaded;
      }

      const method = editing ? "PUT" : "POST";
      const url = editing
        ? `/api/products/${editing.id}`
        : "/api/products";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": password,
        },
        body: JSON.stringify({ skuCode, productName, imageUrl }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? "Failed to save product.");
        return;
      }
      onDone();
    } catch {
      setError("Network error.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-50 border border-gray-200 rounded-xl p-5 flex flex-col gap-4"
    >
      <h3 className="font-semibold text-gray-700">
        {editing ? "Edit Product" : "Add New Product"}
      </h3>
      {error && <p className="text-sm text-red-500">{error}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-gray-600 mb-1 block">
            SKU Code <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={skuCode}
            onChange={(e) => setSkuCode(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="e.g. ABC123"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-gray-600 mb-1 block">
            Product Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="e.g. CORDLESS DRILL"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs font-medium text-gray-600 mb-1 block">
            Product Image (optional)
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
            className="text-sm"
          />
        </div>
      </div>
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={uploading}
          className="bg-yellow-400 hover:bg-yellow-500 disabled:opacity-50 text-gray-900 font-semibold px-5 py-2 rounded-lg text-sm transition-colors"
        >
          {uploading ? "Saving..." : editing ? "Update" : "Add Product"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="border border-gray-300 text-gray-600 hover:bg-gray-100 px-5 py-2 rounded-lg text-sm transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
