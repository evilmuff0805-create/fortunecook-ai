const express = require('express');
const router = express.Router();
const { callGroq } = require('../services/groqService');
const { getSystemPrompt, getUserPrompt } = require('../prompts/mbti');

const VALID_MBTI = [
  'INTJ','INTP','ENTJ','ENTP',
  'INFJ','INFP','ENFJ','ENFP',
  'ISTJ','ISFJ','ESTJ','ESFJ',
  'ISTP','ISFP','ESTP','ESFP',
];

const MBTI_COMPATIBILITY = {
  // 최고 궁합 (90-99)
  'INFP-ENFJ': 99, 'ENFJ-INFP': 99,
  'INFJ-ENFP': 97, 'ENFP-INFJ': 97,
  'INTJ-ENTP': 95, 'ENTP-INTJ': 95,
  'INTP-ENTJ': 95, 'ENTJ-INTP': 95,
  'ISFP-ESFJ': 93, 'ESFJ-ISFP': 93,
  'ISFJ-ESFP': 92, 'ESFP-ISFJ': 92,
  'ISTP-ESTJ': 91, 'ESTJ-ISTP': 91,
  'ISTJ-ESTP': 90, 'ESTP-ISTJ': 90,
  // 좋은 궁합 (75-89)
  'INFP-INFJ': 88, 'INFJ-INFP': 88,
  'ENFP-ENFJ': 87, 'ENFJ-ENFP': 87,
  'INTP-INTJ': 86, 'INTJ-INTP': 86,
  'ENTP-ENTJ': 85, 'ENTJ-ENTP': 85,
  'INFP-INTP': 83, 'INTP-INFP': 83,
  'ENFP-ENTP': 82, 'ENTP-ENFP': 82,
  'INFJ-INTJ': 81, 'INTJ-INFJ': 81,
  'ENFJ-ENTJ': 80, 'ENTJ-ENFJ': 80,
  'ISFP-ISFJ': 79, 'ISFJ-ISFP': 79,
  'ESFP-ESFJ': 78, 'ESFJ-ESFP': 78,
  'ISTP-ISTJ': 77, 'ISTJ-ISTP': 77,
  'ESTP-ESTJ': 76, 'ESTJ-ESTP': 76,
  'INFP-ENFP': 75, 'ENFP-INFP': 75,
  'INFJ-ENFJ': 75, 'ENFJ-INFJ': 75,
  // 보통 궁합 (55-74)
  'INFP-INTJ': 72, 'INTJ-INFP': 72,
  'ENFP-ENTJ': 71, 'ENTJ-ENFP': 71,
  'INFJ-ENTP': 70, 'ENTP-INFJ': 70,
  'INTP-ENFJ': 69, 'ENFJ-INTP': 69,
  'ISFP-ESFP': 68, 'ESFP-ISFP': 68,
  'ISFJ-ESFJ': 67, 'ESFJ-ISFJ': 67,
  'ISTP-ESTP': 66, 'ESTP-ISTP': 66,
  'ISTJ-ESTJ': 65, 'ESTJ-ISTJ': 65,
  'INFP-ISFP': 63, 'ISFP-INFP': 63,
  'INTP-ISTP': 62, 'ISTP-INTP': 62,
  'ENFP-ESFP': 61, 'ESFP-ENFP': 61,
  'ENTP-ESTP': 60, 'ESTP-ENTP': 60,
  'INFJ-ISFJ': 58, 'ISFJ-INFJ': 58,
  'INTJ-ISTJ': 57, 'ISTJ-INTJ': 57,
  'ENFJ-ESFJ': 56, 'ESFJ-ENFJ': 56,
  'ENTJ-ESTJ': 55, 'ESTJ-ENTJ': 55,
  // 어려운 궁합 (40-54)
  'INFP-ESTP': 52, 'ESTP-INFP': 52,
  'INFJ-ESTJ': 50, 'ESTJ-INFJ': 50,
  'INTP-ESFP': 48, 'ESFP-INTP': 48,
  'INTJ-ESFJ': 46, 'ESFJ-INTJ': 46,
  'ENFP-ISTP': 45, 'ISTP-ENFP': 45,
  'ENFJ-ISTJ': 44, 'ISTJ-ENFJ': 44,
  'ENTP-ISFP': 43, 'ISFP-ENTP': 43,
  'ENTJ-ISFJ': 42, 'ISFJ-ENTJ': 42,
  // 도전적 궁합 (30-39)
  'INFP-ESTJ': 38, 'ESTJ-INFP': 38,
  'INFJ-ESTP': 36, 'ESTP-INFJ': 36,
  'INTP-ESFJ': 35, 'ESFJ-INTP': 35,
  'INTJ-ESFP': 34, 'ESFP-INTJ': 34,
  'ENFP-ISTJ': 33, 'ISTJ-ENFP': 33,
  'ENFJ-ISTP': 32, 'ISTP-ENFJ': 32,
  'ENTP-ISFJ': 31, 'ISFJ-ENTP': 31,
  'ENTJ-ISFP': 30, 'ISFP-ENTJ': 30,
};

function getCompatibilityScore(mbti1, mbti2) {
  if (mbti1 === mbti2) return 70;
  return MBTI_COMPATIBILITY[`${mbti1}-${mbti2}`] || 55;
}

router.post('/', async (req, res) => {
  try {
    const { mbti, partnerMbti } = req.body;

    if (!mbti || !VALID_MBTI.includes(mbti.toUpperCase())) {
      return res.status(400).json({ error: '유효한 MBTI 유형을 선택해주세요.' });
    }

    if (partnerMbti && !VALID_MBTI.includes(partnerMbti.toUpperCase())) {
      return res.status(400).json({ error: '유효한 상대방 MBTI 유형을 선택해주세요.' });
    }

    const m1 = mbti.toUpperCase();
    const m2 = partnerMbti ? partnerMbti.toUpperCase() : null;
    const score = m2 ? getCompatibilityScore(m1, m2) : null;

    const result = await callGroq(
      getSystemPrompt(),
      getUserPrompt(m1, m2, score)
    );

    // 점수가 계산된 경우 AI 응답 값을 덮어씌워 정확성 보장
    if (result.compatibility && score !== null) {
      result.compatibility.score = score;
    }

    res.json(result);
  } catch (err) {
    console.error('[mbti]', err.message);
    res.status(500).json({ error: 'MBTI 분석 중 오류가 발생했습니다. 다시 시도해주세요.' });
  }
});

module.exports = router;
