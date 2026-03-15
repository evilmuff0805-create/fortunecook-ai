const express = require('express');
const router = express.Router();
const { callGroq } = require('../services/groqService');
const { getSystemPrompt, getUserPrompt } = require('../prompts/saju');
const { calculateSaju } = require('../services/sajuCalculator');

router.post('/', async (req, res) => {
  try {
    const { year, month, day, hour = -1, gender = 'M' } = req.body;

    if (!year || !month || !day) {
      return res.status(400).json({ error: '생년월일을 입력해주세요.' });
    }

    // 1. 정확한 사주 4기둥 & 오행 계산
    const sajuData = calculateSaju(Number(year), Number(month), Number(day), Number(hour));

    // 2. 계산된 데이터를 Groq에 전달해 해석 요청
    const result = await callGroq(
      getSystemPrompt(),
      getUserPrompt(sajuData, gender)
    );

    // 3. elements를 계산된 정확한 값으로 덮어쓰기 (프론트 영어 키 구조 유지)
    const pct = sajuData.elements.percent;
    result.elements = {
      wood:        pct.목,
      fire:        pct.화,
      earth:       pct.토,
      metal:       pct.금,
      water:       pct.수,
      dominant:    result.elements?.dominant    || sajuData.mainElement,
      lacking:     result.elements?.lacking     || '',
      description: result.elements?.description || '',
    };

    // 4. 4기둥 원본 데이터도 함께 전달
    result.sajuData = sajuData;

    res.json(result);
  } catch (err) {
    console.error('[saju]', err.message);
    res.status(500).json({ error: '사주 분석 중 오류가 발생했습니다. 다시 시도해주세요.' });
  }
});

module.exports = router;
