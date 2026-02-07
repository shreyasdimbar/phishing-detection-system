import { Outlet, Link, useLocation } from "react-router-dom";
import {
  Shield,
  Moon,
  Sun,
  User,
  LogOut,
  BarChart3,
  ScanSearch,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Bar */}
      <nav className="bg-white dark:bg-gray-800 shadow-lg sticky top-0 z-50 transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Brand */}
            <Link to="/dashboard" className="flex items-center space-x-3 group">
              <div className="p-2 bg-primary-600 rounded-lg group-hover:bg-primary-700 transition-colors">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-gray-100">
                PhishGuard
              </span>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-1">
              <NavLink
                to="/dashboard"
                icon={BarChart3}
                isActive={isActive("/dashboard")}
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/detection"
                icon={ScanSearch}
                isActive={isActive("/detection")}
              >
                Analyze
              </NavLink>
              <NavLink
                to="/profile"
                icon={User}
                isActive={isActive("/profile")}
              >
                Profile
              </NavLink>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-2">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 hover:scale-110 hover:rotate-12 active:scale-95"
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <Sun className="w-5 h-5 text-yellow-500 animate-pulse-slow" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-600" />
                )}
              </button>

              {/* User Menu */}
              <div className="hidden md:flex items-center space-x-3 ml-4 pl-4 border-l border-gray-300 dark:border-gray-600">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {user?.name}
                </span>
                <button
                  onClick={logout}
                  className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-danger-600 dark:hover:text-danger-400 text-gray-700 dark:text-gray-300 transition-all duration-200 hover:scale-105 active:scale-95"
                  aria-label="Logout"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm">Logout</span>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex items-center justify-around py-2 border-t border-gray-200 dark:border-gray-700">
            <MobileNavLink
              to="/dashboard"
              icon={BarChart3}
              isActive={isActive("/dashboard")}
            >
              Dashboard
            </MobileNavLink>
            <MobileNavLink
              to="/detection"
              icon={ScanSearch}
              isActive={isActive("/detection")}
            >
              Analyze
            </MobileNavLink>
            <MobileNavLink
              to="/profile"
              icon={User}
              isActive={isActive("/profile")}
            >
              Profile
            </MobileNavLink>
            <button
              onClick={logout}
              className="flex flex-col items-center space-y-1 px-3 py-1 text-gray-600 dark:text-gray-400 hover:text-danger-600 dark:hover:text-danger-400 transition-all duration-200 hover:scale-110 active:scale-95"
            >
              <LogOut className="w-5 h-5" />
              <span className="text-xs">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-4 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200">
            © 2026 PhishGuard - Phishing Detection System | Demo Prototype
          </p>
        </div>
      </footer>
    </div>
  );
}

function NavLink({ to, icon: Icon, children, isActive }) {
  return (
    <Link
      to={to}
      className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
        isActive
          ? "bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300"
          : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
      }`}
    >
      <Icon className="w-4 h-4" />
      <span>{children}</span>
    </Link>
  );
}

function MobileNavLink({ to, icon: Icon, children, isActive }) {
  return (
    <Link
      to={to}
      className={`flex flex-col items-center space-y-1 px-3 py-1 rounded-lg transition-colors ${
        isActive
          ? "text-primary-600 dark:text-primary-400"
          : "text-gray-600 dark:text-gray-400"
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="text-xs">{children}</span>
    </Link>
  );
}
