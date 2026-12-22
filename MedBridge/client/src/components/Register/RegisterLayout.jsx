import React from "react";
import LeftPanel from "./LeftPanel";
import RegisterForm from "./RegisterForm";

export default function RegisterLayout({ onFormSubmit, onOpenTerms, onOpenLogin }) {
  return (
    <div 
      className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl shadow-blue-900/10 border border-blue-100/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-all"
    >
      <LeftPanel />
      <RegisterForm 
        onFormSubmit={onFormSubmit}
        onOpenTerms={onOpenTerms}
        onOpenLogin={onOpenLogin}
      />
    </div>
  );
}
