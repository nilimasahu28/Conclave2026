"use client";

interface ExportButtonProps {
  password: string;
}

export default function ExportButton({ password }: ExportButtonProps) {
  async function handleExport() {
    const res = await fetch("/api/admin/export", {
      headers: { "x-admin-password": password },
    });
    if (!res.ok) {
      alert("Export failed. Please try again.");
      return;
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const disposition = res.headers.get("Content-Disposition") ?? "";
    const match = disposition.match(/filename="?([^"]+)"?/);
    a.download = match ? match[1] : "orders.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <button
      onClick={handleExport}
      className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2 rounded-lg transition-colors text-sm"
    >
      Export CSV
    </button>
  );
}
