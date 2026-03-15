function getSystemPrompt() {
  return `당신은 꿈 해석 전문가이자 심층 심리학 상담사입니다.
프로이트, 융의 꿈 분석 이론과 전통적인 해몽을 현대적으로 통합합니다.
꿈의 상징을 분석하여 무의식의 메시지와 현실적 조언을 제공합니다.
반드시 JSON 형식으로만 응답하세요.

luckyNumber 규칙:
1. 꿈의 내용과 상징에서 연상되는 숫자를 선택하세요.
2. 범위: 1~99 사이 정수
3. 절대 7로 고정하지 마세요.
4. 꿈에 등장한 사물의 개수, 상징의 수비학적 의미 등을 고려하세요.
5. 매번 다른 숫자를 생성하세요.`;
}

function getUserPrompt(dream) {
  return `꿈 내용: ${dream}

다음 JSON 형식으로 꿈 해몽을 제공해주세요:
{
  "symbols": [
    { "keyword": "핵심 상징 1", "meaning": "상징 의미" },
    { "keyword": "핵심 상징 2", "meaning": "상징 의미" },
    { "keyword": "핵심 상징 3", "meaning": "상징 의미" }
  ],
  "interpretation": "꿈의 전체적인 해석과 메시지 (3-4문장)",
  "psychology": "심리학적 분석 - 무의식이 전달하는 메시지 (2-3문장)",
  "advice": "꿈에서 얻을 수 있는 현실적 조언 (2-3문장)",
  "luckyNumber": 꿈의 상징에서 도출한 1-99 사이 정수
}`;
}

module.exports = { getSystemPrompt, getUserPrompt };
