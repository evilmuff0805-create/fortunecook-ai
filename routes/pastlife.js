const express = require('express');
const router = express.Router();
const { callGroqDirect } = require('../services/groqDirect');
const { calculateSaju }  = require('../services/sajuCalculator');
const { getSystemPrompt, getUserPrompt } = require('../prompts/pastlife');
const { generateImage }  = require('../services/geminiImageService');

router.post('/', async (req, res) => {
  try {
    const { year, month, day, gender = 'M' } = req.body;

    if (!year || !month || !day) {
      return res.status(400).json({ error: '생년월일을 입력해주세요.' });
    }

    const sajuData = calculateSaju(Number(year), Number(month), Number(day), -1);

    const pastlifeData = await callGroqDirect(
      getSystemPrompt(),
      getUserPrompt(sajuData, gender),
      { temperature: 0.9 }
    );

    // 전생 데이터 기반 이미지 프롬프트 생성
    const imagePrompt = `Create a mystical fantasy illustration: A ${pastlifeData.role} in ${pastlifeData.era}, ${pastlifeData.region}. Scene description: ${pastlifeData.story.substring(0, 150)}. Style: atmospheric cinematic lighting, rich vibrant colors, detailed digital fantasy painting, portrait orientation, mystical purple and gold tones`;

    // 이미지 생성 (실패해도 전생 결과는 정상 반환)
    let imageResult = null;
    try {
      imageResult = await generateImage(imagePrompt);
      if (imageResult.success) {
        console.log('[pastlife] 이미지 생성 성공');
      } else {
        console.log('[pastlife] 이미지 생성 실패:', imageResult.error);
      }
    } catch (e) {
      console.error('[pastlife-image]', e.message);
    }

    res.json({
      ...pastlifeData,
      image: imageResult && imageResult.success ? {
        data: imageResult.imageData,
        mimeType: imageResult.mimeType,
      } : null,
    });
  } catch (err) {
    console.error('[pastlife]', err.message);
    res.status(500).json({ error: '전생 분석 중 오류가 발생했습니다. 다시 시도해주세요.' });
  }
});

module.exports = router;
