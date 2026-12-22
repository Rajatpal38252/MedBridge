import React, { useState } from "react";
import { User, Mail, Phone, Lock, Eye, EyeOff, MapPin, Building2, ArrowRight } from "lucide-react";
import { STATES_AND_CITIES } from "./mockData";

export default function RegisterForm({ onFormSubmit, onOpenTerms, onOpenLogin }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobileNumber: "",
    password: "",
    confirmPassword: "",
    city: "",
    state: "",
    agreeTerms: false
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedCities, setSelectedCities] = useState([]);

  const handleStateChange = (e) => {
    const stateName = e.target.value;
    setFormData(prev => ({ ...prev, state: stateName, city: "" }));
    const found = STATES_AND_CITIES.find(item => item.state === stateName);
    setSelectedCities(found ? found.cities : []);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Valid email is required";
    if (!/^[6-9]\d{9}$/.test(formData.mobileNumber))
  newErrors.mobileNumber = "Enter a valid 10-digit mobile number";
    if (!formData.password || formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    if (!formData.state) newErrors.state = "Please select your state";
    if (!formData.city) newErrors.city = "Please select your city";
    if (!formData.agreeTerms) newErrors.agreeTerms = "You must agree to the Terms & Conditions";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onFormSubmit(formData);
    }, 1200);
  };

  return (
    <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 bg-white flex flex-col justify-center">
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Create your account</h2>
        <p className="text-slate-500 text-sm mt-1">Get started in less than 2 minutes. No credit card required.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Full Name</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <User className="w-4 h-4" />
            </span>
            <input
              type="text"
              name="fullName"
              
              value={formData.fullName}
              onChange={handleChange}
             placeholder="Enter your full name"
              className={`w-full pl-10 pr-4 py-3 bg-slate-50/80 border rounded-xl text-slate-900 placeholder:text-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all ${errors.fullName ? 'border-red-500 bg-red-50/30' : 'border-slate-200'}`}
            />
          </div>
          {errors.fullName && <p className="text-xs text-red-500 mt-1 font-medium">{errors.fullName}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                name="email"
               
                value={formData.email}
                onChange={handleChange}
                placeholder="name@example.com"
                className={`w-full pl-10 pr-4 py-3 bg-slate-50/80 border rounded-xl text-slate-900 placeholder:text-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all ${errors.email ? 'border-red-500 bg-red-50/30' : 'border-slate-200'}`}
              />
            </div>
            {errors.email && <p className="text-xs text-red-500 mt-1 font-medium">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Mobile Number</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Phone className="w-4 h-4" />
              </span>
              <input
                type="tel"
                name="mobileNumber"
               
                value={formData.mobileNumber}
                onChange={handleChange}
             placeholder="9876543210"
                className={`w-full pl-10 pr-4 py-3 bg-slate-50/80 border rounded-xl text-slate-900 placeholder:text-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all ${errors.mobileNumber ? 'border-red-500 bg-red-50/30' : 'border-slate-200'}`}
              />
            </div>
            {errors.mobileNumber && <p className="text-xs text-red-500 mt-1 font-medium">{errors.mobileNumber}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                
                value={formData.password}
                onChange={handleChange}
                placeholder="At least 6 characters"
                className={`w-full pl-10 pr-10 py-3 bg-slate-50/80 border rounded-xl text-slate-900 placeholder:text-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all ${errors.password ? 'border-red-500 bg-red-50/30' : 'border-slate-200'}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-red-500 mt-1 font-medium">{errors.password}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Confirm Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
               
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter password"
                className={`w-full pl-10 pr-10 py-3 bg-slate-50/80 border rounded-xl text-slate-900 placeholder:text-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all ${errors.confirmPassword ? 'border-red-500 bg-red-50/30' : 'border-slate-200'}`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.confirmPassword && <p className="text-xs text-red-500 mt-1 font-medium">{errors.confirmPassword}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">State</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <MapPin className="w-4 h-4" />
              </span>
              <select
                name="state"
                
                value={formData.state}
                onChange={handleStateChange}
                className={`w-full pl-10 pr-4 py-3 bg-slate-50/80 border rounded-xl text-slate-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all appearance-none cursor-pointer ${errors.state ? 'border-red-500 bg-red-50/30' : 'border-slate-200'}`}
              >
                <option value="">Select State</option>
                {STATES_AND_CITIES.map(item => (
                  <option key={item.state} value={item.state}>{item.state}</option>
                ))}
              </select>
            </div>
            {errors.state && <p className="text-xs text-red-500 mt-1 font-medium">{errors.state}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">City</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Building2 className="w-4 h-4" />
              </span>
              <select
                name="city"
               
                value={formData.city}
                onChange={handleChange}
                disabled={!formData.state}
                className={`w-full pl-10 pr-4 py-3 bg-slate-50/80 border rounded-xl text-slate-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all appearance-none cursor-pointer ${!formData.state ? 'opacity-50 cursor-not-allowed' : ''} ${errors.city ? 'border-red-500 bg-red-50/30' : 'border-slate-200'}`}
              >
                <option value="">Select City</option>
                {selectedCities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
            {errors.city && <p className="text-xs text-red-500 mt-1 font-medium">{errors.city}</p>}
          </div>
        </div>

        <div className="pt-2">
          <label className="flex items-start space-x-3 cursor-pointer group">
            <div className="relative flex items-center mt-0.5">
              <input
                type="checkbox"
                name="agreeTerms"
                
                checked={formData.agreeTerms}
                onChange={handleChange}
                className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 transition-all cursor-pointer"
              />
            </div>
            <div className="text-sm text-slate-600 select-none">
              <span>I agree to the </span>
              <button
                type="button"
                
                onClick={onOpenTerms}
                className="text-blue-600 font-semibold hover:underline focus:outline-none"
              >
                Terms & Conditions
              </button>
              <span> and Privacy Policy</span>
            </div>
          </label>
          {errors.agreeTerms && <p className="text-xs text-red-500 mt-1 font-medium">{errors.agreeTerms}</p>}
        </div>

        <button
          type="submit"
          
          disabled={isSubmitting}
          className="w-full py-3.5 px-6 bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/35 transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-70 cursor-pointer"
        >
          {isSubmitting ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <>
              <span>Create Account</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

        <div className="text-center pt-3 sm:hidden">
          <span className="text-sm text-slate-500">Already have an account? </span>
          <button
            type="button"
            onClick={onOpenLogin}
            className="text-sm font-bold text-blue-600 hover:underline"
          >
            Login
          </button>
        </div>
      </form>
    </div>
  );
}
