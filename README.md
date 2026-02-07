# PhishGuard - Phishing Detection System

A modern, frontend-only prototype web application for detecting phishing attempts in emails, SMS, and messaging apps. Built with React, Tailwind CSS, and smart heuristic algorithms.

![PhishGuard Banner](https://img.shields.io/badge/PhishGuard-Phishing%20Detection-blue?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2-61dafb?style=flat-square&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38bdf8?style=flat-square&logo=tailwindcss)
![License](https://img.shields.io/badge/License-Demo-green?style=flat-square)

## 🎯 Overview

PhishGuard is a comprehensive phishing detection system designed to help users identify malicious emails and messages. This is a **frontend-only prototype** with no backend dependencies, making it perfect for demonstrations, educational purposes, and hackathon presentations.

### ✨ Key Features

- **🔐 Demo Authentication** - Secure login with hardcoded credentials (no real server)
- **🔍 Smart Detection** - Rule-based heuristic analysis for phishing detection
- **📊 Real-time Analytics** - Track detection rates and message statistics
- **🎨 Modern UI/UX** - Clean, minimalistic design with smooth animations
- **🌓 Dark/Light Theme** - Toggle between themes with persistent preference
- **💾 Local Storage** - All data persisted in browser localStorage
- **📱 Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **⚡ Fast Performance** - Built with Vite for lightning-fast development

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory:**

   ```bash
   cd "c:\Users\LOQ\Desktop\WIC Cup"
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

### Demo Credentials

Use these credentials to log in:

- **Username:** `demo@phishguard`
- **Password:** `phish123`

## 📁 Project Structure

```
phishing-detection-system/
├── public/
│   └── shield.svg              # App icon
├── src/
│   ├── components/
│   │   └── Layout.jsx          # Main layout with navigation
│   ├── context/
│   │   ├── AuthContext.jsx     # Authentication state management
│   │   ├── ThemeContext.jsx    # Theme (dark/light) management
│   │   └── AnalyticsContext.jsx # Analytics data management
│   ├── pages/
│   │   ├── Login.jsx           # Login page
│   │   ├── Dashboard.jsx       # Main dashboard with stats
│   │   ├── Detection.jsx       # Phishing detection interface
│   │   └── Profile.jsx         # User profile and analytics
│   ├── utils/
│   │   └── phishingDetection.js # Detection algorithm logic
│   ├── App.jsx                 # Main app component with routing
│   ├── main.jsx               # Application entry point
│   └── index.css              # Global styles and Tailwind
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎮 How to Use

### 1. Login

- Use the demo credentials to access the application
- Click "Click to auto-fill" for quick login

### 2. Dashboard

- View your detection statistics
- See recent scans and detection rates
- Quick access to analyze messages

### 3. Detection Page

- Select message type (Email, SMS, or WhatsApp)
- Paste message content into the text area
- Click "Analyze" to detect phishing attempts
- View detailed results with:
  - Classification (Phishing/Suspicious/Legitimate)
  - Confidence score
  - Detected indicators
  - Actionable recommendations
- Save important messages for later reference

### 4. Profile & Analytics

- View your account information
- Track total analyzed messages
- See breakdown of phishing, suspicious, and legitimate messages
- Access saved messages
- Clear analytics data if needed

## 🧠 Detection Logic

The phishing detection engine uses **rule-based heuristics** with weighted scoring:

### Detection Rules

1. **Urgency Keywords** (Weight: 15)
   - "urgent", "immediately", "expires", "suspended", etc.

2. **Sensitive Information Requests** (Weight: 25)
   - Password, credit card, OTP, SSN requests

3. **Suspicious URLs** (Weight: 20)
   - URL shorteners (bit.ly, tinyurl)
   - IP addresses instead of domains
   - Non-HTTPS links

4. **Impersonation** (Weight: 15)
   - Fake banks, delivery services, government entities

5. **Monetary Requests** (Weight: 20)
   - Wire transfer, payment, prize claims

6. **Threats & Consequences** (Weight: 18)
   - Legal action, account closure warnings

7. **Grammar Indicators** (Weight: 8)
   - Poor grammar patterns common in phishing

8. **Generic Greetings** (Weight: 10)
   - "Dear Customer" instead of personalized names

### Classification Thresholds

- **Phishing:** Confidence ≥ 60%
- **Suspicious:** Confidence 30-59%
- **Legitimate:** Confidence < 30%

### Future Enhancement Path

The detection logic is structured to be easily replaced with:

- Machine Learning models (TensorFlow.js)
- Natural Language Processing (NLP)
- External API integration

## 🎨 Features Breakdown

### Authentication

- ✅ Demo-only login system
- ✅ Session persistence with localStorage
- ✅ Secure logout functionality
- ✅ Protected routes

### Phishing Detection

- ✅ Multi-type message support (Email/SMS/WhatsApp)
- ✅ Real-time analysis with visual feedback
- ✅ Confidence scoring (0-100%)
- ✅ Highlighted suspicious content
- ✅ Detailed explanations
- ✅ Actionable recommendations
- ✅ Example messages for testing

### Analytics & Profile

- ✅ Total messages analyzed counter
- ✅ Detection rate statistics
- ✅ Category breakdown (Phishing/Suspicious/Legitimate)
- ✅ Recent scan history
- ✅ Saved messages management
- ✅ Data persistence across sessions
- ✅ Clear analytics option

### UI/UX

- ✅ Modern, minimalistic design
- ✅ Smooth animations and transitions
- ✅ Dark/Light theme toggle
- ✅ Responsive mobile design
- ✅ Accessible color schemes
- ✅ Loading states and feedback
- ✅ Error handling with clear messages

## 🛠️ Tech Stack

| Technology       | Purpose                   |
| ---------------- | ------------------------- |
| **React 18**     | UI framework              |
| **Vite**         | Build tool and dev server |
| **Tailwind CSS** | Utility-first styling     |
| **React Router** | Client-side routing       |
| **Lucide React** | Icon library              |
| **Context API**  | State management          |
| **localStorage** | Data persistence          |

## 📦 Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

The build output will be in the `dist/` folder, ready to deploy to any static hosting service.

## 🚀 Deployment Options

This app can be deployed to:

- **Vercel** - `vercel --prod`
- **Netlify** - Drag & drop `dist/` folder
- **GitHub Pages** - Push `dist/` to gh-pages branch
- **Any static hosting** - Upload `dist/` folder

## 🔒 Security Notes

⚠️ **Important:** This is a **demo/prototype application**:

- No real authentication server
- Credentials are hardcoded
- All data stored in browser localStorage
- Not suitable for production use without backend integration

## 💡 Customization

### Change Demo Credentials

Edit `src/context/AuthContext.jsx`:

```javascript
const DEMO_CREDENTIALS = {
  username: "your@email",
  password: "yourpassword",
};
```

### Adjust Detection Rules

Edit `src/utils/phishingDetection.js` to modify:

- Keyword patterns
- Rule weights
- Classification thresholds

### Modify Theme Colors

Edit `tailwind.config.js` to customize:

- Color palettes
- Dark mode colors
- Animation durations

## 📊 Example Use Cases

1. **Educational Tool** - Teach users about phishing indicators
2. **Security Awareness** - Demonstrate phishing detection methods
3. **Hackathon Project** - Showcase frontend skills and UX design
4. **Proof of Concept** - Validate detection algorithm before backend development
5. **User Research** - Test UI/UX with real users

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Use a different port
npm run dev -- --port 3000
```

### Dependencies Not Installing

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Dark Mode Not Working

- Check browser localStorage isn't blocked
- Clear localStorage: `localStorage.clear()` in browser console

### Analytics Not Persisting

- Ensure browser allows localStorage
- Check for private/incognito mode restrictions

## 🤝 Contributing

This is a prototype project. Suggestions and improvements are welcome!

## 📝 License

This is a demo project created for educational and presentation purposes.

## 👨‍💻 Author

Created as a frontend engineering and UI/UX design prototype.

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Built with [Vite](https://vitejs.dev/) and [React](https://react.dev/)

---

**⚠️ Disclaimer:** This application uses frontend-only logic and does not employ real AI or machine learning. All detection is based on rule-based heuristics designed to simulate intelligent phishing detection. The system is intended for demonstration and educational purposes only.

**📧 For Production Use:** Integrate with a real backend API, implement proper authentication, and consider using ML/NLP models for improved accuracy.

---

Made with ❤️ for cybersecurity awareness
