"use client";

import ExportButton from "./ExportButton";
import ProductManager from "./ProductManager";

interface AdminPanelProps {
  password: string;
}

export default function AdminPanel({ password }: AdminPanelProps) {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto flex flex-col gap-8">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Admin — Dealer Conclave 2026
            </h1>
            <p className="text-sm text-gray-500">Manage products and export order data</p>
          </div>
          <div className="flex items-center gap-3">
            <ExportButton password={password} />
            <button
              onClick={() => {
                sessionStorage.removeItem("adminPassword");
                window.location.reload();
              }}
              className="border border-gray-300 text-gray-600 hover:bg-gray-100 px-4 py-2 rounded-lg text-sm transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
          <ProductManager password={password} />
        </div>
      </div>
    </div>
  );
}
