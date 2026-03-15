/* Phase 2 전용 Groq 호출 유틸리티
   - groqService.js를 수정하지 않고 max_tokens + 강화된 파싱 지원 */

const Groq = require('groq-sdk');

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const MODEL = 'meta-llama/llama-4-scout-17b-16e-instruct';

function parseAIResponse(text) {
  // 1) 직접 파싱
  try { return JSON.parse(text); } catch (_) {}

  // 2) 마크다운 코드블록 제거
  let cleaned = text
    .replace(/```json\s*/gi, '')
    .replace(/```\s*/gi, '')
    .trim();
  try { return JSON.parse(cleaned); } catch (_) {}

  // 3) 첫 { 부터 마지막 } 까지 추출
  const match = cleaned.match(/\{[\s\S]*\}/);
  if (match) {
    try { return JSON.parse(match[0]); } catch (_) {}
  }

  throw new Error('AI 응답을 파싱할 수 없습니다.');
}

async function callGroqDirect(systemPrompt, userPrompt, { temperature = 0.8, maxTokens = 2048 } = {}) {
  const completion = await groq.chat.completions.create({
    model: MODEL,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user',   content: userPrompt },
    ],
    temperature,
    max_tokens: maxTokens,
  });

  const content = completion.choices[0]?.message?.content || '';
  return parseAIResponse(content);
}

module.exports = { callGroqDirect };
