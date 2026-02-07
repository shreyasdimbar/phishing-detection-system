import { useState } from "react";
import {
  ScanSearch,
  Mail,
  MessageSquare,
  Smartphone,
  AlertTriangle,
  CheckCircle,
  AlertOctagon,
  Lightbulb,
  Save,
  RotateCcw,
  Loader,
} from "lucide-react";
import { analyzeMessage, isValidForAnalysis } from "../utils/phishingDetection";
import { useAnalytics } from "../context/AnalyticsContext";

const MESSAGE_TYPES = [
  { value: "email", label: "Email", icon: Mail },
  { value: "sms", label: "SMS", icon: Smartphone },
  { value: "whatsapp", label: "WhatsApp", icon: MessageSquare },
];

const EXAMPLE_MESSAGES = {
  phishing: `URGENT: Your Bank Account Has Been Suspended!

Dear Valued Customer,

We detected unusual activity on your account. Your account will be permanently closed within 24 hours unless you verify your identity immediately.

Click here to verify now: http://secure-bank-verify-123456.com

Please provide your:
- Account number
- Social Security Number  
- Card CVV
- One-time password

Failure to act will result in legal action.

Security Department
Customer Service`,

  suspicious: `Hello,

You have won a $5000 Amazon gift card! 

Claim your prize now by clicking this link: bit.ly/claim-prize-12345

This offer expires in 2 hours. Act fast!

Amazon Rewards Team`,

  legitimate: `Hi there,

Thank you for your recent purchase! Your order #12345 has been shipped and should arrive by February 10th.

You can track your package here: https://www.example-store.com/tracking/12345

If you have any questions, feel free to reply to this email.

Best regards,
Customer Service Team
Example Store`,
};

export default function Detection() {
  const [messageText, setMessageText] = useState("");
  const [messageType, setMessageType] = useState("email");
  const [result, setResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { recordScan, saveMessage } = useAnalytics();

  const handleAnalyze = () => {
    if (!isValidForAnalysis(messageText)) {
      alert("Please enter at least 10 characters to analyze");
      return;
    }

    setIsAnalyzing(true);
    setResult(null);

    // Simulate analysis delay for realism
    setTimeout(() => {
      const analysisResult = analyzeMessage(messageText, messageType);
      setResult(analysisResult);
      recordScan({
        text: messageText,
        classification: analysisResult.classification,
        confidence: analysisResult.confidence,
        messageType: messageType,
      });
      setIsAnalyzing(false);
    }, 1500);
  };

  const handleReset = () => {
    setMessageText("");
    setResult(null);
  };

  const handleSave = () => {
    if (result) {
      saveMessage({
        text: messageText,
        ...result,
      });
      alert("Message saved to your profile!");
    }
  };

  const loadExample = (type) => {
    setMessageText(EXAMPLE_MESSAGES[type]);
    setResult(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Phishing Detection
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Paste any email or message content below to analyze for phishing
          attempts
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Message Type Selector */}
          <div className="card animate-slide-in">
            <label className="label mb-3">Message Type</label>
            <div className="grid grid-cols-3 gap-3">
              {MESSAGE_TYPES.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  onClick={() => setMessageType(value)}
                  className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all duration-200 hover:scale-105 hover:shadow-lg active:scale-95 ${
                    messageType === value
                      ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 scale-105"
                      : "border-gray-300 dark:border-gray-600 hover:border-primary-300 dark:hover:border-primary-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                  }`}
                >
                  <Icon
                    className={`w-6 h-6 mb-2 transition-transform duration-200 ${messageType === value ? "scale-110" : ""}`}
                  />
                  <span className="text-sm font-medium">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Text Input */}
          <div
            className="card animate-slide-in"
            style={{ animationDelay: "100ms" }}
          >
            <label className="label mb-3">Message Content</label>
            <textarea
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              className="input min-h-[300px] font-mono text-sm resize-y"
              placeholder="Paste your email or message content here..."
            />
            <div className="flex items-center justify-between mt-3">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {messageText.length} characters
              </span>
              <div className="flex space-x-2">
                <button
                  onClick={handleReset}
                  className="btn-secondary text-sm flex items-center space-x-1"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Clear</span>
                </button>
                <button
                  onClick={handleAnalyze}
                  disabled={!messageText.trim() || isAnalyzing}
                  className="btn-primary text-sm flex items-center space-x-2"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      <span>Analyzing...</span>
                    </>
                  ) : (
                    <>
                      <ScanSearch className="w-4 h-4" />
                      <span>Analyze</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Example Messages */}
          <div
            className="card animate-slide-in"
            style={{ animationDelay: "200ms" }}
          >
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
              Try Example Messages:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => loadExample("phishing")}
                className="p-3 rounded-lg border-2 border-danger-200 dark:border-danger-800 hover:bg-danger-50 dark:hover:bg-danger-900/20 text-left transition-colors"
              >
                <p className="text-sm font-medium text-danger-700 dark:text-danger-300">
                  Phishing Email
                </p>
                <p className="text-xs text-danger-600 dark:text-danger-400 mt-1">
                  High threat level
                </p>
              </button>
              <button
                onClick={() => loadExample("suspicious")}
                className="p-3 rounded-lg border-2 border-warning-200 dark:border-warning-800 hover:bg-warning-50 dark:hover:bg-warning-900/20 text-left transition-colors"
              >
                <p className="text-sm font-medium text-warning-700 dark:text-warning-300">
                  Suspicious Message
                </p>
                <p className="text-xs text-warning-600 dark:text-warning-400 mt-1">
                  Medium threat
                </p>
              </button>
              <button
                onClick={() => loadExample("legitimate")}
                className="p-3 rounded-lg border-2 border-success-200 dark:border-success-800 hover:bg-success-50 dark:hover:bg-success-900/20 text-left transition-colors"
              >
                <p className="text-sm font-medium text-success-700 dark:text-success-300">
                  Legitimate Email
                </p>
                <p className="text-xs text-success-600 dark:text-success-400 mt-1">
                  Safe message
                </p>
              </button>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="lg:col-span-1">
          {result ? (
            <div className="space-y-6 animate-fade-in">
              {/* Classification Result */}
              <div className="card">
                <div className="text-center mb-4">
                  {result.classification === "Phishing" && (
                    <div className="p-4 bg-danger-100 dark:bg-danger-900/30 rounded-full inline-block mb-3 hover:scale-110 transition-transform duration-300 animate-pulse">
                      <AlertOctagon className="w-12 h-12 text-danger-600 dark:text-danger-400" />
                    </div>
                  )}
                  {result.classification === "Suspicious" && (
                    <div className="p-4 bg-warning-100 dark:bg-warning-900/30 rounded-full inline-block mb-3 hover:scale-110 transition-transform duration-300 animate-pulse-slow">
                      <AlertTriangle className="w-12 h-12 text-warning-600 dark:text-warning-400" />
                    </div>
                  )}
                  {result.classification === "Legitimate" && (
                    <div className="p-4 bg-success-100 dark:bg-success-900/30 rounded-full inline-block mb-3 hover:scale-110 transition-transform duration-300">
                      <CheckCircle className="w-12 h-12 text-success-600 dark:text-success-400" />
                    </div>
                  )}

                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {result.classification}
                  </h3>
                  <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                    {result.confidence}%
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Confidence Score
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    {result.explanation}
                  </p>
                </div>
              </div>

              {/* Indicators */}
              {result.indicators.length > 0 && (
                <div className="card">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2 text-warning-600" />
                    Detected Indicators ({result.indicators.length})
                  </h4>
                  <div className="space-y-2">
                    {result.indicators.slice(0, 5).map((indicator, index) => (
                      <div
                        key={index}
                        className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 hover:scale-[1.02] hover:shadow-md transition-all duration-200 cursor-pointer"
                      >
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {indicator.description}
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                          Score: {indicator.score}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recommendations */}
              <div className="card">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                  <Lightbulb className="w-5 h-5 mr-2 text-primary-600 animate-pulse-slow" />
                  Recommendations
                </h4>
                <ul className="space-y-2">
                  {result.recommendations.map((rec, index) => (
                    <li
                      key={index}
                      className="text-sm text-gray-700 dark:text-gray-300 flex items-start p-2 rounded hover:bg-gray-50 dark:hover:bg-gray-700 hover:scale-[1.02] transition-all duration-200"
                    >
                      <span className="mr-2">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <button
                onClick={handleSave}
                className="w-full btn-secondary flex items-center justify-center space-x-2 group"
              >
                <Save className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>Save to Profile</span>
              </button>
            </div>
          ) : (
            <div className="card text-center py-12">
              <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-full inline-block mb-4 hover:scale-110 transition-transform duration-300 animate-bounce-subtle">
                <ScanSearch className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Ready to Analyze
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Paste message content and click Analyze to detect phishing
                attempts
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
