import { createContext, useContext, useState, useEffect } from "react";

const AnalyticsContext = createContext();

const STORAGE_KEY = "phishguard_analytics";

export function AnalyticsProvider({ children }) {
  const [analytics, setAnalytics] = useState({
    totalAnalyzed: 0,
    phishingDetected: 0,
    suspiciousDetected: 0,
    legitimateMessages: 0,
    savedMessages: [],
    recentScans: [],
  });

  // Load analytics from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setAnalytics(JSON.parse(stored));
      } catch (error) {
        console.error("Failed to load analytics:", error);
      }
    }
  }, []);

  // Save analytics to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(analytics));
  }, [analytics]);

  const recordScan = (result) => {
    setAnalytics((prev) => {
      const newScan = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        ...result,
      };

      return {
        ...prev,
        totalAnalyzed: prev.totalAnalyzed + 1,
        phishingDetected:
          result.classification === "Phishing"
            ? prev.phishingDetected + 1
            : prev.phishingDetected,
        suspiciousDetected:
          result.classification === "Suspicious"
            ? prev.suspiciousDetected + 1
            : prev.suspiciousDetected,
        legitimateMessages:
          result.classification === "Legitimate"
            ? prev.legitimateMessages + 1
            : prev.legitimateMessages,
        recentScans: [newScan, ...prev.recentScans].slice(0, 10), // Keep last 10
      };
    });
  };

  const saveMessage = (message) => {
    setAnalytics((prev) => ({
      ...prev,
      savedMessages: [
        {
          id: Date.now(),
          timestamp: new Date().toISOString(),
          ...message,
        },
        ...prev.savedMessages,
      ].slice(0, 50), // Keep last 50
    }));
  };

  const removeSavedMessage = (id) => {
    setAnalytics((prev) => ({
      ...prev,
      savedMessages: prev.savedMessages.filter((msg) => msg.id !== id),
    }));
  };

  const clearAnalytics = () => {
    setAnalytics({
      totalAnalyzed: 0,
      phishingDetected: 0,
      suspiciousDetected: 0,
      legitimateMessages: 0,
      savedMessages: [],
      recentScans: [],
    });
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AnalyticsContext.Provider
      value={{
        analytics,
        recordScan,
        saveMessage,
        removeSavedMessage,
        clearAnalytics,
      }}
    >
      {children}
    </AnalyticsContext.Provider>
  );
}

export function useAnalytics() {
  const context = useContext(AnalyticsContext);
  if (!context) {
    throw new Error("useAnalytics must be used within an AnalyticsProvider");
  }
  return context;
}
