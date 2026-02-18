import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showBlob, setShowBlob] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if already logged in
    const token = localStorage.getItem('authToken');
    if (token) {
      navigate('/dashboard');
    }
  }, [navigate]);

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validate inputs
      if (!email.trim()) {
        setError('Email is required');
        setLoading(false);
        return;
      }

      if (!validateEmail(email)) {
        setError('Please enter a valid email address');
        setLoading(false);
        return;
      }

      if (!password) {
        setError('Password is required');
        setLoading(false);
        return;
      }

      if (password.length < 6) {
        setError('Password must be at least 6 characters');
        setLoading(false);
        return;
      }

      // Call login API
      const response = await authAPI.login(email, password);

      if (response.success) {
        // Store token and user info
        localStorage.setItem('authToken', response.token);
        localStorage.setItem('userId', response.user.id);
        localStorage.setItem('userName', response.user.name);
        localStorage.setItem('userEmail', response.user.email);

        // Navigate to dashboard
        setTimeout(() => {
          navigate('/dashboard');
        }, 500);
      } else {
        setError(response.message || 'Login failed. Please try again.');
      }
    } catch (err) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    setEmail('demo@healthcare.com');
    setPassword('demo123');
    setError('');
    setLoading(true);

    setTimeout(() => {
      handleLoginWithCredentials('demo@healthcare.com', 'demo123');
    }, 300);
  };

  const handleLoginWithCredentials = async (demoEmail, demoPassword) => {
    try {
      const response = await authAPI.login(demoEmail, demoPassword);

      if (response.success) {
        localStorage.setItem('authToken', response.token);
        localStorage.setItem('userId', response.user.id);
        localStorage.setItem('userName', response.user.name);
        localStorage.setItem('userEmail', response.user.email);

        setTimeout(() => {
          navigate('/dashboard');
        }, 500);
      } else {
        setError('Demo login failed');
      }
    } catch {
      setError('An error occurred');
    } finally {
      setLoading(false);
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
      <div className="w-full max-w-md relative z-10">
        <div className="bg-slate-900/40 backdrop-blur-2xl rounded-2xl p-8 border border-purple-500/20 shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 mb-2 tracking-wider uppercase">
              HealthVibe
            </h1>
            <p className="text-purple-200/70 text-sm font-medium tracking-widest">WELCOME TO YOUR WELLNESS JOURNEY</p>
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
              <p className="text-red-200 text-sm font-medium">{error}</p>
            </div>
          )}

          {/* Login form */}
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email input */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 tracking-widest uppercase">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
              />
            </div>

            {/* Password input */}
            <div>
              <label className="block text-purple-200 text-xs font-bold mb-2 tracking-widest uppercase">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
              />
            </div>

            {/* Remember me */}
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center text-purple-200/70 hover:text-purple-200 cursor-pointer">
                <input type="checkbox" className="mr-2 w-4 h-4" />
                Remember me
              </label>
              <a href="#" className="text-cyan-400 hover:text-cyan-300 font-medium">
                Forgot password?
              </a>
            </div>

            {/* Login button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 mt-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-lg transition-all duration-300 uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-purple-500/50"
            >
              {loading ? (
                <span className="inline-flex items-center justify-center">
                  <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </button>

            {/* Demo button */}
            <button
              type="button"
              onClick={handleDemoLogin}
              disabled={loading}
              className="w-full py-3 bg-slate-800/50 hover:bg-slate-700/50 border border-cyan-500/30 text-cyan-300 font-bold rounded-lg transition-all duration-300 uppercase tracking-widest disabled:opacity-50"
            >
              Try Demo Account
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"></div>
            <span className="px-4 text-purple-300/50 text-xs uppercase font-bold">or continue with</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"></div>
          </div>

          {/* Social buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button className="py-3 px-4 bg-slate-800/50 hover:bg-slate-700/50 border border-purple-500/30 rounded-lg text-white font-bold transition-all duration-300 text-sm uppercase">
              Google
            </button>
            <button className="py-3 px-4 bg-slate-800/50 hover:bg-slate-700/50 border border-purple-500/30 rounded-lg text-white font-bold transition-all duration-300 text-sm uppercase">
              Apple
            </button>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center text-purple-200/70 text-sm">
            Don't have an account?{' '}
            <Link to="/signup" className="text-cyan-400 hover:text-cyan-300 font-bold">
              Sign up here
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

export default Login;
