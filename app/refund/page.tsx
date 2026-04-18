import React from 'react';

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-primary flex items-center justify-center py-20 px-4">
      <div className="bg-dark p-8 md:p-12 rounded-2xl border border-yellow-500/20 max-w-3xl w-full">
        <h1 className="text-3xl font-bold text-white mb-6">Refund Policy</h1>
        <div className="text-gray-300 space-y-4">
          <p>
            At Ambiance Makers, our goal is your complete satisfaction with out creative services. Below is a brief outline of our refund policy.
          </p>
          <p>
            Consultation fees and booking deposits for interior design projects are typically non-refundable as they cover time and immediate preliminary setups by our expert designers.
          </p>
          <p>
            Any requests for refunds after major design work or construction have begun will be managed on a case-by-case basis according to individual contracts. Refunds for physical goods ordered will follow the vendor's policy.
          </p>
        </div>
      </div>
    </div>
  );
}