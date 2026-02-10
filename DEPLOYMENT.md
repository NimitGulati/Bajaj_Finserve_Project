# 🚀 DEPLOYMENT GUIDE

## Pre-Deployment Checklist

✅ All logic validated (run `node validate-logic.js`)
✅ `.env` file configured with your credentials
✅ Code pushed to GitHub repository
✅ No syntax errors

---

## Option 1: Deploy to Vercel (Recommended)

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Login to Vercel
```bash
vercel login
```

### Step 3: Deploy
```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N**
- Project name? **bfhl-api** (or your choice)
- Directory? **./** (press Enter)
- Override settings? **N**

### Step 4: Set Environment Variables
```bash
vercel env add OFFICIAL_EMAIL
# Enter your Chitkara email

vercel env add GEMINI_API_KEY
# Enter your Gemini API key
```

### Step 5: Deploy to Production
```bash
vercel --prod
```

### Step 6: Test Your Deployment
```bash
# Health check
curl https://your-deployment-url.vercel.app/health

# Test Fibonacci
curl -X POST https://your-deployment-url.vercel.app/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 7}'
```

---

## Option 2: Deploy to Render

### Step 1: Create Account
Go to https://render.com and sign up

### Step 2: Create New Web Service
- Click "New +" → "Web Service"
- Connect your GitHub repository
- Configure:
  - **Name**: bfhl-api
  - **Environment**: Node
  - **Build Command**: `npm install`
  - **Start Command**: `npm start`
  - **Plan**: Free

### Step 3: Add Environment Variables
In the Render dashboard:
- Add `OFFICIAL_EMAIL` = your.email@chitkara.edu.in
- Add `GEMINI_API_KEY` = your_api_key
- Add `PORT` = 3000

### Step 4: Deploy
Click "Create Web Service" and wait for deployment

### Step 5: Test
Your API will be at: `https://bfhl-api.onrender.com`

---

## Option 3: Deploy to Railway

### Step 1: Create Account
Go to https://railway.app and sign up

### Step 2: Create New Project
- Click "New Project"
- Select "Deploy from GitHub repo"
- Choose your repository

### Step 3: Add Environment Variables
- Click on your service
- Go to "Variables" tab
- Add:
  - `OFFICIAL_EMAIL`
  - `GEMINI_API_KEY`

### Step 4: Deploy
Railway will automatically deploy

### Step 5: Generate Domain
- Go to "Settings" tab
- Click "Generate Domain"
- Your API will be accessible at the generated URL

---

## Get Google Gemini API Key

1. Go to https://makersuite.google.com/app/apikey
2. Click "Create API Key"
3. Copy the key
4. Add to your `.env` file or deployment platform

**Note**: Gemini API has a free tier with generous limits.

---

## Post-Deployment Testing

### 1. Health Check
```bash
curl https://YOUR_DEPLOYMENT_URL/health
```

Expected:
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in"
}
```

### 2. Fibonacci Test
```bash
curl -X POST https://YOUR_DEPLOYMENT_URL/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 7}'
```

Expected:
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": [0,1,1,2,3,5,8]
}
```

### 3. Prime Test
```bash
curl -X POST https://YOUR_DEPLOYMENT_URL/bfhl \
  -H "Content-Type: application/json" \
  -d '{"prime": [2,4,7,9,11]}'
```

### 4. LCM Test
```bash
curl -X POST https://YOUR_DEPLOYMENT_URL/bfhl \
  -H "Content-Type: application/json" \
  -d '{"lcm": [12,18,24]}'
```

### 5. HCF Test
```bash
curl -X POST https://YOUR_DEPLOYMENT_URL/bfhl \
  -H "Content-Type: application/json" \
  -d '{"hcf": [24,36,60]}'
```

### 6. AI Test
```bash
curl -X POST https://YOUR_DEPLOYMENT_URL/bfhl \
  -H "Content-Type: application/json" \
  -d '{"AI": "What is the capital city of Maharashtra?"}'
```

Expected:
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": "Mumbai"
}
```

### 7. Error Test (Multiple Keys)
```bash
curl -X POST https://YOUR_DEPLOYMENT_URL/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 5, "prime": [2,3]}'
```

Expected:
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "Request body must contain exactly one key"
}
```

---

## Troubleshooting

### Issue: "OFFICIAL_EMAIL is not configured"
**Solution**: Add environment variable in deployment platform

### Issue: "AI service temporarily unavailable"
**Solution**: Check GEMINI_API_KEY is set correctly

### Issue: 404 on all routes
**Solution**: Check vercel.json is present and correct

### Issue: Deployment fails
**Solution**: 
- Check package.json has correct start script
- Ensure Node version is 18+
- Check all dependencies are in package.json

---

## Final Submission Checklist

- [ ] GitHub repository URL
- [ ] Deployed API base URL
- [ ] Health endpoint working: `https://YOUR_URL/health`
- [ ] All 5 operations tested and working
- [ ] Response structure matches exactly
- [ ] Error handling works correctly
- [ ] No hardcoded values
- [ ] Environment variables configured
- [ ] HTTPS enabled (automatic on all platforms)
- [ ] Public accessibility confirmed

---

## Support

If you encounter issues:
1. Check deployment logs in your platform dashboard
2. Verify environment variables are set
3. Test locally first with `npm start`
4. Ensure `.env` file is NOT pushed to GitHub (it's in .gitignore)
