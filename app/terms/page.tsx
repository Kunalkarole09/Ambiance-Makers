import React from 'react';

export default function TermsConditions() {
  return (
    <div className="min-h-screen bg-primary flex items-center justify-center py-20 px-4">
      <div className="bg-dark p-8 md:p-12 rounded-2xl border border-yellow-500/20 max-w-3xl w-full">
        <h1 className="text-3xl font-bold text-white mb-6">TERMS AND CONDITIONS</h1>
        <div className="text-gray-300 space-y-4">
          <ul className="list-none space-y-4">
            <li>➤ All design & content owned by Ambiance Makers interior. Photography / videography of a project for portfolio is permitted.</li>
            <li>➤ Any item which is not mention in the list will be provided only against additional charges.</li>
            <li>➤ We are not responsible if the project get delayed due to slow payment issues from client end. Provide clear feedback, timely approvals, and reasonable access to the premises.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}