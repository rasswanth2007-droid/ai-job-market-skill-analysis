# 🧠 AI & Data Science Job Market Intelligence Dashboard

A full-stack analytics platform that visualizes **50,243 global tech job postings (2020–2026)** to uncover skill demand, salary trends, and emerging technologies — powered by an integrated AI chat assistant.

---

## ✨ Features

### 📊 Interactive Dashboard
- **Top Skills Analysis** — Frequency-ranked skill chart with List & 2×2 Quadrant views
- **Skill Trend Tracker** — Year-over-year growth visualization (2020–2026) for 8 key skills
- **Salary Intelligence** — Horizontal bar chart with ₹ salary sorting, A–Z, and frequency modes
- **Skill Radar** — Multi-axis radar chart comparing skill profiles across job roles
- **Salary Premium Panel** — Identifies which skills command the highest pay premiums
- **Salary Anomaly Detection** — Flags statistically unusual salary-to-skill pairings
- **Skill Path Builder** — Recommends optimal learning paths based on market demand
- **Time Window Analysis** — Compare skill demand across different time periods
- **Geographic Heat Strip** — Visual breakdown of top hiring hubs worldwide

### 🤖 AI Chat Assistant (Ask AI)
- Conversational interface powered by **Groq (Llama 3.3 70B)**
- Answers questions about skills, salaries, market trends, and career advice
- Context-aware with full knowledge of the 50,243-record dataset
- **Zero background token usage** — API is only triggered on user interaction
- Horizontally scrollable quick-question suggestions

### 🔐 Authentication
- Secure login page with hashed credential verification
- No plaintext passwords stored in the codebase

### 🎨 Design
- Dark-themed premium UI with glassmorphism effects
- Fully responsive — optimized for both desktop and mobile
- Smooth micro-animations and hover interactions
- Built with Outfit & DM Mono typography

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, TypeScript, Vite |
| **Charts** | Recharts |
| **Styling** | Tailwind CSS v4 |
| **AI Engine** | Groq API (Llama 3.3 70B Versatile) |
| **Data Pipeline** | R (tidyverse, plumber) |
| **Icons** | Lucide React |
| **Deployment** | Vercel |

---

## 📂 Project Structure

```
ai-job-market-skill-analysis/
├── backend/                    # R data pipeline & API
│   ├── 01_load_clean.R         # Data loading & cleaning
│   ├── 02_skill_extraction.R   # Skill extraction from job postings
│   ├── 03_trend_aggregation.R  # Trend computation over time
│   ├── 04_skill_network.R      # Skill co-occurrence network
│   ├── 05_api.R                # Plumber REST API
│   ├── run_all.R               # Pipeline runner
│   └── dataset/                # Raw CSV data files
├── frontend/                   # React dashboard
│   ├── src/
│   │   ├── app/
│   │   │   └── App.tsx         # Main application (all panels + AI chat)
│   │   └── styles/             # CSS theme & fonts
│   ├── .env                    # API keys (git-ignored)
│   ├── .gitignore
│   └── vite.config.ts
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18+)
- **R** (v4.4+) — only needed for the data pipeline, not for the frontend

### 1. Clone the Repository
```bash
git clone https://github.com/rasswanth2007-droid/ai-job-market-skill-analysis.git
cd ai-job-market-skill-analysis
```

### 2. Setup Frontend
```bash
cd frontend
npm install
```

### 3. Configure Environment Variables
Create a `.env` file inside `frontend/`:
```env
VITE_GROQ_API_KEY=your_groq_api_key_here
VITE_LOGIN_EMAIL=your_email_here
VITE_LOGIN_PASSWORD=your_password_here
```
> Get a free Groq API key at [console.groq.com/keys](https://console.groq.com/keys)

### 4. Run the Dashboard
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 5. (Optional) Run the R Backend
```bash
cd backend
Rscript -e "library(plumber); pr <- plumb('05_api.R'); pr_run(pr, port=8000)"
```

---

## 📊 Dataset Overview

| Metric | Value |
|--------|-------|
| Total Job Postings | 50,243 |
| Time Span | 2020 – 2026 |
| Countries Covered | 12+ |
| Skills Tracked | 15 core skills |
| Top Skill by Frequency | Python (4,821 mentions) |
| Highest Paying Skill | LangChain (₹1.43 Cr avg) |
| Fastest Growing Skill | RAG (0 → 1,654 in 4 years) |

---

## 🌐 Deployment

This project is optimized for **Vercel** deployment:

1. Import the GitHub repo on [vercel.com](https://vercel.com)
2. Set **Framework Preset** to `Vite`
3. Add the 3 environment variables listed above
4. Click **Deploy**

> The frontend is fully standalone — no backend server required for production.

---

## 📄 License

This project is for educational and portfolio purposes.

---

## 👤 Author

**Rasswanth** — [GitHub](https://github.com/rasswanth2007-droid)