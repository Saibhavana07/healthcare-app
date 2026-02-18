import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';

const SignUp = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    age: '',
    bloodGroup: '',
    termsAccepted: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showBlob, setShowBlob] = useState(true);
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Check if already logged in
    const token = localStorage.getItem('authToken');
    if (token) {
      navigate('/dashboard');
    }
  }, [navigate]);

  const validateForm = () => {
    const newErrors = {};

    // Full Name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Full name must be at least 3 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Check if email already exists
    const existingUsers = JSON.parse(localStorage.getItem('healthcareUsers') || '[]');
    if (existingUsers.some((user) => user.email === formData.email)) {
      newErrors.email = 'Email already registered';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/[A-Z]/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one uppercase letter';
    } else if (!/[0-9]/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one number';
    } else if (!/[!@#$%^&*]/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one special character (!@#$%^&*)';
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    // Age validation
    if (!formData.age) {
      newErrors.age = 'Age is required';
    } else if (formData.age < 13 || formData.age > 120) {
      newErrors.age = 'Please enter a valid age between 13 and 120';
    }

    // Blood group validation
    if (!formData.bloodGroup) {
      newErrors.bloodGroup = 'Blood group is required';
    }

    // Terms validation
    if (!formData.termsAccepted) {
      newErrors.termsAccepted = 'You must accept the terms and conditions';
    }

    return newErrors;
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccessMessage('');

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    try {
      // Register the user
      const response = await authAPI.register(
        formData.fullName,
        formData.email,
        formData.password,
        formData.phone,
        formData.age,
        formData.bloodGroup
      );

      if (response.success) {
        setSuccessMessage('Account created successfully! Redirecting to login...');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        setErrors({ form: response.message || 'Registration failed' });
      }
    } catch (err) {
      setErrors({ form: err.message || 'An error occurred during registration' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 flex items-center justify-center relative overflow-hidden p-4">
      {/* Animated blobs */}
      {showBlob && (
        <>
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-cyan-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </>
      )}

      {/* Main card */}
      <div className="w-full max-w-2xl relative z-10">
        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-8 border border-purple-500/20 shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 mb-2 tracking-wider uppercase">
              Create Account
            </h1>
            <p className="text-purple-200/70 text-sm font-medium tracking-widest">
              JOIN HEALTHVIBE AND START YOUR WELLNESS JOURNEY
            </p>
          </div>

          {/* Success message */}
          {successMessage && (
            <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg">
              <p className="text-green-200 text-sm font-medium">{successMessage}</p>
            </div>
          )}

          {/* Form error */}
          {errors.form && (
            <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
              <p className="text-red-200 text-sm font-medium">{errors.form}</p>
            </div>
          )}

          {/* Sign up form */}
          <form onSubmit={handleSignUp} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Full Name */}
              <div>
                <label className="block text-purple-200 text-xs font-bold mb-2 tracking-widest uppercase">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-purple-300/50 focus:outline-none focus:ring-2 transition-all duration-300 ${
                    errors.fullName
                      ? 'border-red-500/50 focus:border-red-400 focus:ring-red-500/20'
                      : 'border-purple-500/30 focus:border-purple-400 focus:ring-purple-500/20'
                  }`}
                />
                {errors.fullName && <p className="text-red-400 text-xs mt-1">{errors.fullName}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-purple-200 text-xs font-bold mb-2 tracking-widest uppercase">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-purple-300/50 focus:outline-none focus:ring-2 transition-all duration-300 ${
                    errors.email
                      ? 'border-red-500/50 focus:border-red-400 focus:ring-red-500/20'
                      : 'border-purple-500/30 focus:border-purple-400 focus:ring-purple-500/20'
                  }`}
                />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-purple-200 text-xs font-bold mb-2 tracking-widest uppercase">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="1234567890"
                  className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-purple-300/50 focus:outline-none focus:ring-2 transition-all duration-300 ${
                    errors.phone
                      ? 'border-red-500/50 focus:border-red-400 focus:ring-red-500/20'
                      : 'border-purple-500/30 focus:border-purple-400 focus:ring-purple-500/20'
                  }`}
                />
                {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
              </div>

              {/* Age */}
              <div>
                <label className="block text-purple-200 text-xs font-bold mb-2 tracking-widest uppercase">
                  Age *
                </label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="25"
                  min="13"
                  max="120"
                  className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-purple-300/50 focus:outline-none focus:ring-2 transition-all duration-300 ${
                    errors.age
                      ? 'border-red-500/50 focus:border-red-400 focus:ring-red-500/20'
                      : 'border-purple-500/30 focus:border-purple-400 focus:ring-purple-500/20'
                  }`}
                />
                {errors.age && <p className="text-red-400 text-xs mt-1">{errors.age}</p>}
              </div>

              {/* Blood Group */}
              <div>
                <label className="block text-purple-200 text-xs font-bold mb-2 tracking-widest uppercase">
                  Blood Group *
                </label>
                <select
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white focus:outline-none focus:ring-2 transition-all duration-300 ${
                    errors.bloodGroup
                      ? 'border-red-500/50 focus:border-red-400 focus:ring-red-500/20'
                      : 'border-purple-500/30 focus:border-purple-400 focus:ring-purple-500/20'
                  }`}
                >
                  <option value="">Select your blood group</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
                {errors.bloodGroup && <p className="text-red-400 text-xs mt-1">{errors.bloodGroup}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="block text-purple-200 text-xs font-bold mb-2 tracking-widest uppercase">
                  Password *
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-purple-300/50 focus:outline-none focus:ring-2 transition-all duration-300 ${
                    errors.password
                      ? 'border-red-500/50 focus:border-red-400 focus:ring-red-500/20'
                      : 'border-purple-500/30 focus:border-purple-400 focus:ring-purple-500/20'
                  }`}
                />
                {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
                <p className="text-xs text-purple-300/50 mt-2">Min 8 chars, 1 uppercase, 1 number, 1 special char</p>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-purple-200 text-xs font-bold mb-2 tracking-widest uppercase">
                  Confirm Password *
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`w-full px-4 py-3 bg-slate-800/50 border rounded-lg text-white placeholder-purple-300/50 focus:outline-none focus:ring-2 transition-all duration-300 ${
                    errors.confirmPassword
                      ? 'border-red-500/50 focus:border-red-400 focus:ring-red-500/20'
                      : 'border-purple-500/30 focus:border-purple-400 focus:ring-purple-500/20'
                  }`}
                />
                {errors.confirmPassword && <p className="text-red-400 text-xs mt-1">{errors.confirmPassword}</p>}
              </div>
            </div>

            {/* Terms checkbox */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="terms"
                name="termsAccepted"
                checked={formData.termsAccepted}
                onChange={handleChange}
                className="w-5 h-5 mt-1 cursor-pointer"
              />
              <label htmlFor="terms" className="text-purple-200/70 text-sm cursor-pointer">
                I agree to the{' '}
                <a href="#" className="text-cyan-400 hover:text-cyan-300 font-bold">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="text-cyan-400 hover:text-cyan-300 font-bold">
                  Privacy Policy
                </a>
              </label>
            </div>
            {errors.termsAccepted && <p className="text-red-400 text-xs">{errors.termsAccepted}</p>}

            {/* Sign up button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 mt-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-lg transition-all duration-300 uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-purple-500/50"
            >
              {loading ? (
                <span className="inline-flex items-center justify-center">
                  <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                  Creating Account...
                </span>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          {/* Login link */}
          <div className="mt-8 text-center text-purple-200/70 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-cyan-400 hover:text-cyan-300 font-bold">
              Sign in here
            </Link>
          </div>
        </div>

        {/* Bottom glow */}
        <div className="mt-8 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
        <p className="text-center mt-4 text-purple-300/50 text-xs uppercase tracking-widest">
          🔒 Your health data is encrypted & secure
        </p>
      </div>
    </div>
  );
};

export default SignUp;
