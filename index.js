require('dotenv').config();
const express = require('express');
const rateLimit = require('express-rate-limit');
const { generateFibonacci } = require('./utils/fibonacci');
const { filterPrimes } = require('./utils/prime');
const { calculateLCM } = require('./utils/lcm');
const { calculateHCF } = require('./utils/hcf');
const { getAIAnswer } = require('./utils/ai');

const app = express();
const PORT = process.env.PORT || 3000;
const officialEmail = process.env.OFFICIAL_EMAIL;

// Security middleware
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});

// Body parser
app.use(express.json({ limit: '10kb' }));

// Prototype pollution prevention
app.use((req, res, next) => {
  if (req.body) {
    const dangerousKeys = ['__proto__', 'constructor', 'prototype'];
    const checkObject = (obj) => {
      for (const key in obj) {
        if (dangerousKeys.includes(key)) {
          return res.status(400).json({
            is_success: false,
            official_email: officialEmail,
            error: 'Invalid request'
          });
        }
        if (typeof obj[key] === 'object' && obj[key] !== null) {
          checkObject(obj[key]);
        }
      }
    };
    checkObject(req.body);
  }
  next();
});

// Rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    is_success: false,
    official_email: officialEmail,
    error: 'Too many requests, please try again later'
  },
  standardHeaders: true,
  legacyHeaders: false
});
app.use(limiter);

// Validation functions
const validateRequest = (body) => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { valid: false, error: 'Request body must be a valid JSON object' };
  }

  const keys = Object.keys(body);
  
  if (keys.length === 0) {
    return { valid: false, error: 'Request body cannot be empty' };
  }

  if (keys.length > 1) {
    return { valid: false, error: 'Request body must contain exactly one key' };
  }

  const allowedKeys = ['fibonacci', 'prime', 'lcm', 'hcf', 'AI'];
  const key = keys[0];

  if (!allowedKeys.includes(key)) {
    return { valid: false, error: `Invalid key. Allowed keys: ${allowedKeys.join(', ')}` };
  }

  return { valid: true, key, value: body[key] };
};

const validateFibonacci = (value) => {
  if (!Number.isInteger(value) || value < 0) {
    return { valid: false, error: 'Fibonacci input must be a non-negative integer' };
  }
  return { valid: true };
};

const validatePrime = (value) => {
  if (!Array.isArray(value)) {
    return { valid: false, error: 'Prime input must be an array' };
  }
  if (value.length === 0) {
    return { valid: false, error: 'Prime input array cannot be empty' };
  }
  if (!value.every(num => Number.isInteger(num))) {
    return { valid: false, error: 'Prime input array must contain only integers' };
  }
  return { valid: true };
};

const validateLcmHcf = (value, type) => {
  if (!Array.isArray(value)) {
    return { valid: false, error: `${type.toUpperCase()} input must be an array` };
  }
  if (value.length < 2) {
    return { valid: false, error: `${type.toUpperCase()} input array must contain at least 2 elements` };
  }
  if (!value.every(num => Number.isInteger(num) && num > 0)) {
    return { valid: false, error: `${type.toUpperCase()} input array must contain only positive integers` };
  }
  return { valid: true };
};

const validateAI = (value) => {
  if (typeof value !== 'string' || value.trim().length === 0) {
    return { valid: false, error: 'AI input must be a non-empty string' };
  }
  return { valid: true };
};

// Routes
app.get('/health', (req, res) => {
  return res.status(200).json({
    is_success: true,
    official_email: officialEmail
  });
});

app.post('/bfhl', async (req, res) => {
  try {
    const validation = validateRequest(req.body);
    
    if (!validation.valid) {
      return res.status(400).json({
        is_success: false,
        official_email: officialEmail,
        error: validation.error
      });
    }

    const { key, value } = validation;
    let data;
    let specificValidation;

    switch (key) {
      case 'fibonacci':
        specificValidation = validateFibonacci(value);
        if (!specificValidation.valid) {
          return res.status(400).json({
            is_success: false,
            official_email: officialEmail,
            error: specificValidation.error
          });
        }
        data = generateFibonacci(value);
        break;

      case 'prime':
        specificValidation = validatePrime(value);
        if (!specificValidation.valid) {
          return res.status(400).json({
            is_success: false,
            official_email: officialEmail,
            error: specificValidation.error
          });
        }
        data = filterPrimes(value);
        break;

      case 'lcm':
        specificValidation = validateLcmHcf(value, 'lcm');
        if (!specificValidation.valid) {
          return res.status(400).json({
            is_success: false,
            official_email: officialEmail,
            error: specificValidation.error
          });
        }
        data = calculateLCM(value);
        break;

      case 'hcf':
        specificValidation = validateLcmHcf(value, 'hcf');
        if (!specificValidation.valid) {
          return res.status(400).json({
            is_success: false,
            official_email: officialEmail,
            error: specificValidation.error
          });
        }
        data = calculateHCF(value);
        break;

      case 'AI':
        specificValidation = validateAI(value);
        if (!specificValidation.valid) {
          return res.status(400).json({
            is_success: false,
            official_email: officialEmail,
            error: specificValidation.error
          });
        }
        try {
          data = await getAIAnswer(value);
        } catch (error) {
          return res.status(500).json({
            is_success: false,
            official_email: officialEmail,
            error: error.message
          });
        }
        break;

      default:
        return res.status(400).json({
          is_success: false,
          official_email: officialEmail,
          error: 'Invalid operation'
        });
    }

    return res.status(200).json({
      is_success: true,
      official_email: officialEmail,
      data
    });

  } catch (error) {
    return res.status(500).json({
      is_success: false,
      official_email: officialEmail,
      error: 'Internal server error'
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    is_success: false,
    official_email: officialEmail,
    error: 'Endpoint not found'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    is_success: false,
    official_email: officialEmail,
    error: 'Internal server error'
  });
});

// Start server
if (!process.env.OFFICIAL_EMAIL) {
  console.error('ERROR: OFFICIAL_EMAIL environment variable is required');
  process.exit(1);
}

if (!process.env.GEMINI_API_KEY) {
  console.warn('WARNING: GEMINI_API_KEY not set. AI endpoint will not work.');
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});

module.exports = app;
