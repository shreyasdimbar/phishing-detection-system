import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Lock, Mail, AlertCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate network delay for realism
    setTimeout(() => {
      const result = login(username, password);

      if (result.success) {
        navigate("/dashboard");
      } else {
        setError(result.error);
        setIsLoading(false);
      }
    }, 800);
  };

  const fillDemoCredentials = () => {
    setUsername("demo@phishguard");
    setPassword("phish123");
    setError("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800 px-4 transition-colors duration-200">
      <div className="max-w-md w-full">
        {/* Logo and Title */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-primary-600 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-110 hover:rotate-3 transition-all duration-300 cursor-pointer">
              <Shield className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            PhishGuard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Phishing Detection System
          </p>
        </div>

        {/* Login Card */}
        <div className="card animate-slide-in">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Welcome Back
          </h2>

          {/* Demo Credentials Banner */}
          <div className="mb-6 p-4 bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-lg">
            <p className="text-sm text-primary-900 dark:text-primary-100 mb-2 font-medium">
              Demo Credentials:
            </p>
            <p className="text-xs text-primary-700 dark:text-primary-300 font-mono mb-1">
              Username: demo@phishguard
            </p>
            <p className="text-xs text-primary-700 dark:text-primary-300 font-mono mb-3">
              Password: phish123
            </p>
            <button
              onClick={fillDemoCredentials}
              className="text-xs text-primary-600 dark:text-primary-400 hover:underline font-medium hover:scale-105 hover:translate-x-1 transition-all duration-200 inline-block"
            >
              Click to auto-fill →
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-danger-50 dark:bg-danger-900/20 border border-danger-200 dark:border-danger-800 rounded-lg flex items-start space-x-2 animate-fade-in">
              <AlertCircle className="w-5 h-5 text-danger-600 dark:text-danger-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-danger-700 dark:text-danger-300">
                {error}
              </p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">
                <Mail className="w-4 h-4 inline mr-2" />
                Username / Email
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="input"
                placeholder="demo@phishguard"
                required
                autoComplete="username"
              />
            </div>

            <div>
              <label className="label">
                <Lock className="w-4 h-4 inline mr-2" />
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input"
                placeholder="••••••••"
                required
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary py-3 text-lg flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <Lock className="w-5 h-5" />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          {/* Additional Info */}
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs text-center text-gray-500 dark:text-gray-400">
              This is a demo application. No real authentication is performed.
            </p>
          </div>
        </div>

        {/* Footer Note */}
        <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
          © 2026 PhishGuard - Prototype Version
        </p>
      </div>
    </div>
  );
}
