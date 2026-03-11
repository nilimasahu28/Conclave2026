"use client";

import Image from "next/image";
import type { ProductRow, OrderItemInput } from "@/types";

interface ProductTableProps {
  products: ProductRow[];
  items: Record<string, OrderItemInput>;
  errors: Record<string, string>;
  onToggle: (productId: string, interested: boolean) => void;
  onQuantityChange: (productId: string, qty: number | null) => void;
}

export default function ProductTable({
  products,
  items,
  errors,
  onToggle,
  onQuantityChange,
}: ProductTableProps) {
  if (products.length === 0) {
    return (
      <p className="text-sm text-gray-500 italic">Loading products...</p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="px-3 py-2 font-semibold text-gray-600 w-10">
              Interested
            </th>
            <th className="px-3 py-2 font-semibold text-gray-600">Product</th>
            <th className="px-3 py-2 font-semibold text-gray-600">SKU</th>
            <th className="px-3 py-2 font-semibold text-gray-600 w-32">
              Quantity
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const item = items[product.id];
            const isInterested = item?.interested ?? false;
            const qty = item?.quantity ?? "";
            const qtyError = errors[`qty_${product.id}`];

            return (
              <tr
                key={product.id}
                className={`border-t border-gray-200 transition-colors ${
                  isInterested ? "bg-yellow-50" : ""
                }`}
              >
                <td className="px-3 py-3 text-center">
                  <input
                    type="checkbox"
                    checked={isInterested}
                    onChange={(e) => onToggle(product.id, e.target.checked)}
                    className="w-4 h-4 accent-yellow-500 cursor-pointer"
                  />
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-3">
                    {product.imageUrl ? (
                      <Image
                        src={product.imageUrl}
                        alt={product.productName}
                        width={48}
                        height={48}
                        className="rounded object-cover flex-shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs flex-shrink-0">
                        No img
                      </div>
                    )}
                    <span className="font-medium text-gray-800">
                      {product.productName}
                    </span>
                  </div>
                </td>
                <td className="px-3 py-3 text-gray-500">{product.skuCode}</td>
                <td className="px-3 py-3">
                  <input
                    type="number"
                    min={1}
                    disabled={!isInterested}
                    value={qty}
                    onChange={(e) => {
                      const parsed = parseInt(e.target.value, 10);
                      onQuantityChange(
                        product.id,
                        isNaN(parsed) ? null : Math.floor(parsed)
                      );
                    }}
                    className={`w-24 border rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 disabled:bg-gray-100 disabled:cursor-not-allowed ${
                      qtyError ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="e.g. 5"
                  />
                  {qtyError && (
                    <p className="text-xs text-red-500 mt-1">{qtyError}</p>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
