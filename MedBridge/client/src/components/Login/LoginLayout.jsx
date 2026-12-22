import React from "react";
import LoginLeftPanel from "./LoginLeftPanel";
import LoginForm from "./LoginForm";

export default function LoginLayout({ onLoginSubmit, onForgotPassword, onSwitchToRegister }) {
  return (
    <div 
      data-testid="login-container"
      className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl shadow-blue-900/10 border border-blue-100/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-all"
    >
      <LoginLeftPanel />
      <LoginForm 
        onLoginSubmit={onLoginSubmit}
        onForgotPassword={onForgotPassword}
        onSwitchToRegister={onSwitchToRegister}
      />
    </div>
  );
}
