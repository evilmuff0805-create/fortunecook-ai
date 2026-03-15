const express = require('express');
const router = express.Router();
const { callGroqDirect } = require('../services/groqDirect');
const { getSystemPrompt, getUserPrompt } = require('../prompts/innerself');

// 40개 질문 풀 (카테고리별 10개)
const QUESTION_POOL = [
  // A - 사회적 상호작용
  { id: 1,  cat: 'A', q: '엘리베이터에서 모르는 사람과 둘이 됐을 때?', choices: ['가볍게 인사하거나 말을 건다', '폰을 본다', '어색하지만 그냥 서 있는다'] },
  { id: 2,  cat: 'A', q: '단체 카톡방에서 아무도 답을 안 할 때?', choices: ['내가 먼저 답한다', '누가 답하겠지 하고 기다린다', '읽씹한다'] },
  { id: 3,  cat: 'A', q: '처음 보는 사람이 많은 파티에 갔을 때?', choices: ['이리저리 돌아다니며 말 건다', '아는 사람 옆에 붙어있는다', '구석에서 음료만 마신다'] },
  { id: 4,  cat: 'A', q: '친구가 갑자기 울기 시작하면?', choices: ['바로 안아주거나 토닥인다', '무슨 일인지 물어본다', '어떻게 해야 할지 몰라 당황한다'] },
  { id: 5,  cat: 'A', q: '모임에서 의견 충돌이 생기면?', choices: ['내 의견을 확실히 말한다', '중재를 시도한다', '일단 상황을 지켜본다'] },
  { id: 6,  cat: 'A', q: '오랜만에 연락 온 지인이 만나자고 하면?', choices: ['반가워서 바로 약속 잡는다', '이유가 궁금하지만 일단 만난다', '핑계를 대고 피한다'] },
  { id: 7,  cat: 'A', q: '회사/학교에서 발표를 해야 할 때?', choices: ['긴장되지만 즐기는 편', '준비를 철저히 해서 버틴다', '가능하면 피하고 싶다'] },
  { id: 8,  cat: 'A', q: '누군가 내 뒤에서 험담하는 걸 들었을 때?', choices: ['바로 가서 이야기한다', '속상하지만 모른 척한다', '한동안 그 사람을 멀리한다'] },
  { id: 9,  cat: 'A', q: '새로운 동호회에 가입했을 때?', choices: ['적극적으로 자기소개를 한다', '분위기를 파악한 후 천천히 섞인다', '온라인으로만 활동한다'] },
  { id: 10, cat: 'A', q: '친구 그룹에서 내 역할은?', choices: ['약속을 잡고 이끄는 사람', '분위기에 맞춰 함께하는 사람', '불려다니는 사람'] },
  // B - 감정/내면
  { id: 11, cat: 'B', q: '새벽에 갑자기 잠이 안 올 때?', choices: ['누군가에게 연락한다', '유튜브나 넷플릭스를 본다', '이런저런 생각에 빠진다'] },
  { id: 12, cat: 'B', q: '기분이 안 좋을 때 티가 나는 편?', choices: ['표정에 바로 드러난다', '가까운 사람만 눈치챈다', '아무도 모른다'] },
  { id: 13, cat: 'B', q: '감동적인 영화를 볼 때?', choices: ['눈물을 참지 않는다', '눈물이 나지만 참으려 한다', '감동은 받지만 울지는 않는다'] },
  { id: 14, cat: 'B', q: '큰 실패를 경험했을 때?', choices: ['빨리 털고 다음으로 넘어간다', '한동안 괴롭지만 서서히 회복한다', '오랫동안 마음에 남는다'] },
  { id: 15, cat: 'B', q: '혼자만의 비밀이?', choices: ['거의 없다 누군가에겐 다 말한다', '몇 가지 있다', '꽤 많은 편이다'] },
  { id: 16, cat: 'B', q: '나를 가장 힘들게 하는 것은?', choices: ['외로움과 고립감', '인정받지 못하는 느낌', '통제할 수 없는 상황'] },
  { id: 17, cat: 'B', q: '행복의 기준은?', choices: ['사랑하는 사람들과 함께하는 것', '목표를 달성하는 성취감', '아무것도 안 해도 되는 평화'] },
  { id: 18, cat: 'B', q: '과거의 실수를?', choices: ['잊으려 노력한다', '교훈으로 삼는다', '자꾸 떠올라 괴롭다'] },
  { id: 19, cat: 'B', q: '누군가에게 상처를 받으면?', choices: ['바로 표현한다', '혼자 삭인다', '관계를 정리한다'] },
  { id: 20, cat: 'B', q: '내면의 나는 사실?', choices: ['겉보기보다 훨씬 따뜻하다', '겉보기보다 훨씬 야망이 크다', '겉보기보다 훨씬 외롭다'] },
  // C - 의사결정/사고방식
  { id: 21, cat: 'C', q: '메뉴를 고를 때?', choices: ['5초 안에 정한다', '고민하다 추천 메뉴를 시킨다', '한참을 고민한다'] },
  { id: 22, cat: 'C', q: '인생 중요한 결정 앞에서?', choices: ['직감을 믿는다', '데이터와 조건을 분석한다', '주변 사람들 의견을 종합한다'] },
  { id: 23, cat: 'C', q: '계획이 틀어졌을 때?', choices: ['즉흥으로 대처하는 게 오히려 재밌다', '짜증나지만 플랜B로 전환한다', '많이 불안해진다'] },
  { id: 24, cat: 'C', q: '돈을 쓸 때?', choices: ['기분에 따라 과감하게', '예산 범위 안에서', '최대한 아끼는 편'] },
  { id: 25, cat: 'C', q: '새로운 것을 배울 때?', choices: ['일단 부딪혀본다', '체계적으로 기초부터 배운다', '잘하는 사람을 먼저 관찰한다'] },
  { id: 26, cat: 'C', q: '약속 시간에?', choices: ['가끔 늦는다', '딱 맞게 도착한다', '항상 일찍 도착한다'] },
  { id: 27, cat: 'C', q: '성공의 비결이 뭐라고 생각해?', choices: ['운과 타이밍', '꾸준한 노력', '인맥과 관계'] },
  { id: 28, cat: 'C', q: '실패할 확률이 50%인 도전?', choices: ['해본다', '좀 더 준비한 후 도전', '안 한다'] },
  { id: 29, cat: 'C', q: '토론에서 내 의견이 소수일 때?', choices: ['끝까지 주장한다', '상대 논리가 맞으면 수긍한다', '분위기에 맞춰 양보한다'] },
  { id: 30, cat: 'C', q: '하루 일과를?', choices: ['그때그때 흘러가는 대로', '대략적인 계획은 있다', '시간 단위로 계획한다'] },
  // D - 가치관/라이프스타일
  { id: 31, cat: 'D', q: '주말에 가장 하고 싶은 것은?', choices: ['사람들과 어울리기', '밀린 할 일 처리하기', '아무것도 안 하고 쉬기'] },
  { id: 32, cat: 'D', q: 'SNS 프로필은?', choices: ['내 사진이 많다', '풍경/음식/취미 위주', '프로필 사진이 없거나 캐릭터'] },
  { id: 33, cat: 'D', q: '이사를 간다면?', choices: ['번화가 한복판', '적당히 편리한 주거지역', '조용한 외곽'] },
  { id: 34, cat: 'D', q: '10년 후 나는?', choices: ['유명하거나 영향력 있는 사람', '안정적이고 전문적인 커리어', '자유롭고 여유로운 삶'] },
  { id: 35, cat: 'D', q: '여행 스타일은?', choices: ['즉흥 자유여행', '핵심 일정만 잡고 유연하게', '분 단위 완벽 계획'] },
  { id: 36, cat: 'D', q: '선물을 고를 때?', choices: ['센스있고 특별한 것', '실용적인 것', '상대가 직접 고르게 한다'] },
  { id: 37, cat: 'D', q: '나에게 성공이란?', choices: ['하고 싶은 일을 하며 사는 것', '경제적 자유', '사랑하는 사람들과의 행복'] },
  { id: 38, cat: 'D', q: '비오는 날 기분은?', choices: ['우울해진다', '아무 느낌 없다', '오히려 좋다'] },
  { id: 39, cat: 'D', q: '내가 가장 중요하게 생각하는 것?', choices: ['관계와 사람', '성장과 성취', '자유와 독립'] },
  { id: 40, cat: 'D', q: '만약 하루만 투명인간이 된다면?', choices: ['좋아하는 사람 몰래 따라가기', '못 가본 곳 들어가보기', '아무도 신경 안 쓰고 혼자 돌아다니기'] },
];

function analyzeAnswers(answers) {
  const categories = { A: [], B: [], C: [], D: [] };
  answers.forEach(a => {
    const q = QUESTION_POOL.find(q => q.id === Number(a.questionId));
    if (q) categories[q.cat].push(Number(a.answer));
  });

  function getTendency(arr) {
    if (arr.length === 0) return '데이터 없음';
    const avg = arr.reduce((s, v) => s + v, 0) / arr.length;
    if (avg <= 1.5) return '적극적/개방적';
    if (avg <= 2.2) return '균형적/선택적';
    return '신중한/내향적';
  }

  return {
    social:    getTendency(categories.A),
    emotional: getTendency(categories.B),
    decision:  getTendency(categories.C),
    values:    getTendency(categories.D),
    rawScores: {
      A: categories.A,
      B: categories.B,
      C: categories.C,
      D: categories.D,
    },
  };
}

router.post('/', async (req, res) => {
  try {
    console.log('[innerself] 받은 답변:', JSON.stringify(req.body));
    const { answers } = req.body;

    if (!Array.isArray(answers) || answers.length !== 10) {
      return res.status(400).json({ error: '10개 질문에 모두 답변해주세요.' });
    }

    for (const a of answers) {
      const id = Number(a.questionId);
      const ans = Number(a.answer);
      if (!QUESTION_POOL.find(q => q.id === id)) {
        return res.status(400).json({ error: '올바르지 않은 질문 ID입니다.' });
      }
      if (![1, 2, 3].includes(ans)) {
        return res.status(400).json({ error: '올바른 답변 형식이 아닙니다.' });
      }
    }

    const analysis = analyzeAnswers(answers);
    console.log('[innerself] 분석 결과:', JSON.stringify(analysis));

    const result = await callGroqDirect(
      getSystemPrompt(),
      getUserPrompt(analysis)
    );

    res.json(result);
  } catch (err) {
    console.error('[innerself]', err.message);
    res.status(500).json({ error: '성격 분석 중 오류가 발생했습니다. 다시 시도해주세요.' });
  }
});

module.exports = router;
