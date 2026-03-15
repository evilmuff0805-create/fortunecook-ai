const express = require('express');
const router = express.Router();
const { callGroq } = require('../services/groqService');
const { getSystemPrompt, getUserPrompt } = require('../prompts/dream');

function generateLuckyNumber(dreamText) {
  const today = new Date();
  const dateSeed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  const rangeStart = (dateSeed % 10) * 10; // 0, 10, 20, ..., 90
  const rangeSize = 15;

  let textSeed = 0;
  for (let i = 0; i < dreamText.length; i++) {
    textSeed += dreamText.charCodeAt(i);
  }

  const luckyNumber = (rangeStart + (textSeed % rangeSize)) % 100;
  return Math.max(1, luckyNumber);
}

router.post('/', async (req, res) => {
  try {
    const { dream } = req.body;

    if (!dream || dream.trim().length < 10) {
      return res.status(400).json({ error: '꿈 내용을 10자 이상 입력해주세요.' });
    }

    if (dream.length > 1000) {
      return res.status(400).json({ error: '꿈 내용은 1000자 이하로 입력해주세요.' });
    }

    const dreamText = dream.trim();
    const result = await callGroq(
      getSystemPrompt(),
      getUserPrompt(dreamText)
    );

    // AI 생성 luckyNumber를 서버 계산값으로 덮어쓰기
    result.luckyNumber = generateLuckyNumber(dreamText);

    res.json(result);
  } catch (err) {
    console.error('[dream]', err.message);
    res.status(500).json({ error: '꿈 해몽 중 오류가 발생했습니다. 다시 시도해주세요.' });
  }
});

module.exports = router;
