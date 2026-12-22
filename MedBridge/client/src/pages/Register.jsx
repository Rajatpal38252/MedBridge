import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";

import RegisterLayout from "../components/Register/RegisterLayout";
import SuccessModal from "../components/Register/SuccessModal";
import TermsModal from "../components/Register/TermsModal";
import LoginModal from "../components/Register/LoginModal";
import { useAuth } from "../hooks/useAuth";

function Register() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [userData, setUserData] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const handleRegister = (data) => {
    const normalizedPayload = {
      name: data.fullName,
      email: data.email,
      phone: data.mobileNumber,
      password: data.password,
      bio: `Member from ${data.city}, ${data.state}`,
    };

    const result = signup(normalizedPayload);
    if (!result.success) {
      alert(result.message || "Registration failed");
      return;
    }

    setUserData(data);
    setShowSuccess(true);
  };

  return (
    // JSX starts here
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-white flex flex-col">

      {/* Header */}
      <header className="w-full py-4 px-6 sm:px-12 flex justify-between items-center border-b border-blue-100 bg-white">
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => navigate("/")}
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
          onClick={() => setShowLogin(true)}
          className="border border-blue-600 text-blue-600 px-5 py-2 rounded-lg hover:bg-blue-50"
        >
          Login
        </button>
      </header>

      {/* Main */}
      <main className="flex-1 flex justify-center items-center p-6">
        <RegisterLayout
          onFormSubmit={handleRegister}
          onOpenTerms={() => setShowTerms(true)}
          onOpenLogin={() => setShowLogin(true)}
        />
      </main>

      {/* Footer */}
      <footer className="text-center py-5 text-sm text-gray-500">
        © {new Date().getFullYear()} MedBridge
      </footer>

      {showSuccess && (
        <SuccessModal
         fullName={userData?.fullName}
         city={userData?.city}
         state={userData?.state}
          onClose={() => {
            setShowSuccess(false);
            navigate("/login");
          }}
        />
      )}

      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onLoginSuccess={() => {
            alert("Login Successful!");
            setShowLogin(false);
          }}
        />
      )}

      {showTerms && (
        <TermsModal
          onClose={() => setShowTerms(false)}
          onAccept={() => {
            setShowTerms(false);
          }}
        />
      )}
    </div>
  );
}

export default Register;