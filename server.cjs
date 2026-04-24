# 🛡️ SpamShield — AI Email Spam Detector

## Setup Instructions

### Step 1 — Add your API Key
Rename `.env.example` to `.env` and paste your Anthropic API key:
```
ANTHROPIC_API_KEY=your_api_key_here
```
Get your key from: https://console.anthropic.com

### Step 2 — Install dependencies
```bash
npm install
```

### Step 3 — Run the app
```bash
npm start
```

This starts both the proxy server (port 3001) and React app (port 5173).

### Step 4 — Open in browser
Go to: http://localhost:5173

---

## Commands
| Command | Description |
|---|---|
| `npm install` | Install all dependencies |
| `npm start` | Run both servers together |
| `npm run dev` | Run only the React frontend |
| `npm run server` | Run only the proxy server |
