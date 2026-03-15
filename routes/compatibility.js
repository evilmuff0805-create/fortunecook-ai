const express = require('express');
const router = express.Router();
const { callGroqDirect } = require('../services/groqDirect');
const { calculateSaju } = require('../services/sajuCalculator');
const { getSystemPrompt, getUserPrompt } = require('../prompts/compatibility');

router.post('/', async (req, res) => {
  try {
    const { person1, person2 } = req.body;

    if (!person1?.year || !person1?.month || !person1?.day) {
      return res.status(400).json({ error: '첫 번째 사람의 생년월일을 입력해주세요.' });
    }
    if (!person2?.year || !person2?.month || !person2?.day) {
      return res.status(400).json({ error: '두 번째 사람의 생년월일을 입력해주세요.' });
    }

    const saju1 = calculateSaju(
      Number(person1.year), Number(person1.month),
      Number(person1.day),  Number(person1.hour ?? -1)
    );
    const saju2 = calculateSaju(
      Number(person2.year), Number(person2.month),
      Number(person2.day),  Number(person2.hour ?? -1)
    );

    const result = await callGroqDirect(
      getSystemPrompt(),
      getUserPrompt(saju1, person1.gender || 'M', saju2, person2.gender || 'F')
    );

    res.json(result);
  } catch (err) {
    console.error('[compatibility]', err.message);
    res.status(500).json({ error: '궁합 분석 중 오류가 발생했습니다. 다시 시도해주세요.' });
  }
});

module.exports = router;
