import BrandLogos from "@/components/dashboard/BrandLogos";
import DashboardContent from "@/components/dashboard/DashboardContent";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">
              Stanley Black &amp; Decker
            </p>
            <h1 className="text-2xl font-bold text-gray-900">
              Dealer Conclave 2026 — Live Dashboard
            </h1>
            <p className="text-sm text-gray-500 mt-1">March 24, 2026</p>
          </div>
        </div>

        <BrandLogos />

        <DashboardContent />
      </div>
    </main>
  );
}
