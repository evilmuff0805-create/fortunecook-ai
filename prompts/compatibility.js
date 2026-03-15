function getSystemPrompt() {
  return `당신은 사주 명리학 기반의 궁합 전문가입니다.
두 사람의 사주를 비교 분석하여 음양오행의 상생상극 원리를 적용합니다.
천간과 지지의 합·충·형·해·파 관계를 고려하여 깊이 있는 궁합을 판단합니다.

응답 규칙:
1. 반드시 순수 JSON으로만 응답하세요. { 로 시작해서 } 로 끝나는 JSON만 출력하세요. 마크다운 코드블록, 설명 텍스트 절대 금지.
2. 모든 텍스트는 한국어로 작성하세요.
3. score는 두 사람의 오행 상생/상극 관계를 실제로 분석해서 50~95 사이로 산출하세요. 절대로 모든 사람에게 같은 점수를 주지 마세요.
4. 두 사람의 실제 일간(日干) 오행 상생/상극 관계를 반드시 언급하세요 (예: "목(木)과 화(火)는 상생 관계").
5. 각 분석 항목(성격, 연애, 소통, 갈등, 미래)은 서로 다른 측면을 다루고 구체적이어야 합니다.
6. 절대로 두 사람의 정보를 바꾸지 마세요. 나(person1)와 상대방(person2)의 데이터를 정확히 구분하세요.
7. 실용적이고 따뜻한 연애/관계 조언을 포함하세요.`;
}

function getUserPrompt(saju1, gender1, saju2, gender2) {
  const pct1 = saju1.elements.percent;
  const pct2 = saju2.elements.percent;
  const g1 = gender1 === 'M' ? '남성' : '여성';
  const g2 = gender2 === 'M' ? '남성' : '여성';

  return `아래 두 사람의 사주 궁합을 분석해주세요.
주의: 반드시 나(person1)와 상대방(person2)의 데이터를 바꾸지 말고 그대로 사용하세요.

【나 (${g1})】
- 나의 사주: 년주 ${saju1.yearPillar} / 월주 ${saju1.monthPillar}
- 일주: ${saju1.dayPillar} / 시주: ${saju1.hourPillar}
- 일간(日干): ${saju1.dayGan} → 오행: ${saju1.mainElement}
- 오행 분포: 목${pct1.목}% 화${pct1.화}% 토${pct1.토}% 금${pct1.금}% 수${pct1.수}%

【상대방 (${g2})】
- 상대방의 사주: 년주 ${saju2.yearPillar} / 월주 ${saju2.monthPillar}
- 일주: ${saju2.dayPillar} / 시주: ${saju2.hourPillar}
- 일간(日干): ${saju2.dayGan} → 오행: ${saju2.mainElement}
- 오행 분포: 목${pct2.목}% 화${pct2.화}% 토${pct2.토}% 금${pct2.금}% 수${pct2.수}%

두 사람의 일간 오행(${saju1.mainElement} vs ${saju2.mainElement}) 상생/상극 관계와 전체 오행 분포 차이를 실제로 분석하여 아래 JSON 형식으로 궁합 결과를 출력하세요.

{
  "score": 75,
  "grade": "천생가연",
  "summary": "두 분의 궁합 핵심 요약 — 오행 관계 언급 포함 (2-3문장)",
  "details": {
    "personality": "두 사람의 성격 궁합 분석, 오행 기반 설명 (2-3문장)",
    "love": "연애 스타일 궁합, 서로에게 끌리는 이유 (2-3문장)",
    "communication": "소통 방식과 대화 패턴의 차이와 조화 (2-3문장)",
    "conflict": "잠재적 갈등 요소와 현실적 해결법 (2-3문장)",
    "future": "장기적 관계 전망과 함께 성장하는 방법 (2-3문장)"
  },
  "advice": "두 분에게 드리는 핵심 관계 조언 (2-3문장)",
  "luckyItems": {
    "color": "커플 행운 색상",
    "activity": "함께하면 좋은 활동",
    "date": "추천 데이트 장소/방식"
  }
}

grade 기준: "천생연분"(90점↑), "천생가연"(75-89점), "보통"(55-74점), "주의"(40-54점), "악연"(40점 미만)
score는 반드시 50~95 사이 정수로 설정하세요.`;
}

module.exports = { getSystemPrompt, getUserPrompt };
