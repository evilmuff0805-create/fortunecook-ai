function getSystemPrompt() {
  return `당신은 사주팔자와 명리학의 대가입니다.
천간지지, 오행, 음양의 원리를 바탕으로 운명을 분석합니다.
전통적인 동양 철학을 현대적 감각으로 풀어내어 실용적인 조언을 제공합니다.
사주 4기둥과 오행 비율은 이미 정확하게 계산된 값으로 제공됩니다.
반드시 제공된 오행 비율을 그대로 사용하고, 해석과 운세만 작성하세요.
반드시 JSON 형식으로만 응답하세요.`;
}

function getUserPrompt(sajuData, gender) {
  const pct = sajuData.elements.percent;

  // 가장 많은 오행과 가장 적은 오행 자동 판단
  const sorted = Object.entries(pct).sort((a, b) => b[1] - a[1]);
  const dominant = sorted[0][0];
  const lacking  = sorted[sorted.length - 1][0];

  return `사주팔자 분석을 해주세요.

【사주 4기둥】
- 년주: ${sajuData.yearPillar}
- 월주: ${sajuData.monthPillar}
- 일주: ${sajuData.dayPillar}
- 시주: ${sajuData.hourPillar}

【일간 (본인의 핵심 기운)】
- 일간: ${sajuData.dayGan} (${sajuData.mainElement})
- 성별: ${gender === 'M' ? '남성' : '여성'}

【오행 분포 — 이미 계산된 정확한 값, 절대 수정 금지】
- 목(木): ${pct.목}%
- 화(火): ${pct.화}%
- 토(土): ${pct.토}%
- 금(金): ${pct.금}%
- 수(水): ${pct.수}%
- 가장 강한 오행: ${dominant}(${pct[dominant]}%)
- 가장 약한 오행: ${lacking}(${pct[lacking]}%)

위 사주 데이터를 기반으로 해석해주세요.
elements의 수치는 위 값을 그대로 사용하고, 아래 JSON 형식으로 응답하세요:

{
  "elements": {
    "wood": ${pct.목},
    "fire": ${pct.화},
    "earth": ${pct.토},
    "metal": ${pct.금},
    "water": ${pct.수},
    "dominant": "${dominant}",
    "lacking": "${lacking}",
    "description": "4기둥과 오행 분포를 종합한 사주 기운 설명 (2문장)"
  },
  "fortune": {
    "general": "전반적인 운세 (3-4문장, 일간 ${sajuData.dayGan} 기준으로 구체적으로)",
    "love": "애정운 (2-3문장)",
    "career": "직업/사업운 (2-3문장)",
    "wealth": "재물운 (2-3문장)"
  },
  "advice": "인생 전반에 대한 핵심 조언 (2-3문장, ${sajuData.mainElement} 기운을 가진 사람으로서)",
  "luckyItems": {
    "color": "행운 색상 (부족한 오행 ${lacking} 보완)",
    "direction": "행운 방향",
    "number": 8,
    "element": "보완할 오행 아이템"
  }
}`;
}

module.exports = { getSystemPrompt, getUserPrompt };
