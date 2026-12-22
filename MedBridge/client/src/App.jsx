import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import DonateMedicine from "./pages/DonateMedicine";
import MyDonations from "./pages/MyDonations";
import FindMedicine from "./pages/FindMedicine";
import MyRequests from "./pages/MyRequests";
import Profile from "./pages/Profile";
import RequestMedicine from "./pages/RequestMedicine";
import MedicineDetails from "./pages/MedicineDetails";
import AIVerification from "./pages/AIVerification";
import OrganizationDashboard from "./pages/OrganizationDashboard";
import VerifyDonations from "./pages/VerifyDonations";
import Inventory from "./pages/Inventory";
import Beneficiaries from "./pages/Beneficiaries";
import { useAuth } from "./hooks/useAuth";

function ProtectedRoute({ children }) {
  const { isLoggedIn: loggedIn } = useAuth();
  return loggedIn ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/donate" element={<ProtectedRoute><DonateMedicine /></ProtectedRoute>} />
      <Route path="/ai-verification" element={<ProtectedRoute><AIVerification /></ProtectedRoute>} />
      <Route path="/my-donations" element={<ProtectedRoute><MyDonations /></ProtectedRoute>} />
      <Route path="/find-medicine" element={<ProtectedRoute><FindMedicine /></ProtectedRoute>} />
      <Route path="/my-requests" element={<ProtectedRoute><MyRequests /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/request-medicine" element={<ProtectedRoute><RequestMedicine /></ProtectedRoute>} />
      <Route path="/medicine-details" element={<ProtectedRoute><MedicineDetails /></ProtectedRoute>} />
      <Route path="/organization/dashboard" element={<ProtectedRoute><OrganizationDashboard /></ProtectedRoute>} />
      <Route path="/organization/verify-donations" element={<ProtectedRoute><VerifyDonations /></ProtectedRoute>} />
      <Route path="/organization/inventory" element={<ProtectedRoute><Inventory /></ProtectedRoute>} />
      <Route path="/organization/beneficiaries" element={<ProtectedRoute><Beneficiaries /></ProtectedRoute>} />
    </Routes>
  );
}

export default App;