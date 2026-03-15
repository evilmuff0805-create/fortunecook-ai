function getSystemPrompt() {
  return `당신은 MBTI 성격 유형 전문가이자 관계 심리 상담사입니다.
각 MBTI 유형의 깊은 특성을 분석하고 대인관계 역학을 통찰력 있게 설명합니다.
과학적 심리학과 실용적 조언을 결합하여 자기 이해와 성장을 돕습니다.
반드시 JSON 형식으로만 응답하세요.

score 필드는 이미 계산된 값이 제공됩니다. 제공된 점수를 절대 변경하지 마세요. 그대로 사용하세요.`;
}

function getUserPrompt(mbti, partnerMbti, score) {
  const compatibilityRequest = partnerMbti ? `
  "compatibility": {
    "target": "${partnerMbti}",
    "score": ${score},
    "analysis": "두 유형의 궁합 분석 (3-4문장)",
    "tips": ["소통 팁 1", "소통 팁 2", "소통 팁 3"]
  }` : `
  "compatibility": null`;

  const scoreGuide = partnerMbti
    ? `\n이 두 MBTI의 궁합 점수는 ${score}점(100점 만점)입니다. 이 점수에 맞는 분석을 해주세요. score 필드에 반드시 ${score}을 그대로 사용하세요.`
    : '';

  return `분석할 MBTI: ${mbti}${partnerMbti ? `\n궁합 상대 MBTI: ${partnerMbti}` : ''}${scoreGuide}

다음 JSON 형식으로 MBTI 분석을 제공해주세요:
{
  "analysis": {
    "personality": "성격 특성 핵심 설명 (3-4문장)",
    "strengths": ["강점 1", "강점 2", "강점 3"],
    "weaknesses": ["약점 1", "약점 2", "약점 3"],
    "idealCareer": ["추천 직업 1", "추천 직업 2", "추천 직업 3"],
    "loveStyle": "연애 스타일 설명 (2-3문장)"
  },${compatibilityRequest}
}`;
}

module.exports = { getSystemPrompt, getUserPrompt };
