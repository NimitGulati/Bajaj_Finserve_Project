# 🚀 QUICK START GUIDE

## Setup (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Edit the `.env` file:
```env
PORT=3000
OFFICIAL_EMAIL=your.email@chitkara.edu.in
GEMINI_API_KEY=your_gemini_api_key
```

**Get Gemini API Key**: https://makersuite.google.com/app/apikey (Free)

### 3. Test Locally
```bash
# Start server
npm start

# In another terminal, test health endpoint
curl http://localhost:3000/health

# Test Fibonacci
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 7}'
```

### 4. Validate Logic
```bash
node validate-logic.js
```

All tests should pass ✅

---

## Deploy (10 minutes)

### Vercel (Easiest)

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Add environment variables
vercel env add OFFICIAL_EMAIL
vercel env add GEMINI_API_KEY

# Deploy to production
vercel --prod
```

Your API is now live! 🎉

---

## Test Deployment

```bash
# Replace YOUR_URL with your actual deployment URL

# Health check
curl https://YOUR_URL/health

# Fibonacci
curl -X POST https://YOUR_URL/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 7}'

# Prime
curl -X POST https://YOUR_URL/bfhl \
  -H "Content-Type: application/json" \
  -d '{"prime": [2,4,7,9,11]}'

# LCM
curl -X POST https://YOUR_URL/bfhl \
  -H "Content-Type: application/json" \
  -d '{"lcm": [12,18,24]}'

# HCF
curl -X POST https://YOUR_URL/bfhl \
  -H "Content-Type: application/json" \
  -d '{"hcf": [24,36,60]}'

# AI
curl -X POST https://YOUR_URL/bfhl \
  -H "Content-Type: application/json" \
  -d '{"AI": "What is the capital city of Maharashtra?"}'
```

---

## Submit

Provide:
1. GitHub repository URL
2. Deployed API URL (e.g., https://bfhl-api.vercel.app)
3. Health endpoint URL (e.g., https://bfhl-api.vercel.app/health)

---

## Troubleshooting

**Server won't start?**
- Check `.env` file exists and has OFFICIAL_EMAIL

**AI endpoint fails?**
- Verify GEMINI_API_KEY is set correctly
- Check API key is valid at https://makersuite.google.com

**Deployment fails?**
- Ensure package.json has correct start script
- Check Node version is 18+
- Verify all files are committed to Git

---

## Project Structure

```
bfhl-api/
├── utils/
│   ├── ai.js          # AI integration
│   ├── fibonacci.js   # Fibonacci logic
│   ├── hcf.js        # HCF calculation
│   ├── lcm.js        # LCM calculation
│   └── prime.js      # Prime filtering
├── .env              # Your credentials (DO NOT COMMIT)
├── index.js          # Main server file
├── package.json      # Dependencies
└── vercel.json       # Deployment config
```

---

## Key Features

✅ Strict single-key validation
✅ Exact response structure compliance
✅ All 5 operations (Fibonacci, Prime, LCM, HCF, AI)
✅ Google Gemini AI integration
✅ Security measures (rate limiting, input validation)
✅ Proper error handling
✅ Production-ready

---

## Need Help?

1. Check `DEPLOYMENT.md` for detailed deployment instructions
2. Check `COMPLIANCE-CHECKLIST.md` for validation checklist
3. Run `node validate-logic.js` to test logic
4. Check deployment logs in your platform dashboard

---

**You're ready to deploy!** 🚀
