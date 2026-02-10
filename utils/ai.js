const { GoogleGenerativeAI } = require('@google/generative-ai');

const getAIAnswer = async (question) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    
    const prompt = `Answer the following question with ONLY ONE WORD. No punctuation, no explanation, just the single word answer:\n\n${question}`;
    
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();
    
    const sanitized = text
      .trim()
      .replace(/[.,!?;:'"]/g, '')
      .split(/\s+/)[0];
    
    return sanitized;
  } catch (error) {
    console.error('AI Error:', error.message);
    throw new Error('AI service temporarily unavailable');
  }
};

module.exports = { getAIAnswer };
