# 🧪 POSTMAN TESTING GUIDE

## Setup Postman Collection

### Base URL
- **Local**: `http://localhost:3000`
- **Deployed**: `https://your-deployment-url.vercel.app`

---

## ✅ TEST 1: Health Check

**Method**: `GET`  
**URL**: `{{baseURL}}/health`  
**Headers**: None  
**Body**: None

**Expected Response** (200 OK):
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in"
}
```

---

## ✅ TEST 2: Fibonacci - Valid (n=7)

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "fibonacci": 7
}
```

**Expected Response** (200 OK):
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": [0, 1, 1, 2, 3, 5, 8]
}
```

---

## ✅ TEST 3: Fibonacci - Edge Case (n=0)

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "fibonacci": 0
}
```

**Expected Response** (200 OK):
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": []
}
```

---

## ✅ TEST 4: Fibonacci - Edge Case (n=1)

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "fibonacci": 1
}
```

**Expected Response** (200 OK):
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": [0]
}
```

---

## ✅ TEST 5: Prime - Valid

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "prime": [2, 4, 7, 9, 11]
}
```

**Expected Response** (200 OK):
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": [2, 7, 11]
}
```

---

## ✅ TEST 6: Prime - With Negatives and Zero

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "prime": [-5, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
}
```

**Expected Response** (200 OK):
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": [2, 3, 5, 7]
}
```

---

## ✅ TEST 7: LCM - Valid

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "lcm": [12, 18, 24]
}
```

**Expected Response** (200 OK):
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": 72
}
```

---

## ✅ TEST 8: LCM - Two Numbers

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "lcm": [4, 6]
}
```

**Expected Response** (200 OK):
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": 12
}
```

---

## ✅ TEST 9: HCF - Valid

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "hcf": [24, 36, 60]
}
```

**Expected Response** (200 OK):
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": 12
}
```

---

## ✅ TEST 10: HCF - Two Numbers

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "hcf": [48, 18]
}
```

**Expected Response** (200 OK):
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": 6
}
```

---

## ✅ TEST 11: AI - Valid Question

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "AI": "What is the capital city of Maharashtra?"
}
```

**Expected Response** (200 OK):
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": "Mumbai"
}
```

---

## ❌ TEST 12: Error - Multiple Keys

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "fibonacci": 5,
  "prime": [2, 3]
}
```

**Expected Response** (400 Bad Request):
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "Request body must contain exactly one key"
}
```

---

## ❌ TEST 13: Error - Empty Body

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{}
```

**Expected Response** (400 Bad Request):
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "Request body cannot be empty"
}
```

---

## ❌ TEST 14: Error - Invalid Key

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "invalid": 123
}
```

**Expected Response** (400 Bad Request):
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "Invalid key. Allowed keys: fibonacci, prime, lcm, hcf, AI"
}
```

---

## ❌ TEST 15: Error - Fibonacci Negative

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "fibonacci": -5
}
```

**Expected Response** (400 Bad Request):
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "Fibonacci input must be a non-negative integer"
}
```

---

## ❌ TEST 16: Error - Fibonacci String

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "fibonacci": "5"
}
```

**Expected Response** (400 Bad Request):
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "Fibonacci input must be a non-negative integer"
}
```

---

## ❌ TEST 17: Error - Fibonacci Decimal

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "fibonacci": 5.5
}
```

**Expected Response** (400 Bad Request):
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "Fibonacci input must be a non-negative integer"
}
```

---

## ❌ TEST 18: Error - Prime Empty Array

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "prime": []
}
```

**Expected Response** (400 Bad Request):
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "Prime input array cannot be empty"
}
```

---

## ❌ TEST 19: Error - Prime Not Array

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "prime": 5
}
```

**Expected Response** (400 Bad Request):
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "Prime input must be an array"
}
```

---

## ❌ TEST 20: Error - Prime String in Array

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "prime": [2, "3", 5]
}
```

**Expected Response** (400 Bad Request):
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "Prime input array must contain only integers"
}
```

---

## ❌ TEST 21: Error - LCM Single Element

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "lcm": [12]
}
```

**Expected Response** (400 Bad Request):
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "LCM input array must contain at least 2 elements"
}
```

---

## ❌ TEST 22: Error - LCM With Zero

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "lcm": [0, 12]
}
```

**Expected Response** (400 Bad Request):
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "LCM input array must contain only positive integers"
}
```

---

## ❌ TEST 23: Error - HCF Single Element

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "hcf": [24]
}
```

**Expected Response** (400 Bad Request):
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "HCF input array must contain at least 2 elements"
}
```

---

## ❌ TEST 24: Error - AI Empty String

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "AI": ""
}
```

**Expected Response** (400 Bad Request):
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "AI input must be a non-empty string"
}
```

---

## ❌ TEST 25: Error - AI Not String

**Method**: `POST`  
**URL**: `{{baseURL}}/bfhl`  
**Headers**: 
- `Content-Type: application/json`

**Body** (raw JSON):
```json
{
  "AI": 123
}
```

**Expected Response** (400 Bad Request):
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "AI input must be a non-empty string"
}
```

---

## 📋 Postman Collection Setup

### 1. Create Environment Variables

In Postman, create an environment with:

**Variable**: `baseURL`  
**Initial Value**: `http://localhost:3000`  
**Current Value**: `http://localhost:3000`

(Change to your deployed URL when testing production)

### 2. Import Collection

Create a new collection called "BFHL API Tests" and add all the above requests.

### 3. Add Tests (Optional)

For each request, you can add test scripts in the "Tests" tab:

```javascript
// Test for success responses
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response has is_success field", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('is_success');
});

pm.test("Response has official_email field", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('official_email');
});

pm.test("Response has data field", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('data');
});

pm.test("is_success is true", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.is_success).to.eql(true);
});
```

For error responses:

```javascript
// Test for error responses
pm.test("Status code is 400", function () {
    pm.response.to.have.status(400);
});

pm.test("Response has is_success field", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('is_success');
});

pm.test("Response has error field", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('error');
});

pm.test("is_success is false", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.is_success).to.eql(false);
});
```

---

## 🚀 Quick Test Sequence

Run tests in this order:

1. ✅ Health Check (verify server is running)
2. ✅ Fibonacci valid cases (3 tests)
3. ✅ Prime valid cases (2 tests)
4. ✅ LCM valid cases (2 tests)
5. ✅ HCF valid cases (2 tests)
6. ✅ AI valid case (1 test)
7. ❌ All error cases (14 tests)

**Total**: 25 comprehensive tests

---

## ✅ Success Criteria

All tests should:
- Return correct HTTP status codes
- Have exact response structure
- Include `is_success`, `official_email` fields
- Success responses have `data` field
- Error responses have `error` field
- No extra fields in responses

---

## 📝 Notes

- Replace `your.email@chitkara.edu.in` with your actual email in expected responses
- AI responses may vary slightly but should always be a single word
- Test locally first before testing deployed version
- Save all requests in a Postman collection for easy re-testing
