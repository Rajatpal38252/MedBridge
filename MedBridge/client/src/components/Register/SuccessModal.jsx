import React from "react";
import { CheckCircle2, Info } from "lucide-react";

export default function SuccessModal({ fullName, city, state, onClose }) {
  return (
    <div  className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-slate-100 text-center animate-in fade-in zoom-in duration-200">
        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-inner">
          <CheckCircle2 className="w-8 h-8 text-blue-600" />
        </div>
        <h3 className="text-2xl font-black text-slate-900 mb-2">Welcome to MedBridge!</h3>
        <p className="text-slate-600 text-sm mb-6">
          Account created successfully for <span className="font-semibold text-slate-900">{fullName}</span>. You can now donate surplus medicines or search for required medicines in <span className="font-semibold text-slate-900">{city}, {state}</span>.
        </p>
        <div className="bg-blue-50/70 rounded-2xl p-4 text-left mb-6 border border-blue-100 flex items-start space-x-3">
          <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <div className="text-xs text-blue-900">
            <span className="font-bold block mb-0.5">Next Step:</span>
            Donor identity verification is required only before your first medicine donation.
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer"
        >
         Continue
        </button>
      </div>
    </div>
  );
}
