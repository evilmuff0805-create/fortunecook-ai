const express = require('express');
const router = express.Router();
const { callGroq } = require('../services/groqService');
const { getRandomCards, getSystemPrompt, getUserPrompt } = require('../prompts/tarot');

router.post('/', async (req, res) => {
  try {
    const { birthdate, question, spread = 'three' } = req.body;

    if (!birthdate || !question) {
      return res.status(400).json({ error: '생년월일과 질문을 입력해주세요.' });
    }

    const cardCount = spread === 'three' ? 3 : 1;
    const cards = getRandomCards(cardCount);

    const result = await callGroq(
      getSystemPrompt(),
      getUserPrompt(birthdate, question, spread, cards)
    );

    // 카드 이미지 파일명 포함하여 응답
    result.cards = result.cards.map((card, i) => ({
      ...card,
      filename: cards[i]?.filename || null,
      reversed: cards[i]?.reversed || false,
    }));

    res.json(result);
  } catch (err) {
    console.error('[tarot]', err.message);
    res.status(500).json({ error: '타로 해석 중 오류가 발생했습니다. 다시 시도해주세요.' });
  }
});

module.exports = router;
