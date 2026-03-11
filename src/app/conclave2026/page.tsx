"use client";

import { useState, useEffect } from "react";
import CustomerFields from "@/components/order-form/CustomerFields";
import ProductTable from "@/components/order-form/ProductTable";
import ThankYouMessage from "@/components/order-form/ThankYouMessage";
import type { ProductRow, OrderItemInput } from "@/types";

const emptyForm = () => ({
  businessName: "",
  ownerName: "",
  phone: "",
  city: "",
});

export default function ConclaveOrderPage() {
  const [form, setForm] = useState(emptyForm());
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [items, setItems] = useState<Record<string, OrderItemInput>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data: ProductRow[]) => setProducts(data))
      .catch(() => {});
  }, []);

  function handleFieldChange(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  function handleToggle(productId: string, interested: boolean) {
    setItems((prev) => ({
      ...prev,
      [productId]: {
        productId,
        interested,
        quantity: interested ? (prev[productId]?.quantity ?? null) : null,
      },
    }));
    if (!interested) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[`qty_${productId}`];
        return next;
      });
    }
  }

  function handleQuantityChange(productId: string, qty: number | null) {
    setItems((prev) => ({
      ...prev,
      [productId]: { ...prev[productId], quantity: qty },
    }));
    if (qty && qty >= 1) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[`qty_${productId}`];
        return next;
      });
    }
  }

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    if (!form.businessName.trim()) newErrors.businessName = "Required";
    if (!form.ownerName.trim()) newErrors.ownerName = "Required";
    if (!form.city.trim()) newErrors.city = "Required";
    if (!/^\d{10}$/.test(form.phone))
      newErrors.phone = "Enter a valid 10-digit phone number";

    for (const [productId, item] of Object.entries(items)) {
      if (item.interested) {
        if (
          item.quantity === null ||
          item.quantity === undefined ||
          !Number.isInteger(item.quantity) ||
          item.quantity < 1
        ) {
          newErrors[`qty_${productId}`] = "Enter a valid quantity (≥ 1)";
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    const interestedItems = Object.values(items).filter((i) => i.interested);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, items: interestedItems }),
      });
      if (res.ok) {
        setSubmittedName(form.businessName);
        setSubmitted(true);
      } else {
        const data = await res.json();
        alert(data.error ?? "Submission failed. Please try again.");
      }
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setForm(emptyForm());
    setItems({});
    setErrors({});
    setSubmitted(false);
    setSubmittedName("");
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-xl">
          <ThankYouMessage
            businessName={submittedName}
            onReset={handleReset}
          />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-yellow-400 px-8 py-6">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-600 mb-1">
              Stanley Black &amp; Decker
            </p>
            <h1 className="text-2xl font-bold text-gray-900">
              Dealer Conclave 2026
            </h1>
            <p className="text-sm text-gray-700 mt-1">
              March 24, 2026 — Order Booking Form
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 flex flex-col gap-8">
            {/* Customer details */}
            <section>
              <h2 className="text-base font-semibold text-gray-700 mb-4">
                Your Details
              </h2>
              <CustomerFields
                {...form}
                errors={errors}
                onChange={handleFieldChange}
              />
            </section>

            {/* Products */}
            <section>
              <h2 className="text-base font-semibold text-gray-700 mb-1">
                Product Interest
              </h2>
              <p className="text-xs text-gray-400 mb-4">
                Check the products you are interested in and enter the quantity.
              </p>
              <ProductTable
                products={products}
                items={items}
                errors={errors}
                onToggle={handleToggle}
                onQuantityChange={handleQuantityChange}
              />
            </section>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-yellow-400 hover:bg-yellow-500 disabled:opacity-50 text-gray-900 font-bold py-3 rounded-xl text-base transition-colors"
            >
              {submitting ? "Submitting..." : "Submit Order"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
