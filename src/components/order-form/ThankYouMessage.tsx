"use client";

interface ThankYouMessageProps {
  businessName: string;
  onReset: () => void;
}

export default function ThankYouMessage({
  businessName,
  onReset,
}: ThankYouMessageProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center gap-6">
      <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
        <svg
          className="w-10 h-10 text-green-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Thank you, {businessName}!
        </h2>
        <p className="text-gray-600 max-w-md">
          Your order has been submitted successfully. Our team will get in touch
          with you shortly.
        </p>
      </div>
      <button
        onClick={onReset}
        className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold px-6 py-2 rounded-lg transition-colors"
      >
        Place Another Order
      </button>
    </div>
  );
}
