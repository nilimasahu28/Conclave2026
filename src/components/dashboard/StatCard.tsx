interface StatCardProps {
  label: string;
  value: number | string;
  color?: string;
}

export default function StatCard({ label, value, color = "bg-yellow-400" }: StatCardProps) {
  return (
    <div className={`${color} rounded-xl p-5 shadow-sm`}>
      <p className="text-sm font-medium text-gray-700 uppercase tracking-wide">{label}</p>
      <p className="text-4xl font-bold text-gray-900 mt-1">{value}</p>
    </div>
  );
}
