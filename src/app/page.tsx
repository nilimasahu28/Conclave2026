import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-yellow-400 flex items-center justify-center p-8">
      <div className="bg-white rounded-2xl shadow-xl p-10 max-w-md w-full text-center flex flex-col gap-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">
            Stanley Black &amp; Decker
          </p>
          <h1 className="text-3xl font-bold text-gray-900">Dealer Conclave</h1>
          <p className="text-gray-500 mt-1 text-sm">March 24, 2026</p>
        </div>
        <div className="flex flex-col gap-3">
          <Link
            href="/conclave2026"
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 rounded-xl text-base transition-colors"
          >
            Order Booking Form
          </Link>
          <Link
            href="/dashboard"
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-xl text-base transition-colors"
          >
            Live Dashboard
          </Link>
          <Link
            href="/admin"
            className="border border-gray-300 hover:bg-gray-50 text-gray-600 font-semibold py-3 rounded-xl text-base transition-colors"
          >
            Admin Panel
          </Link>
        </div>
      </div>
    </main>
  );
}
