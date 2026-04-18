import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-primary flex items-center justify-center py-20 px-4">
      <div className="bg-dark p-8 md:p-12 rounded-2xl border border-yellow-500/20 max-w-3xl w-full">
        <h1 className="text-3xl font-bold text-white mb-6">Privacy Policy</h1>
        <div className="text-gray-300 space-y-4">
          <p>
            At Ambiance Makers, we take your privacy seriously. This little note outlines how we manage and protect the personal information you provide us.
          </p>
          <p>
            Any information submitted through our forms or gathered from your visit will remain strictly confidential and will only be used to to serve your interior design needs. We do not sell your personal data to third parties.
          </p>
          <p>
            If you have questions about how we securely store your information, please contact us.
          </p>
        </div>
      </div>
    </div>
  );
}