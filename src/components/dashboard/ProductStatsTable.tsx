import type { ProductStats } from "@/types";

interface ProductStatsTableProps {
  productStats: ProductStats[];
}

export default function ProductStatsTable({ productStats }: ProductStatsTableProps) {
  if (productStats.length === 0) {
    return <p className="text-sm text-gray-400 italic">No product interest recorded yet.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left border-b border-gray-200">
            <th className="pb-2 font-semibold text-gray-600">Product</th>
            <th className="pb-2 font-semibold text-gray-600">SKU</th>
            <th className="pb-2 font-semibold text-gray-600 text-right">Interested</th>
            <th className="pb-2 font-semibold text-gray-600 text-right">Total Qty</th>
          </tr>
        </thead>
        <tbody>
          {productStats.map((row) => (
            <tr key={row.productId} className="border-b border-gray-100 last:border-0">
              <td className="py-2 text-gray-800 font-medium">{row.productName}</td>
              <td className="py-2 text-gray-500">{row.skuCode}</td>
              <td className="py-2 text-right text-gray-900">{row.interestedCount}</td>
              <td className="py-2 text-right font-semibold text-gray-900">{row.totalQuantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
