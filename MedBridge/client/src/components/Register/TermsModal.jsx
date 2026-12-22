import React from "react";

export default function TermsModal({ onClose, onAccept }) {
  return (
    <div  className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-slate-100 relative animate-in fade-in zoom-in duration-200 flex flex-col max-h-[85vh]">
        <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-100">
          <h3 className="text-xl font-bold text-slate-900">MedBridge Terms & Conditions</h3>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 font-bold"
          >
            &times;
          </button>
        </div>
        
        <div className="overflow-y-auto space-y-4 text-sm text-slate-600 pr-2 flex-1">
          <p>Last updated: July 2026</p>
          <h4 className="font-bold text-slate-900">1. Acceptance of Terms</h4>
          <p>By registering with MedBridge, you agree to comply with and be bound by these Terms & Conditions and our Privacy Policy.</p>
          
          <h4 className="font-bold text-slate-900">2. Medicine Donation Guidelines</h4>
          <p>All donated medicines must be unexpired, in sealed original packaging, and verified by our licensed partner pharmacists prior to distribution.</p>
          
          <h4 className="font-bold text-slate-900">3. Donor Verification</h4>
          <p>Donor identity verification is mandatory prior to your first medicine donation to ensure community safety and legal compliance.</p>
          
          <h4 className="font-bold text-slate-900">4. Privacy & Data Protection</h4>
          <p>Your personal information is encrypted and stored in compliance with healthcare data protection standards.</p>
        </div>

        <div className="pt-4 border-t border-slate-100 mt-4">
          <button
            onClick={onAccept}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer"
          >
            I Agree & Accept
          </button>
        </div>
      </div>
    </div>
  );
}
