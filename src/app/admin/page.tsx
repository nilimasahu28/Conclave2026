"use client";

import { useState, useEffect } from "react";
import PasswordGate from "@/components/admin/PasswordGate";
import AdminPanel from "@/components/admin/AdminPanel";

export default function AdminPage() {
  const [password, setPassword] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Restore session on mount
  useEffect(() => {
    const saved = sessionStorage.getItem("adminPassword");
    if (saved) setPassword(saved);
    setLoading(false);
  }, []);

  if (loading) return null;

  if (!password) {
    return <PasswordGate onSuccess={setPassword} />;
  }

  return <AdminPanel password={password} />;
}
