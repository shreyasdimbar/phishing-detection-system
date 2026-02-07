import { useState } from "react";
import {
  User,
  Mail,
  Calendar,
  Award,
  BarChart3,
  Trash2,
  Shield,
  Clock,
  AlertOctagon,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useAnalytics } from "../context/AnalyticsContext";

export default function Profile() {
  const { user } = useAuth();
  const { analytics, removeSavedMessage, clearAnalytics } = useAnalytics();
  const [activeTab, setActiveTab] = useState("overview");

  const handleClearAnalytics = () => {
    if (
      window.confirm(
        "Are you sure you want to clear all analytics data? This cannot be undone.",
      )
    ) {
      clearAnalytics();
    }
  };

  const phishingRate =
    analytics.totalAnalyzed > 0
      ? Math.round((analytics.phishingDetected / analytics.totalAnalyzed) * 100)
      : 0;

  const suspiciousRate =
    analytics.totalAnalyzed > 0
      ? Math.round(
          (analytics.suspiciousDetected / analytics.totalAnalyzed) * 100,
        )
      : 0;

  const legitimateRate =
    analytics.totalAnalyzed > 0
      ? Math.round(
          (analytics.legitimateMessages / analytics.totalAnalyzed) * 100,
        )
      : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Profile & Analytics
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Your account information and detection statistics
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="card animate-slide-in sticky top-24">
            {/* Avatar */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary-600 text-white text-3xl font-bold mb-4 hover:scale-110 hover:rotate-6 hover:shadow-2xl transition-all duration-300 cursor-pointer">
                {user?.name?.charAt(0) || "D"}
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {user?.name}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {user?.role}
              </p>
            </div>

            {/* User Info */}
            <div className="space-y-4 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-3 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:translate-x-2 transition-all duration-200 cursor-pointer">
                <Mail className="w-5 h-5 text-gray-400 hover:text-primary-500 transition-colors" />
                <span className="text-sm">{user?.username}</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:translate-x-2 transition-all duration-200 cursor-pointer">
                <Calendar className="w-5 h-5 text-gray-400 hover:text-primary-500 transition-colors" />
                <span className="text-sm">
                  Joined {new Date(user?.joinedDate).toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center space-x-3 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:translate-x-2 transition-all duration-200 cursor-pointer">
                <Shield className="w-5 h-5 text-gray-400 hover:text-primary-500 transition-colors" />
                <span className="text-sm">Security Analyst</span>
              </div>
            </div>

            {/* Badge */}
            <div className="mt-6 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-all duration-300 hover:scale-105 cursor-pointer group">
              <div className="flex items-center space-x-3">
                <Award className="w-8 h-8 text-primary-600 dark:text-primary-400 group-hover:rotate-12 group-hover:scale-110 transition-all duration-300" />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    Phishing Hunter
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {analytics.totalAnalyzed} messages analyzed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Analytics Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tabs */}
          <div className="card animate-slide-in">
            <div className="flex space-x-1 border-b border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setActiveTab("overview")}
                className={`px-4 py-2 font-medium transition-all duration-200 relative hover:scale-105 ${
                  activeTab === "overview"
                    ? "text-primary-600 dark:text-primary-400"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
                }`}
              >
                Overview
                {activeTab === "overview" && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 dark:bg-primary-400 animate-fade-in" />
                )}
              </button>
              <button
                onClick={() => setActiveTab("saved")}
                className={`px-4 py-2 font-medium transition-all duration-200 relative hover:scale-105 ${
                  activeTab === "saved"
                    ? "text-primary-600 dark:text-primary-400"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
                }`}
              >
                Saved Messages ({analytics.savedMessages.length})
                {activeTab === "saved" && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 dark:bg-primary-400 animate-fade-in" />
                )}
              </button>
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === "overview" && (
            <div className="space-y-6 animate-fade-in">
              {/* Statistics */}
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2" />
                    Detection Statistics
                  </h3>
                  <button
                    onClick={handleClearAnalytics}
                    className="text-sm text-danger-600 hover:text-danger-700 dark:text-danger-400 dark:hover:text-danger-300 flex items-center space-x-1 hover:scale-110 transition-all duration-200 hover:bg-danger-50 dark:hover:bg-danger-900/20 px-2 py-1 rounded-lg group"
                  >
                    <Trash2 className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                    <span>Clear Data</span>
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Total Analyzed */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Total Analyzed
                      </span>
                      <span className="text-2xl font-bold text-gray-900 dark:text-white">
                        {analytics.totalAnalyzed}
                      </span>
                    </div>
                  </div>

                  {/* Phishing Detected */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <AlertOctagon className="w-4 h-4 text-danger-600 dark:text-danger-400" />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Phishing Detected
                        </span>
                      </div>
                      <span className="text-lg font-semibold text-danger-600 dark:text-danger-400">
                        {analytics.phishingDetected} ({phishingRate}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-danger-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${phishingRate}%` }}
                      />
                    </div>
                  </div>

                  {/* Suspicious */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <AlertTriangle className="w-4 h-4 text-warning-600 dark:text-warning-400" />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Suspicious Messages
                        </span>
                      </div>
                      <span className="text-lg font-semibold text-warning-600 dark:text-warning-400">
                        {analytics.suspiciousDetected} ({suspiciousRate}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-warning-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${suspiciousRate}%` }}
                      />
                    </div>
                  </div>

                  {/* Legitimate */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-success-600 dark:text-success-400" />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Legitimate Messages
                        </span>
                      </div>
                      <span className="text-lg font-semibold text-success-600 dark:text-success-400">
                        {analytics.legitimateMessages} ({legitimateRate}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-success-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${legitimateRate}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              {analytics.recentScans.length > 0 && (
                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Clock className="w-5 h-5 mr-2" />
                    Recent Activity
                  </h3>
                  <div className="space-y-3">
                    {analytics.recentScans.slice(0, 5).map((scan) => (
                      <div
                        key={scan.id}
                        className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 hover:shadow-lg hover:scale-[1.02] hover:border-primary-400 dark:hover:border-primary-600 transition-all duration-300 cursor-pointer"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span
                            className={`text-xs font-medium px-2 py-1 rounded ${
                              scan.classification === "Phishing"
                                ? "bg-danger-100 dark:bg-danger-900/30 text-danger-700 dark:text-danger-300"
                                : scan.classification === "Suspicious"
                                  ? "bg-warning-100 dark:bg-warning-900/30 text-warning-700 dark:text-warning-300"
                                  : "bg-success-100 dark:bg-success-900/30 text-success-700 dark:text-success-300"
                            }`}
                          >
                            {scan.classification}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {new Date(scan.timestamp).toLocaleString()}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-1">
                          {scan.text?.substring(0, 100)}...
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "saved" && (
            <div className="animate-fade-in">
              {analytics.savedMessages.length > 0 ? (
                <div className="space-y-4">
                  {analytics.savedMessages.map((message) => (
                    <div
                      key={message.id}
                      className="card hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 group"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <span
                            className={`text-xs font-medium px-3 py-1 rounded-full ${
                              message.classification === "Phishing"
                                ? "bg-danger-100 dark:bg-danger-900/30 text-danger-700 dark:text-danger-300"
                                : message.classification === "Suspicious"
                                  ? "bg-warning-100 dark:bg-warning-900/30 text-warning-700 dark:text-warning-300"
                                  : "bg-success-100 dark:bg-success-900/30 text-success-700 dark:text-success-300"
                            }`}
                          >
                            {message.classification}
                          </span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {message.confidence}% confidence
                          </span>
                        </div>
                        <button
                          onClick={() => removeSavedMessage(message.id)}
                          className="text-danger-600 hover:text-danger-700 dark:text-danger-400 dark:hover:text-danger-300 hover:scale-125 hover:rotate-12 transition-all duration-200 active:scale-90"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-sm text-gray-700 dark:text-gray-300 mb-2 whitespace-pre-wrap">
                        {message.text}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">
                        Saved on {new Date(message.timestamp).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="card text-center py-12">
                  <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-full inline-block mb-4">
                    <Shield className="w-12 h-12 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    No Saved Messages
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Messages you save from the detection page will appear here
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
