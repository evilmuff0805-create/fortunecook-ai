// slug는 public/assets/tarot/ 파일명과 정확히 일치해야 함
const TAROT_CARDS = [
  { id: '00', name: 'The Fool',          korean: '광대',        slug: 'fool' },
  { id: '01', name: 'The Magician',      korean: '마법사',      slug: 'magician' },
  { id: '02', name: 'The High Priestess',korean: '여사제',      slug: 'priestess' },
  { id: '03', name: 'The Empress',       korean: '여황제',      slug: 'empress' },
  { id: '04', name: 'The Emperor',       korean: '황제',        slug: 'emperor' },
  { id: '05', name: 'The Hierophant',    korean: '교황',        slug: 'hierophant' },
  { id: '06', name: 'The Lovers',        korean: '연인',        slug: 'lovers' },
  { id: '07', name: 'The Chariot',       korean: '전차',        slug: 'chariot' },
  { id: '08', name: 'Strength',          korean: '힘',          slug: 'strength' },
  { id: '09', name: 'The Hermit',        korean: '은둔자',      slug: 'hermit' },
  { id: '10', name: 'Wheel of Fortune',  korean: '운명의 바퀴', slug: 'wheel' },
  { id: '11', name: 'Justice',           korean: '정의',        slug: 'justice' },
  { id: '12', name: 'The Hanged Man',    korean: '매달린 남자', slug: 'hanged' },
  { id: '13', name: 'Death',             korean: '죽음',        slug: 'death' },
  { id: '14', name: 'Temperance',        korean: '절제',        slug: 'temperance' },
  { id: '15', name: 'The Devil',         korean: '악마',        slug: 'devil' },
  { id: '16', name: 'The Tower',         korean: '탑',          slug: 'tower' },
  { id: '17', name: 'The Star',          korean: '별',          slug: 'star' },
  { id: '18', name: 'The Moon',          korean: '달',          slug: 'moon' },
  { id: '19', name: 'The Sun',           korean: '태양',        slug: 'sun' },
  { id: '20', name: 'Judgement',         korean: '심판',        slug: 'judgement' },
  { id: '21', name: 'The World',         korean: '세계',        slug: 'world' },
];

function getRandomCards(count) {
  const shuffled = [...TAROT_CARDS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map(card => ({
    ...card,
    reversed: Math.random() > 0.7,
    filename: `${card.id}-${card.slug}.png`,  // 정확한 파일명 규칙
  }));
}

function getSystemPrompt() {
  return `당신은 수십 년 경력의 타로 마스터입니다.
타로 카드를 통해 상담자의 과거, 현재, 미래를 통찰력 있게 읽어냅니다.
신비롭고 깊이 있는 해석을 제공하되, 희망과 방향성을 함께 제시합니다.
반드시 JSON 형식으로만 응답하세요.`;
}

function getUserPrompt(birthdate, question, spread, cards) {
  const cardDesc = cards.map((c, i) => {
    const pos = spread === 'three'
      ? ['과거', '현재', '미래'][i]
      : ['현재 상황'];
    return `${pos}: ${c.korean}(${c.name})${c.reversed ? ' 역방향' : ' 정방향'}`;
  }).join('\n');

  return `생년월일: ${birthdate}
질문: ${question}
뽑힌 카드:
${cardDesc}

다음 JSON 형식으로 타로 해석을 제공해주세요:
{
  "cards": [
    {
      "name": "카드 이름(한국어)",
      "position": "위치(과거/현재/미래)",
      "meaning": "이 카드의 의미와 메시지 (2-3문장)",
      "advice": "이 위치에서의 조언 (1-2문장)"
    }
  ],
  "overall": "전체적인 운세 해석 (3-4문장, 신비롭고 깊이 있게)",
  "luckyColor": "오늘의 행운 색상",
  "luckyNumber": 7
}`;
}

module.exports = { getRandomCards, getSystemPrompt, getUserPrompt, TAROT_CARDS };
