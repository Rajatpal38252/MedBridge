import { useState } from "react";
import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import LoginLayout from "../components/Login/LoginLayout";
import ForgotPasswordModal from "../components/Login/ForgotPasswordModal";
import { useAuth } from "../hooks/useAuth";

function Login() {
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = (formData) => {
    const result = login(formData);
    if (result.success) {
      navigate("/dashboard");
      return;
    }

    alert(result.message || "Login failed");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-white flex flex-col">

      {/* Header */}
      <header className="w-full py-4 px-6 sm:px-12 flex justify-between items-center border-b border-blue-100 bg-white">

        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => (window.location.href = "/")}
        >
          <Heart className="w-8 h-8 text-blue-600 fill-blue-500" />

          <div>
            <h1 className="text-2xl font-bold text-blue-600">
              MedBridge
            </h1>

            <p className="text-xs text-blue-500 font-semibold">
              HEALTHCARE NETWORK
            </p>
          </div>
        </div>

        <button
          onClick={() => (window.location.href = "/register")}
          className="border border-blue-600 text-blue-600 px-5 py-2 rounded-lg hover:bg-blue-50"
        >
          Create Account
        </button>

      </header>

      {/* Main */}

      <main className="flex-1 flex justify-center items-center p-6">

        <LoginLayout
          onLoginSubmit={handleLogin}
          onForgotPassword={() => setShowForgotPassword(true)}
          onSwitchToRegister={() => (window.location.href = "/register")}
        />

      </main>

      {/* Footer */}

      <footer className="text-center py-5 text-sm text-gray-500">
        © {new Date().getFullYear()} MedBridge
      </footer>

      {showForgotPassword && (
        <ForgotPasswordModal
          onClose={() => setShowForgotPassword(false)}
        />
      )}

    </div>
  );
}

export default Login;