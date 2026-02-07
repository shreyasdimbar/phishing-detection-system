/**
 * Phishing Detection Engine
 *
 * This module implements rule-based heuristics to detect phishing attempts
 * in emails, SMS, and messaging apps. The logic is designed to be modular
 * and can be easily replaced with ML/NLP models in the future.
 */

// Phishing indicator patterns and their weights
const DETECTION_RULES = {
  // Urgency and threat keywords
  urgencyKeywords: {
    patterns: [
      "urgent",
      "immediately",
      "act now",
      "limited time",
      "expires",
      "suspended",
      "locked",
      "verify now",
      "confirm immediately",
      "within 24 hours",
      "account will be closed",
      "unusual activity",
      "security alert",
      "action required",
      "verify your account",
      "update required",
      "confirm your identity",
    ],
    weight: 15,
    description: "Creates artificial urgency to pressure quick action",
  },

  // Sensitive information requests
  sensitiveInfoRequests: {
    patterns: [
      "password",
      "social security",
      "ssn",
      "credit card",
      "cvv",
      "pin",
      "bank account",
      "routing number",
      "date of birth",
      "mother's maiden",
      "otp",
      "verification code",
      "one-time password",
      "security code",
      "card number",
      "expiry date",
      "account number",
      "passcode",
    ],
    weight: 25,
    description: "Requests sensitive personal or financial information",
  },

  // Suspicious URLs
  suspiciousUrlPatterns: {
    patterns: [
      /bit\.ly|tinyurl|goo\.gl|ow\.ly|is\.gd|buff\.ly|adf\.ly/i, // URL shorteners
      /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/, // IP addresses
      /@.*@/, // Multiple @ signs
      /http:\/\//, // Non-HTTPS
      /-{2,}/, // Multiple dashes
      /[0-9]{5,}/, // Long number sequences in URLs
    ],
    weight: 20,
    description: "Contains suspicious or obfuscated URLs",
  },

  // Impersonation indicators
  impersonationKeywords: {
    patterns: [
      "paypal",
      "amazon",
      "netflix",
      "microsoft",
      "apple",
      "google",
      "bank of america",
      "chase",
      "wells fargo",
      "irs",
      "fedex",
      "dhl",
      "usps",
      "ups",
      "facebook",
      "instagram",
      "twitter",
      "linkedin",
      "government",
      "tax",
      "refund",
      "delivery failed",
    ],
    weight: 15,
    description: "Impersonates well-known organizations or services",
  },

  // Monetary requests
  monetaryKeywords: {
    patterns: [
      "send money",
      "wire transfer",
      "payment required",
      "invoice attached",
      "claim your prize",
      "won a prize",
      "lottery",
      "inheritance",
      "transfer funds",
      "pay now",
      "billing problem",
      "overdue payment",
      "cryptocurrency",
      "bitcoin",
      "investment opportunity",
    ],
    weight: 20,
    description: "Requests money transfer or payment",
  },

  // Poor grammar and spelling (common in phishing)
  grammarIndicators: {
    patterns: [
      /dear (customer|user|member|sir|madam)/i, // Generic greetings
      /click here/i,
      /kindly/i, // Uncommon in legitimate emails
      /needful/i,
      /revert back/i,
    ],
    weight: 8,
    description: "Contains grammar patterns common in phishing",
  },

  // Generic greetings
  genericGreetings: {
    patterns: [
      "dear customer",
      "dear user",
      "dear member",
      "dear sir/madam",
      "valued customer",
      "hello user",
      "dear account holder",
    ],
    weight: 10,
    description: "Uses generic greeting instead of personal name",
  },

  // Threats and consequences
  threatKeywords: {
    patterns: [
      "legal action",
      "account suspended",
      "account closed",
      "blocked",
      "terminated",
      "arrest",
      "lawsuit",
      "penalty",
      "fine",
      "warrant",
      "investigation",
      "fraud",
      "unauthorized access",
    ],
    weight: 18,
    description: "Threatens negative consequences",
  },
};

/**
 * Analyzes text for phishing indicators
 * @param {string} text - The message content to analyze
 * @param {string} messageType - Type of message (email, sms, whatsapp)
 * @returns {Object} Analysis result with classification, score, and details
 */
export function analyzeMessage(text, messageType = "email") {
  if (!text || text.trim().length === 0) {
    return {
      classification: "Unknown",
      confidence: 0,
      indicators: [],
      highlightedText: text,
      explanation: "No content to analyze",
      recommendations: [],
    };
  }

  const lowerText = text.toLowerCase();
  const indicators = [];
  let totalScore = 0;
  const matches = [];

  // Check each detection rule
  Object.entries(DETECTION_RULES).forEach(([ruleName, rule]) => {
    const ruleMatches = [];

    rule.patterns.forEach((pattern) => {
      if (pattern instanceof RegExp) {
        if (pattern.test(text)) {
          ruleMatches.push(pattern.toString());
        }
      } else {
        if (lowerText.includes(pattern.toLowerCase())) {
          ruleMatches.push(pattern);
          matches.push(pattern);
        }
      }
    });

    if (ruleMatches.length > 0) {
      const score = rule.weight * Math.min(ruleMatches.length, 3); // Cap at 3 matches per rule
      totalScore += score;

      indicators.push({
        rule: ruleName,
        description: rule.description,
        matches: ruleMatches,
        score: score,
      });
    }
  });

  // Calculate confidence score (0-100)
  const maxPossibleScore = Object.values(DETECTION_RULES).reduce(
    (sum, rule) => sum + rule.weight * 3,
    0,
  );
  const confidence = Math.min(
    Math.round((totalScore / maxPossibleScore) * 100),
    99,
  );

  // Classify based on confidence score
  let classification;
  if (confidence >= 60) {
    classification = "Phishing";
  } else if (confidence >= 30) {
    classification = "Suspicious";
  } else {
    classification = "Legitimate";
  }

  // Generate highlighted text
  const highlightedText = highlightSuspiciousContent(text, matches);

  // Generate explanation
  const explanation = generateExplanation(
    classification,
    confidence,
    indicators,
    messageType,
  );

  // Generate recommendations
  const recommendations = generateRecommendations(classification, indicators);

  return {
    classification,
    confidence,
    indicators,
    highlightedText,
    explanation,
    recommendations,
    messageType,
    analyzedAt: new Date().toISOString(),
  };
}

/**
 * Highlights suspicious keywords in the text
 */
function highlightSuspiciousContent(text, matches) {
  let highlighted = text;
  const uniqueMatches = [...new Set(matches)].sort(
    (a, b) => b.length - a.length,
  );

  uniqueMatches.forEach((match) => {
    const regex = new RegExp(`(${escapeRegex(match)})`, "gi");
    highlighted = highlighted.replace(regex, "⚠️$1⚠️");
  });

  return highlighted;
}

/**
 * Escapes special regex characters
 */
function escapeRegex(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Generates a human-readable explanation
 */
function generateExplanation(
  classification,
  confidence,
  indicators,
  messageType,
) {
  let explanation = "";

  if (classification === "Phishing") {
    explanation = `This ${messageType} is highly likely to be a phishing attempt (${confidence}% confidence). `;
  } else if (classification === "Suspicious") {
    explanation = `This ${messageType} shows suspicious characteristics (${confidence}% confidence). `;
  } else {
    explanation = `This ${messageType} appears to be legitimate (${confidence}% confidence). `;
  }

  if (indicators.length > 0) {
    explanation += `Detected ${indicators.length} red flag${indicators.length > 1 ? "s" : ""}: `;
    const topIndicators = indicators
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((ind) => ind.description.toLowerCase());
    explanation += topIndicators.join(", ") + ".";
  } else {
    explanation += "No significant phishing indicators detected.";
  }

  return explanation;
}

/**
 * Generates actionable recommendations
 */
function generateRecommendations(classification, indicators) {
  const recommendations = [];

  if (classification === "Phishing") {
    recommendations.push("🚫 Do NOT click any links or download attachments");
    recommendations.push("🗑️ Delete this message immediately");
    recommendations.push(
      "📧 Report to your IT security team or email provider",
    );
    recommendations.push(
      "🔒 If you already clicked a link, change your passwords immediately",
    );
  } else if (classification === "Suspicious") {
    recommendations.push("⚠️ Verify the sender through official channels");
    recommendations.push(
      "🔍 Hover over links to check their real destination (don't click)",
    );
    recommendations.push(
      "📞 Contact the organization directly using known contact info",
    );
    recommendations.push(
      "❌ Do not provide any personal or financial information",
    );
  } else {
    recommendations.push("✅ Message appears safe, but always stay vigilant");
    recommendations.push(
      "🔍 Verify sender identity if requesting sensitive actions",
    );
    recommendations.push("🔗 Still check links before clicking");
  }

  // Add specific recommendations based on indicators
  const hasUrlIssues = indicators.some(
    (ind) => ind.rule === "suspiciousUrlPatterns",
  );
  const hasSensitiveRequest = indicators.some(
    (ind) => ind.rule === "sensitiveInfoRequests",
  );

  if (hasUrlIssues && !recommendations.some((r) => r.includes("links"))) {
    recommendations.push("🌐 The URLs in this message appear suspicious");
  }

  if (hasSensitiveRequest) {
    recommendations.push(
      "🛡️ Legitimate organizations rarely ask for sensitive info via email/SMS",
    );
  }

  return recommendations;
}

/**
 * Extracts URLs from text
 */
export function extractUrls(text) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return text.match(urlRegex) || [];
}

/**
 * Validates if a message has minimum content for analysis
 */
export function isValidForAnalysis(text) {
  return text && text.trim().length >= 10;
}
