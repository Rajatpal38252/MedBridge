import React from "react";
import { Sparkles, Pill, ShieldCheck, Stethoscope } from "lucide-react";

export default function LoginLeftPanel() {
  return (
    <div className="lg:col-span-5 bg-gradient-to-br from-blue-600 via-blue-700 to-sky-600 p-8 sm:p-12 text-white flex flex-col justify-between relative overflow-hidden">
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/10 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-sky-400/20 blur-3xl pointer-events-none"></div>
      
      <div className="relative z-10">
        <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide border border-white/20 text-sky-100 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-sky-300" />
          <span>Welcome Back to MedBridge</span>
        </div>
        <h1 data-testid="login-title" className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-4 text-white">
          Sign In to MedBridge
        </h1>
        <p data-testid="login-subtitle" className="text-blue-100 text-base sm:text-lg font-normal leading-relaxed">
          Access your community donations, track medicine requests, and support patients nearby.
        </p>
      </div>

      <div className="relative z-10 my-8 flex flex-col items-center justify-center">
        <div className="w-full bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl space-y-4">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-white shrink-0">
              <Pill className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Surplus Medicine Redirection</h4>
              <p className="text-xs text-blue-100">Connecting unused sealed meds to those in need.</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-white shrink-0">
              <ShieldCheck className="w-6 h-6 text-sky-200" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Secure Donor Verification</h4>
              <p className="text-xs text-blue-100">Licensed pharmacist checks before distribution.</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-white shrink-0">
              <Stethoscope className="w-6 h-6 text-sky-200" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Community Care Network</h4>
              <p className="text-xs text-blue-100">Seamlessly donate or search medicines locally.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 pt-4 border-t border-white/20 flex items-center justify-between text-xs text-blue-100">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-sky-300" />
          <span>256-bit HIPAA compliant security</span>
        </div>
        <span className="font-semibold">v2.4 Secure</span>
      </div>
    </div>
  );
}
