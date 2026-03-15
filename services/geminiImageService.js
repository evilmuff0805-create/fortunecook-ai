const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generateImage(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: prompt,
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return {
          success: true,
          imageData: part.inlineData.data,
          mimeType: part.inlineData.mimeType,
        };
      }
    }
    return { success: false, error: 'No image in response' };
  } catch (err) {
    console.error('[gemini-image] Error:', err.message);
    // 첫 번째 모델 실패 시 fallback
    try {
      console.log('[gemini-image] Trying fallback model: gemini-3.1-flash-image-preview');
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: prompt,
        config: {
          responseModalities: ['TEXT', 'IMAGE'],
        },
      });
     for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return {
            success: true,
            imageData: part.inlineData.data,
            mimeType: part.inlineData.mimeType,
          };
        }
      }
      return { success: false, error: 'No image in fallback response' };
    } catch (fallbackErr) {
      console.error('[gemini-image] Fallback also failed:', fallbackErr.message);
      return { success: false, error: fallbackErr.message };
    }
  }
}

module.exports = { generateImage };
