import type { DealerEntry } from "@/types";

interface DealerListProps {
  dealers: DealerEntry[];
}

export default function DealerList({ dealers }: DealerListProps) {
  if (dealers.length === 0) {
    return <p className="text-sm text-gray-400 italic">No dealers registered yet.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left border-b border-gray-200">
            <th className="pb-2 font-semibold text-gray-600">#</th>
            <th className="pb-2 font-semibold text-gray-600">Business</th>
            <th className="pb-2 font-semibold text-gray-600">Owner</th>
            <th className="pb-2 font-semibold text-gray-600">Phone</th>
            <th className="pb-2 font-semibold text-gray-600">City</th>
            <th className="pb-2 font-semibold text-gray-600 text-right">Products</th>
            <th className="pb-2 font-semibold text-gray-600">Submitted</th>
          </tr>
        </thead>
        <tbody>
          {dealers.map((dealer, i) => (
            <tr key={dealer.id} className="border-b border-gray-100 last:border-0">
              <td className="py-2 text-gray-400">{i + 1}</td>
              <td className="py-2 font-medium text-gray-800">{dealer.businessName}</td>
              <td className="py-2 text-gray-700">{dealer.ownerName}</td>
              <td className="py-2 text-gray-600">{dealer.phone}</td>
              <td className="py-2 text-gray-600">{dealer.city}</td>
              <td className="py-2 text-right text-gray-900">{dealer.itemCount}</td>
              <td className="py-2 text-gray-500 text-xs">
                {new Date(dealer.createdAt).toLocaleString("en-IN", {
                  dateStyle: "short",
                  timeStyle: "short",
                })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
