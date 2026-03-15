require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');

const tarotRouter = require('./routes/tarot');
const sajuRouter = require('./routes/saju');
const mbtiRouter = require('./routes/mbti');
const dreamRouter = require('./routes/dream');
const compatibilityRouter = require('./routes/compatibility');
const pastlifeRouter      = require('./routes/pastlife');
const tojungRouter        = require('./routes/tojung');
const innerselfRouter     = require('./routes/innerself');

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet({
  contentSecurityPolicy: false,
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15분
  max: 50,
  message: { error: '너무 많은 요청이 발생했습니다. 잠시 후 다시 시도해주세요.' },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', limiter);

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/tarot', tarotRouter);
app.use('/api/saju', sajuRouter);
app.use('/api/mbti', mbtiRouter);
app.use('/api/dream', dreamRouter);
app.use('/api/compatibility', compatibilityRouter);
app.use('/api/pastlife',      pastlifeRouter);
app.use('/api/tojung',        tojungRouter);
app.use('/api/innerself',     innerselfRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: '서버 오류가 발생했습니다.' });
});

app.listen(PORT, () => {
  console.log(`🔮 FortuneCook AI 서버 실행 중: http://localhost:${PORT}`);
});
