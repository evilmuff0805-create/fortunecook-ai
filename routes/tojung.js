const express = require('express');
const router = express.Router();
const fs   = require('fs');
const path = require('path');
const { callGroqDirect } = require('../services/groqDirect');
const { calculateSaju }  = require('../services/sajuCalculator');
const { getSystemPrompt, getUserPrompt } = require('../prompts/tojung');

// ===== 파일 기반 캐시 =====
const CACHE_DIR  = path.join(__dirname, '..', 'cache');
const CACHE_FILE = path.join(CACHE_DIR, 'tojung-cache.json');

if (!fs.existsSync(CACHE_DIR)) {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
}

function loadCache() {
  try {
    if (fs.existsSync(CACHE_FILE)) {
      const data = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'));
      if (data.year !== new Date().getFullYear()) {
        return { year: new Date().getFullYear(), entries: {} };
      }
      return data;
    }
  } catch (e) {
    console.error('[tojung-cache] load error:', e.message);
  }
  return { year: new Date().getFullYear(), entries: {} };
}

function saveCache(cache) {
  try {
    fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2), 'utf8');
  } catch (e) {
    console.error('[tojung-cache] save error:', e.message);
  }
}

function getCacheKey(year, month, day, gender) {
  return `${year}-${month}-${day}-${gender}-${new Date().getFullYear()}`;
}

// ===== 라우트 =====
router.post('/', async (req, res) => {
  try {
    const { year, month, day, gender = 'M' } = req.body;

    if (!year || !month || !day) {
      return res.status(400).json({ error: '생년월일을 입력해주세요.' });
    }

    const cacheKey = getCacheKey(year, month, day, gender);
    const cache = loadCache();

    if (cache.entries[cacheKey]) {
      console.log('[tojung] 캐시 히트:', cacheKey);
      return res.json(cache.entries[cacheKey]);
    }

    const sajuData = calculateSaju(Number(year), Number(month), Number(day), -1);

    const result = await callGroqDirect(
      getSystemPrompt(),
      getUserPrompt(sajuData, gender),
      { temperature: 1.0, maxTokens: 4096 }
    );

    cache.entries[cacheKey] = result;
    saveCache(cache);

    res.json(result);
  } catch (err) {
    console.error('[tojung]', err.message);
    res.status(500).json({ error: '토정비결 분석 중 오류가 발생했습니다. 다시 시도해주세요.' });
  }
});

module.exports = router;
