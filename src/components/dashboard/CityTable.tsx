import type { CityStats } from "@/types";

interface CityTableProps {
  cityStats: CityStats[];
}

export default function CityTable({ cityStats }: CityTableProps) {
  if (cityStats.length === 0) {
    return <p className="text-sm text-gray-400 italic">No orders yet.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left border-b border-gray-200">
            <th className="pb-2 font-semibold text-gray-600">City</th>
            <th className="pb-2 font-semibold text-gray-600 text-right">Orders</th>
          </tr>
        </thead>
        <tbody>
          {cityStats.map((row) => (
            <tr key={row.city} className="border-b border-gray-100 last:border-0">
              <td className="py-2 text-gray-800">{row.city}</td>
              <td className="py-2 text-right font-medium text-gray-900">{row.orderCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
