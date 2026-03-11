"use client";

interface CustomerFieldsProps {
  businessName: string;
  ownerName: string;
  phone: string;
  city: string;
  errors: Record<string, string>;
  onChange: (field: string, value: string) => void;
}

export default function CustomerFields({
  businessName,
  ownerName,
  phone,
  city,
  errors,
  onChange,
}: CustomerFieldsProps) {
  const inputClass = (field: string) =>
    `w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 ${
      errors[field] ? "border-red-500" : "border-gray-300"
    }`;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Business Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={businessName}
          onChange={(e) => onChange("businessName", e.target.value)}
          className={inputClass("businessName")}
          placeholder="e.g. ABC Hardware Store"
        />
        {errors.businessName && (
          <p className="text-xs text-red-500 mt-1">{errors.businessName}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Owner Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={ownerName}
          onChange={(e) => onChange("ownerName", e.target.value)}
          className={inputClass("ownerName")}
          placeholder="e.g. Rajesh Kumar"
        />
        {errors.ownerName && (
          <p className="text-xs text-red-500 mt-1">{errors.ownerName}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Phone Number <span className="text-red-500">*</span>
        </label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => onChange("phone", e.target.value)}
          className={inputClass("phone")}
          placeholder="10-digit mobile number"
          maxLength={10}
        />
        {errors.phone && (
          <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          City <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={city}
          onChange={(e) => onChange("city", e.target.value)}
          className={inputClass("city")}
          placeholder="e.g. Mumbai"
        />
        {errors.city && (
          <p className="text-xs text-red-500 mt-1">{errors.city}</p>
        )}
      </div>
    </div>
  );
}
