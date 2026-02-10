# BFHL REST API - Chitkara University Qualifier Assessment

Production-ready REST API built with Node.js and Express for the Chitkara University Class of 2027 Qualifier Assessment.

## 🚀 Deployed API

- **Base URL**: `[YOUR_DEPLOYMENT_URL]`
- **Health Check**: `[YOUR_DEPLOYMENT_URL]/health`

## 📋 Tech Stack

- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **AI Integration**: Google Gemini API
- **Deployment**: Vercel/Render/Railway

## 🔧 Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
OFFICIAL_EMAIL=your.email@chitkara.edu.in
GEMINI_API_KEY=your_gemini_api_key_here
```

## 📦 Installation

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Edit .env and add your OFFICIAL_EMAIL and GEMINI_API_KEY

# Run in development mode
npm run dev

# Run in production mode
npm start
```

## 📡 API Endpoints

### 1. GET /health

Health check endpoint.

**Response (200 OK)**:
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in"
}
```

---

### 2. POST /bfhl

Main endpoint supporting 5 operations.

#### Operation 1: Fibonacci

**Request**:
```json
{
  "fibonacci": 7
}
```

**Response (200 OK)**:
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": [0, 1, 1, 2, 3, 5, 8]
}
```

---

#### Operation 2: Prime

**Request**:
```json
{
  "prime": [2, 4, 7, 9, 11]
}
```

**Response (200 OK)**:
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": [2, 7, 11]
}
```

---

#### Operation 3: LCM

**Request**:
```json
{
  "lcm": [12, 18, 24]
}
```

**Response (200 OK)**:
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": 72
}
```

---

#### Operation 4: HCF

**Request**:
```json
{
  "hcf": [24, 36, 60]
}
```

**Response (200 OK)**:
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": 12
}
```

---

#### Operation 5: AI

**Request**:
```json
{
  "AI": "What is the capital city of Maharashtra?"
}
```

**Response (200 OK)**:
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": "Mumbai"
}
```

---

## ❌ Error Responses

**400 Bad Request** (Invalid input):
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "Request body must contain exactly one key"
}
```

**500 Internal Server Error**:
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "Internal server error"
}
```

---

## 🔒 Security Features

- Input validation and sanitization
- Prototype pollution prevention
- Rate limiting (100 requests per 15 minutes)
- Security headers (XSS, MIME sniffing protection)
- Environment variable protection
- No stack trace exposure

---

## 🧪 Testing

Test all endpoints manually:

```bash
# Health check
curl https://[YOUR_DEPLOYMENT_URL]/health

# Fibonacci
curl -X POST https://[YOUR_DEPLOYMENT_URL]/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 7}'

# Prime
curl -X POST https://[YOUR_DEPLOYMENT_URL]/bfhl \
  -H "Content-Type: application/json" \
  -d '{"prime": [2,4,7,9,11]}'

# LCM
curl -X POST https://[YOUR_DEPLOYMENT_URL]/bfhl \
  -H "Content-Type: application/json" \
  -d '{"lcm": [12,18,24]}'

# HCF
curl -X POST https://[YOUR_DEPLOYMENT_URL]/bfhl \
  -H "Content-Type: application/json" \
  -d '{"hcf": [24,36,60]}'

# AI
curl -X POST https://[YOUR_DEPLOYMENT_URL]/bfhl \
  -H "Content-Type: application/json" \
  -d '{"AI": "What is the capital city of Maharashtra?"}'
```

---

## 📁 Project Structure

```
/
├── utils/
│   ├── ai.js            # AI service (Google Gemini)
│   ├── fibonacci.js     # Fibonacci logic
│   ├── hcf.js          # HCF calculation
│   ├── lcm.js          # LCM calculation
│   └── prime.js        # Prime number filtering
├── .env                # Environment variables (create from .env.example)
├── .env.example        # Environment variables template
├── .gitignore         # Git ignore rules
├── index.js           # Main entry point
├── package.json       # Dependencies
├── package-lock.json  # Dependency lock file
├── README.md          # Documentation
└── vercel.json        # Vercel deployment config
```

---

## 🚀 Deployment Instructions

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Set environment variables in Vercel dashboard
4. Deploy: `vercel --prod`

### Render

1. Create new Web Service
2. Connect GitHub repository
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables

### Railway

1. Create new project
2. Connect GitHub repository
3. Add environment variables
4. Deploy automatically

---

## ✅ Compliance Checklist

- [x] Strict response structure
- [x] Exact one key validation
- [x] All 5 operations implemented
- [x] AI integration with single-word response
- [x] Security measures
- [x] Error handling
- [x] Rate limiting
- [x] Production deployment
- [x] Public accessibility
- [x] HTTPS enabled

---

## 📝 License

MIT

---

## 👤 Author

Chitkara University - Class of 2027
