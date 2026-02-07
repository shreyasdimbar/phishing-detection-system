import { Link } from "react-router-dom";
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  ScanSearch,
  Clock,
  AlertOctagon,
} from "lucide-react";
import { useAnalytics } from "../context/AnalyticsContext";

export default function Dashboard() {
  const { analytics } = useAnalytics();

  const stats = [
    {
      label: "Total Analyzed",
      value: analytics.totalAnalyzed,
      icon: Shield,
      color: "text-primary-600 dark:text-primary-400",
      bgColor: "bg-primary-100 dark:bg-primary-900/30",
    },
    {
      label: "Phishing Detected",
      value: analytics.phishingDetected,
      icon: AlertOctagon,
      color: "text-danger-600 dark:text-danger-400",
      bgColor: "bg-danger-100 dark:bg-danger-900/30",
    },
    {
      label: "Suspicious",
      value: analytics.suspiciousDetected,
      icon: AlertTriangle,
      color: "text-warning-600 dark:text-warning-400",
      bgColor: "bg-warning-100 dark:bg-warning-900/30",
    },
    {
      label: "Legitimate",
      value: analytics.legitimateMessages,
      icon: CheckCircle,
      color: "text-success-600 dark:text-success-400",
      bgColor: "bg-success-100 dark:bg-success-900/30",
    },
  ];

  const detectionRate =
    analytics.totalAnalyzed > 0
      ? Math.round(
          ((analytics.phishingDetected + analytics.suspiciousDetected) /
            analytics.totalAnalyzed) *
            100,
        )
      : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Overview of your phishing detection activity
        </p>
      </div>

      {/* Quick Action Card */}
      <div className="mb-8 animate-slide-in">
        <Link
          to="/detection"
          className="block card hover:shadow-2xl transition-all duration-300 border-2 border-primary-200 dark:border-primary-800 hover:border-primary-400 dark:hover:border-primary-600 hover:scale-[1.02] hover:-translate-y-1 group"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                Analyze a Message
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Check emails, SMS, or messages for phishing attempts
              </p>
            </div>
            <div className="p-4 bg-primary-600 rounded-xl group-hover:bg-primary-700 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
              <ScanSearch className="w-8 h-8 text-white" />
            </div>
          </div>
        </Link>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className="card hover:shadow-2xl transition-all duration-300 animate-fade-in hover:scale-105 hover:-translate-y-2 cursor-pointer group"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className={`p-3 rounded-lg ${stat.bgColor} group-hover:scale-110 transition-all duration-300`}
              >
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
              {stat.label}
            </p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white group-hover:scale-110 transition-transform duration-300">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Detection Rate Card */}
      {analytics.totalAnalyzed > 0 && (
        <div className="card mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                Threat Detection Rate
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Percentage of messages flagged as phishing or suspicious
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-primary-600 dark:text-primary-400 hover:scale-125 hover:rotate-12 transition-all duration-300 cursor-pointer" />
          </div>

          {/* Progress Bar */}
          <div className="relative">
            <div className="flex mb-2 items-center justify-between">
              <div>
                <span className="text-3xl font-bold text-gray-900 dark:text-white hover:scale-110 inline-block transition-transform duration-200 cursor-pointer">
                  {detectionRate}%
                </span>
              </div>
            </div>
            <div className="overflow-hidden h-4 text-xs flex rounded-full bg-gray-200 dark:bg-gray-700 hover:h-5 transition-all duration-200 cursor-pointer group">
              <div
                style={{ width: `${detectionRate}%` }}
                className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center transition-all duration-500 group-hover:shadow-lg ${
                  detectionRate > 50
                    ? "bg-danger-500"
                    : detectionRate > 25
                      ? "bg-warning-500"
                      : "bg-success-500"
                }`}
              />
            </div>
          </div>
        </div>
      )}

      {/* Recent Scans */}
      {analytics.recentScans.length > 0 && (
        <div className="card animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              Recent Scans
            </h3>
          </div>

          <div className="space-y-4">
            {analytics.recentScans.map((scan, index) => (
              <div
                key={scan.id}
                className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary-400 dark:hover:border-primary-600 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] hover:-translate-x-2 cursor-pointer"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          scan.classification === "Phishing"
                            ? "bg-danger-100 dark:bg-danger-900/30 text-danger-700 dark:text-danger-300"
                            : scan.classification === "Suspicious"
                              ? "bg-warning-100 dark:bg-warning-900/30 text-warning-700 dark:text-warning-300"
                              : "bg-success-100 dark:bg-success-900/30 text-success-700 dark:text-success-300"
                        }`}
                      >
                        {scan.classification}
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {scan.confidence}% confidence
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-500">
                        {new Date(scan.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2">
                      {scan.text?.substring(0, 150)}...
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {analytics.totalAnalyzed === 0 && (
        <div className="card text-center py-12 animate-fade-in">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-full hover:scale-110 transition-transform duration-300 animate-bounce-subtle">
              <ScanSearch className="w-12 h-12 text-gray-400" />
            </div>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No Scans Yet
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
            Start analyzing messages to see your statistics and recent activity
            here.
          </p>
          <Link
            to="/detection"
            className="btn-primary inline-flex items-center space-x-2 group"
          >
            <ScanSearch className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span>Start Analyzing</span>
          </Link>
        </div>
      )}
    </div>
  );
}
