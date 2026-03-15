const Groq = require('groq-sdk');

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const MODEL = 'meta-llama/llama-4-scout-17b-16e-instruct';

async function callGroq(systemPrompt, userPrompt, temperature = 0.8) {
  const completion = await groq.chat.completions.create({
    model: MODEL,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    temperature,
    max_tokens: 2048,
  });

  const content = completion.choices[0]?.message?.content || '';
  return parseJSON(content);
}

function parseJSON(text) {
  // ```json ... ``` 블록 추출
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fenced) {
    try {
      return JSON.parse(fenced[1].trim());
    } catch (_) {}
  }
  // 중괄호로 시작하는 JSON 직접 추출
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try {
      return JSON.parse(jsonMatch[0]);
    } catch (_) {}
  }
  throw new Error('AI 응답을 파싱할 수 없습니다.');
}

module.exports = { callGroq };
