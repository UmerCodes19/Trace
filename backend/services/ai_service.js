const { GoogleGenerativeAI } = require('@google/generative-ai');
const dotenv = require('dotenv');

dotenv.config();

class AIService {
  constructor() {
    this.currentKeyIndex = 0;
    this.modelsToTry = [
      'gemini-2.0-flash-exp',
      'gemini-1.5-flash',
      'gemini-1.5-pro',
    ];
  }

  getApiKeys() {
    // Lazy-load API keys at call time instead of at module load time
    // This ensures env vars from Vercel are available
    return [
      process.env.GEMINI_API_KEY_1 || process.env.GEMINI_API_KEY || '',
      process.env.GEMINI_API_KEY_2 || '',
      process.env.GEMINI_API_KEY_3 || '',
      process.env.GEMINI_API_KEY_4 || '',
      process.env.GEMINI_API_KEY_5 || '',
    ].filter(key => key && key !== 'YOUR_API_KEY_HERE');
  }

  getNextKey() {
    const apiKeys = this.getApiKeys();
    if (apiKeys.length === 0) {
      console.error('[AIService] No API keys available! Check your environment variables.');
      return null;
    }
    const key = apiKeys[this.currentKeyIndex];
    this.currentKeyIndex = (this.currentKeyIndex + 1) % apiKeys.length;
    return key;
  }

  async comparePosts(newPost, candidates) {
    if (!candidates || candidates.length === 0) return [];

    const apiKeys = this.getApiKeys();
    console.log(`[AIService] Starting comparison with ${apiKeys.length} available API keys`);

    const prompt = `
You are an expert matching engine for a Lost & Found application at a university.
Compare the "New Post" against the list of "Potential Matches".
Evaluate if they are likely the same object based on title, description, category, and location.

New Post:
Title: ${newPost.title}
Description: ${newPost.description}
Category: ${newPost.category}
Location: ${newPost.buildingName}, Floor ${newPost.floor}, Room ${newPost.location_room}
Tags: ${JSON.stringify(newPost.aiTags)}
Image URL: ${newPost.imageUrl || (newPost.imageUrls && newPost.imageUrls[0]) || 'None'}

Potential Matches:
${candidates.map((c, i) => `
Candidate ${i + 1}:
ID: ${c.id}
Title: ${c.title}
Description: ${c.description}
Category: ${c.category}
Location: ${c.buildingName}, Floor ${c.floor}, Room ${c.location_room}
Tags: ${JSON.stringify(c.aiTags)}
Image URL: ${c.imageUrl || (c.imageUrls && c.imageUrls[0]) || 'None'}
`).join('\n')}

Note: If the Image URLs are identical or very similar, it is a near-certain match.
Return a JSON array of objects strictly following this structure:
[
  {
    "candidateId": "id of the candidate",
    "score": 0-100,
    "reason": "short explanation of why it matches or not"
  }
]
Only return the JSON array. Do not include markdown formatting or extra text.
`;

    for (let attempt = 0; attempt < apiKeys.length; attempt++) {
      const key = this.getNextKey();
      if (!key) break;

      for (const modelName of this.modelsToTry) {
        try {
          const genAI = new GoogleGenerativeAI(key);
          const model = genAI.getGenerativeModel({ 
            model: modelName,
            generationConfig: {
              responseMimeType: "application/json",
            }
          });

          const result = await model.generateContent(prompt);
          const response = await result.response;
          const text = response.text();
          
          try {
            console.log('[AIService] AI comparison successful');
            return JSON.parse(text);
          } catch (e) {
            console.error('Failed to parse Gemini response as JSON:', text);
            continue;
          }
        } catch (error) {
          console.error(`[AIService] Attempt ${attempt + 1} with model ${modelName} failed:`, error.message);
          if (error.message.includes('429') || error.message.includes('quota')) {
            console.warn('[AIService] Rate limited or quota exceeded, trying next key...');
            break; // Try next key
          }
          continue; // Try next model
        }
      }
    }

    console.error('[AIService] All API key attempts exhausted');
    return [];
  }
}

module.exports = new AIService();
