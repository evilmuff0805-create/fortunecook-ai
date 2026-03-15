/* ========================================
   FortuneCook AI - app.js
   ======================================== */

// ===== 파티클 배경 =====
(function initParticles() {
  const container = document.getElementById('particles');
  const count = 40;
  const symbols = ['✦', '✧', '⋆', '·', '∗', '✩', '★'];

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'particle';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    const size = Math.random() * 14 + 8;
    const left = Math.random() * 100;
    const duration = Math.random() * 20 + 15;
    const delay = Math.random() * 20;
    const hue = Math.random() > 0.5
      ? `rgba(255, 45, 120, ${Math.random() * 0.6 + 0.2})`
      : `rgba(168, 85, 247, ${Math.random() * 0.6 + 0.2})`;

    el.style.cssText = `
      left: ${left}%;
      font-size: ${size}px;
      color: ${hue};
      animation-duration: ${duration}s;
      animation-delay: -${delay}s;
    `;
    container.appendChild(el);
  }
})();

// ===== 탭 네비게이션 =====
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${tab}`).classList.add('active');
  });
});

// ===== 로고 클릭 → 첫 번째 탭(타로)으로 이동 =====
document.getElementById('logo').addEventListener('click', () => {
  const firstBtn = document.querySelector('.nav-btn[data-tab="tarot"]');
  if (firstBtn) firstBtn.click();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== MBTI 드롭다운 초기화 =====
const MBTI_TYPES = [
  'INTJ','INTP','ENTJ','ENTP',
  'INFJ','INFP','ENFJ','ENFP',
  'ISTJ','ISFJ','ESTJ','ESFJ',
  'ISTP','ISFP','ESTP','ESFP',
];

['mbti-mine', 'mbti-partner'].forEach((id, idx) => {
  const sel = document.getElementById(id);
  MBTI_TYPES.forEach(t => {
    const opt = document.createElement('option');
    opt.value = t;
    opt.textContent = t;
    sel.appendChild(opt);
  });
});

// ===== 타로 생년월일: 월 선택 시 일 목록 동적 생성 =====
function updateTarotDays() {
  const year  = parseInt(document.getElementById('tarot-birth-year').value) || 2000;
  const month = parseInt(document.getElementById('tarot-birth-month').value) || 1;
  const daySelect = document.getElementById('tarot-birth-day');
  const prevDay = daySelect.value;

  const maxDay = new Date(year, month, 0).getDate(); // 해당 월의 마지막 일
  daySelect.innerHTML = '<option value="">일</option>';
  for (let d = 1; d <= maxDay; d++) {
    const opt = document.createElement('option');
    opt.value = d;
    opt.textContent = `${d}일`;
    if (String(d) === prevDay) opt.selected = true;
    daySelect.appendChild(opt);
  }
}

document.getElementById('tarot-birth-month').addEventListener('change', updateTarotDays);
document.getElementById('tarot-birth-year').addEventListener('change', updateTarotDays);
updateTarotDays(); // 초기 31일 채우기

// ===== 연도 4자리 제한 =====
document.getElementById('tarot-birth-year').addEventListener('input', function () {
  if (this.value.length > 4) this.value = this.value.slice(0, 4);
});
document.getElementById('saju-year').addEventListener('input', function () {
  if (this.value.length > 4) this.value = this.value.slice(0, 4);
});

// ===== 범용 날짜 일 선택 헬퍼 =====
function updateDaySelect(yearId, monthId, dayId) {
  const year  = parseInt(document.getElementById(yearId).value) || 2000;
  const month = parseInt(document.getElementById(monthId).value) || 1;
  const daySelect = document.getElementById(dayId);
  const prev = daySelect.value;
  const max = new Date(year, month, 0).getDate();
  daySelect.innerHTML = '<option value="">일</option>';
  for (let d = 1; d <= max; d++) {
    const opt = document.createElement('option');
    opt.value = d;
    opt.textContent = `${d}일`;
    if (String(d) === prev) opt.selected = true;
    daySelect.appendChild(opt);
  }
}

[
  ['compat-p1-year', 'compat-p1-month', 'compat-p1-day'],
  ['compat-p2-year', 'compat-p2-month', 'compat-p2-day'],
  ['pastlife-year',  'pastlife-month',  'pastlife-day'],
  ['tojung-year',    'tojung-month',    'tojung-day'],
].forEach(([yId, mId, dId]) => {
  document.getElementById(mId).addEventListener('change', () => updateDaySelect(yId, mId, dId));
  document.getElementById(yId).addEventListener('change', () => updateDaySelect(yId, mId, dId));
  updateDaySelect(yId, mId, dId);
});

// ===== Phase 2 연도 4자리 제한 =====
['compat-p1-year', 'compat-p2-year', 'pastlife-year', 'tojung-year'].forEach(id => {
  document.getElementById(id).addEventListener('input', function () {
    if (this.value.length > 4) this.value = this.value.slice(0, 4);
  });
});

// ===== 꿈해몽 글자수 카운터 =====
document.getElementById('dream-text').addEventListener('input', function () {
  document.getElementById('dream-count').textContent = this.value.length;
});

// ===== 로딩 =====
const loadingMessages = {
  tarot:         ['✨ 운명을 읽고 있습니다...', '🃏 카드를 해석하는 중...', '🔮 별자리와 교신 중...'],
  saju:          ['☯️ 천간지지를 분석하는 중...', '🌙 오행의 흐름을 읽고 있습니다...', '✨ 사주팔자를 펼치는 중...'],
  mbti:          ['🧬 성격 유형을 분석하는 중...', '💫 궁합 에너지를 계산하는 중...', '✨ 운명을 읽고 있습니다...'],
  dream:         ['🌙 꿈의 상징을 해석하는 중...', '💭 무의식의 메시지를 읽고 있습니다...', '✨ 운명을 읽고 있습니다...'],
  compatibility: ['💕 인연의 실을 읽고 있습니다...', '☯️ 두 사주를 비교하는 중...', '🔮 오행 상생상극 분석 중...'],
  pastlife:      ['🌀 시간의 강을 거슬러 올라가는 중...', '✨ 전생의 기억을 찾는 중...', '📜 운명의 실을 따라가는 중...'],
  tojung:        ['📜 2026년의 운명을 펼치는 중...', '🔮 월별 운세를 계산하는 중...', '☯️ 토정비결을 해석하는 중...'],
  innerself:     ['🎭 당신의 두 얼굴을 분석하는 중...', '💭 내면을 탐색하는 중...', '✨ 겉과 속을 비교하는 중...'],
};

function showLoading(type = 'tarot') {
  const overlay = document.getElementById('loading-overlay');
  const textEl = document.getElementById('loading-text');
  overlay.classList.add('active');
  const msgs = loadingMessages[type];
  let idx = 0;
  textEl.textContent = msgs[idx];
  const interval = setInterval(() => {
    idx = (idx + 1) % msgs.length;
    textEl.textContent = msgs[idx];
  }, 1500);
  overlay._interval = interval;
}

function hideLoading() {
  const overlay = document.getElementById('loading-overlay');
  overlay.classList.remove('active');
  clearInterval(overlay._interval);
}

// ===== 타이핑 효과 =====
function typeText(element, text, speed = 18) {
  element.innerHTML = '';
  const cursor = document.createElement('span');
  cursor.className = 'typing-cursor';
  element.appendChild(cursor);
  let i = 0;
  const interval = setInterval(() => {
    if (i < text.length) {
      cursor.insertAdjacentText('beforebegin', text[i]);
      i++;
    } else {
      clearInterval(interval);
      cursor.remove();
    }
  }, speed);
}

// ===== 에러 표시 =====
function showError(msg) {
  hideLoading();
  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%);
    background: rgba(255,45,120,0.9); color: #fff; padding: 14px 28px;
    border-radius: 100px; font-size: 0.9rem; z-index: 1000;
    box-shadow: 0 0 24px rgba(255,45,120,0.4); font-weight: 500;
    animation: fadeInUp 0.3s ease;
  `;
  toast.textContent = '⚠️ ' + msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

// ===== API 호출 공통 =====
async function callAPI(endpoint, body) {
  const res = await fetch(`/api/${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || '오류가 발생했습니다.');
  return data;
}

/* ==========================================
   타로 카드
   ========================================== */

// 카드 ID → { symbol, gradient, engShort } 매핑
// 이미지 파일이 없을 때 CSS placeholder에 사용
const TAROT_PLACEHOLDERS = {
  '00': { symbol: '🎭', gradient: 'linear-gradient(160deg,#2a0a3e,#ff2d78aa)', engShort: 'THE FOOL' },
  '01': { symbol: '🪄', gradient: 'linear-gradient(160deg,#0a1a3e,#3a0a6e)', engShort: 'THE MAGICIAN' },
  '02': { symbol: '🌙', gradient: 'linear-gradient(160deg,#0a0a2e,#1a1a5e)', engShort: 'HIGH PRIESTESS' },
  '03': { symbol: '🌺', gradient: 'linear-gradient(160deg,#0a2a0a,#1a4a1a)', engShort: 'THE EMPRESS' },
  '04': { symbol: '⚔️',  gradient: 'linear-gradient(160deg,#2a0a0a,#5a1a0a)', engShort: 'THE EMPEROR' },
  '05': { symbol: '📿', gradient: 'linear-gradient(160deg,#1a0a3e,#3a1a5e)', engShort: 'THE HIEROPHANT' },
  '06': { symbol: '❤️',  gradient: 'linear-gradient(160deg,#3e0a1a,#7e2a4a)', engShort: 'THE LOVERS' },
  '07': { symbol: '🏆', gradient: 'linear-gradient(160deg,#0a1a3e,#0a3a6e)', engShort: 'THE CHARIOT' },
  '08': { symbol: '🦁', gradient: 'linear-gradient(160deg,#2a1a00,#5a3a00)', engShort: 'STRENGTH' },
  '09': { symbol: '🕯️',  gradient: 'linear-gradient(160deg,#1a1a2a,#2a2a4a)', engShort: 'THE HERMIT' },
  '10': { symbol: '🎡', gradient: 'linear-gradient(160deg,#2a1a00,#4a0a3e)', engShort: 'WHEEL OF FORTUNE' },
  '11': { symbol: '⚖️',  gradient: 'linear-gradient(160deg,#0a1a2a,#1a3a5a)', engShort: 'JUSTICE' },
  '12': { symbol: '🌀', gradient: 'linear-gradient(160deg,#0a2a2a,#0a4a4a)', engShort: 'THE HANGED MAN' },
  '13': { symbol: '🌹', gradient: 'linear-gradient(160deg,#1a0a0a,#3a0a0a)', engShort: 'DEATH' },
  '14': { symbol: '💧', gradient: 'linear-gradient(160deg,#0a1a2a,#0a2a4a)', engShort: 'TEMPERANCE' },
  '15': { symbol: '😈', gradient: 'linear-gradient(160deg,#1a0000,#3a0000)', engShort: 'THE DEVIL' },
  '16': { symbol: '⚡', gradient: 'linear-gradient(160deg,#2a1a00,#5a0a0a)', engShort: 'THE TOWER' },
  '17': { symbol: '⭐', gradient: 'linear-gradient(160deg,#001a2a,#002a4a)', engShort: 'THE STAR' },
  '18': { symbol: '🐺', gradient: 'linear-gradient(160deg,#0a0a1a,#0a0a3e)', engShort: 'THE MOON' },
  '19': { symbol: '☀️',  gradient: 'linear-gradient(160deg,#2a1a00,#5a3a00)', engShort: 'THE SUN' },
  '20': { symbol: '🎺', gradient: 'linear-gradient(160deg,#1a0a2a,#3a1a5a)', engShort: 'JUDGEMENT' },
  '21': { symbol: '🌍', gradient: 'linear-gradient(160deg,#001a0a,#002a1a)', engShort: 'THE WORLD' },
};

function makeTarotCardEl(cardData, index) {
  const { name, position, filename, reversed, meaning, advice } = cardData;

  // filename에서 카드 ID 추출 (예: "07-chariot.png" → "07")
  const cardId = filename ? (filename.match(/^(\d+)-/) || [])[1] : null;
  const ph = TAROT_PLACEHOLDERS[cardId] || {
    symbol: '🔮',
    gradient: 'linear-gradient(160deg,#1a0a2e,#2a1a4a)',
    engShort: 'TAROT',
  };

  const wrap = document.createElement('div');
  wrap.className = 'tarot-card-wrap';

  wrap.innerHTML = `
    <div class="tarot-card-inner">
      <!-- 뒷면 -->
      <div class="tarot-card-back">
        <img
          src="/assets/tarot/back.png"
          alt="카드 뒷면"
          class="tarot-card-back-img"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
        />
        <div class="tarot-card-back-placeholder" style="display:none;">
          <div class="back-ornament">✦</div>
          <div class="back-rune">🔮</div>
          <div class="back-text">FORTUNE COOK</div>
          <div class="back-ornament">✦</div>
        </div>
      </div>

      <!-- 앞면 -->
      <div class="tarot-card-front">
        <div class="tarot-card-img-wrap">
          ${reversed ? `<div class="tarot-reversed-badge">역방향</div>` : ''}
          <img
            src="/assets/tarot/${filename || 'back.png'}"
            alt="${name}"
            class="tarot-card-img"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
          />
          <!-- CSS Placeholder: 이미지 없을 때 표시 -->
          <div class="tarot-card-placeholder" style="display:none; background:${ph.gradient};">
            <div class="ph-corner ph-tl"></div>
            <div class="ph-corner ph-tr"></div>
            <div class="ph-num">${cardId || '--'}</div>
            <div class="ph-symbol">${ph.symbol}</div>
            <div class="ph-name-kr">${name}</div>
            <div class="ph-name-en">${ph.engShort}</div>
            <div class="ph-corner ph-bl"></div>
            <div class="ph-corner ph-br"></div>
          </div>
        </div>
        <div class="tarot-card-label">
          <div class="tarot-card-name">${name}</div>
          <div class="tarot-card-position">${position}</div>
        </div>
      </div>
    </div>

    <div class="card-interpretation">
      <div class="card-meaning">${meaning || ''}</div>
      <div class="card-advice">${advice ? '💡 ' + advice : ''}</div>
    </div>
  `;

  // 역방향 카드: 앞면 내부 이미지 영역만 180도 회전 (front face의 rotateY는 건드리지 않음)
  if (reversed) {
    wrap.querySelector('.tarot-card-img-wrap').style.transform = 'rotate(180deg)';
  }

  // 클릭 시 .flipped 토글만으로 제어 (CSS에서 rotateY(180deg) 처리)
  wrap.addEventListener('click', () => {
    wrap.classList.toggle('flipped');
  });

  return wrap;
}

async function readTarot() {
  const year  = document.getElementById('tarot-birth-year').value.trim();
  const month = document.getElementById('tarot-birth-month').value;
  const day   = document.getElementById('tarot-birth-day').value;
  const question = document.getElementById('tarot-question').value.trim();
  const spread = document.getElementById('tarot-spread').value;

  if (!year || !month || !day) return showError('생년월일을 모두 입력해주세요.');
  if (year < 1900 || year > 2026) return showError('올바른 연도를 입력해주세요.');
  const birthdate = `${year}년 ${month}월 ${day}일`;
  if (!question) return showError('질문을 입력해주세요.');

  showLoading('tarot');

  const data = await callAPI('tarot', { birthdate, question, spread }).catch(e => {
    showError(e.message);
    return null;
  });
  hideLoading();
  if (!data) return;

  // 카드 렌더링
  const cardsEl = document.getElementById('tarot-cards');
  cardsEl.innerHTML = '';
  (data.cards || []).forEach((card, i) => {
    cardsEl.appendChild(makeTarotCardEl(card, i));
  });

  // 전체 운세
  const overallEl = document.getElementById('tarot-overall');
  overallEl.innerHTML = `
    <div class="overall-title">✨ 전체 운세 해석</div>
    <div class="overall-text" id="tarot-overall-text"></div>
    <div class="lucky-row">
      <div class="lucky-item">
        <span class="lucky-label">행운 색상</span>
        <span class="lucky-value">🎨 ${data.luckyColor || '-'}</span>
      </div>
      <div class="lucky-item">
        <span class="lucky-label">행운 숫자</span>
        <span class="lucky-value">✦ ${data.luckyNumber || '-'}</span>
      </div>
    </div>
  `;

  const resultEl = document.getElementById('tarot-result');
  resultEl.style.display = 'block';
  resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // 카드 순서대로 자동 뒤집기
  const cards = cardsEl.querySelectorAll('.tarot-card-wrap');
  cards.forEach((card, i) => {
    setTimeout(() => {
      card.click();
    }, 600 + i * 500);
  });

  // 타이핑 효과
  setTimeout(() => {
    typeText(document.getElementById('tarot-overall-text'), data.overall || '');
  }, 600 + cards.length * 500 + 300);
}

/* ==========================================
   사주팔자
   ========================================== */
const ELEMENT_COLORS = {
  wood:  { color: '#4ade80', name: '목(木)', icon: '🌿' },
  fire:  { color: '#f87171', name: '화(火)', icon: '🔥' },
  earth: { color: '#fbbf24', name: '토(土)', icon: '🌍' },
  metal: { color: '#94a3b8', name: '금(金)', icon: '⚔️' },
  water: { color: '#60a5fa', name: '수(水)', icon: '💧' },
};

async function readSaju() {
  const year  = document.getElementById('saju-year').value;
  const month = document.getElementById('saju-month').value;
  const day   = document.getElementById('saju-day').value;
  const hour  = document.getElementById('saju-hour').value;
  const gender = document.querySelector('input[name="saju-gender"]:checked')?.value || 'M';

  if (!year || !month || !day) return showError('생년월일을 입력해주세요.');
  if (year < 1900 || year > 2026) return showError('올바른 출생 연도를 입력해주세요.');

  showLoading('saju');

  const data = await callAPI('saju', {
    year: Number(year), month: Number(month), day: Number(day),
    hour: Number(hour), gender,
  }).catch(e => { showError(e.message); return null; });
  hideLoading();
  if (!data) return;

  const { elements, fortune, advice, luckyItems } = data;

  // 오행 차트
  const elKeys = ['wood', 'fire', 'earth', 'metal', 'water'];
  const elBarsHtml = elKeys.map(key => {
    const info = ELEMENT_COLORS[key];
    const pct = elements?.[key] || 20;
    return `
      <div class="element-row">
        <div class="element-name" style="color:${info.color}">${info.icon} ${info.name}</div>
        <div class="element-bar-bg">
          <div class="element-bar-fill" style="width:${pct}%; background:${info.color}; box-shadow: 0 0 8px ${info.color}55;"></div>
        </div>
        <div class="element-pct">${pct}%</div>
      </div>`;
  }).join('');

  document.getElementById('saju-elements-chart').innerHTML = `
    <div class="elements-card">
      <div class="elements-title">⚡ 오행 분포</div>
      <div class="elements-bars">${elBarsHtml}</div>
      <div class="elements-desc">${elements?.description || ''}</div>
    </div>
  `;

  // 운세 카드
  const fortuneItems = [
    { icon: '🌟', title: '전반 운세', text: fortune?.general },
    { icon: '❤️', title: '애정운',   text: fortune?.love },
    { icon: '💼', title: '직업/사업운', text: fortune?.career },
    { icon: '💰', title: '재물운',   text: fortune?.wealth },
  ];
  document.getElementById('saju-fortune-cards').innerHTML = `
    <div class="fortune-grid">
      ${fortuneItems.map(f => `
        <div class="fortune-item">
          <div class="fortune-item-icon">${f.icon}</div>
          <div class="fortune-item-title">${f.title}</div>
          <div class="fortune-item-text" data-type="fortune">${f.text || '-'}</div>
        </div>`).join('')}
    </div>
    <div class="overall-card" style="margin-bottom:16px;">
      <div class="overall-title">🔮 인생 조언</div>
      <div class="overall-text">${advice || ''}</div>
    </div>
  `;

  // 행운 아이템
  document.getElementById('saju-lucky-items').innerHTML = `
    <div class="lucky-items-card">
      <div class="lucky-items-title">✨ 나에게 필요한 행운 아이템</div>
      ${[
        ['🎨 행운 색상', luckyItems?.color],
        ['🧭 행운 방향', luckyItems?.direction],
        ['🔢 행운 숫자', luckyItems?.number],
        ['⚡ 보완 오행', luckyItems?.element],
      ].map(([label, val]) => val ? `
        <div class="lucky-chip">
          <div class="lucky-chip-label">${label}</div>
          <div class="lucky-chip-val">${val}</div>
        </div>` : '').join('')}
    </div>
  `;

  const resultEl = document.getElementById('saju-result');
  resultEl.style.display = 'block';
  resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ==========================================
   MBTI
   ========================================== */
async function readMBTI() {
  const mbti = document.getElementById('mbti-mine').value;
  const partnerMbti = document.getElementById('mbti-partner').value || null;

  if (!mbti) return showError('MBTI 유형을 선택해주세요.');

  showLoading('mbti');

  const data = await callAPI('mbti', { mbti, partnerMbti }).catch(e => {
    showError(e.message); return null;
  });
  hideLoading();
  if (!data) return;

  const { analysis, compatibility } = data;

  // 분석 카드
  document.getElementById('mbti-analysis-card').innerHTML = `
    <div class="mbti-analysis-card">
      <div class="mbti-type-badge">${mbti}</div>
      <div class="mbti-personality">${analysis?.personality || ''}</div>

      <div class="mbti-section-title">💪 강점</div>
      <div class="tags-row">
        ${(analysis?.strengths || []).map(s => `<span class="tag tag-strength">${s}</span>`).join('')}
      </div>

      <div class="mbti-section-title">⚡ 약점</div>
      <div class="tags-row">
        ${(analysis?.weaknesses || []).map(w => `<span class="tag tag-weakness">${w}</span>`).join('')}
      </div>

      <div class="mbti-section-title">🏆 추천 직업</div>
      <div class="tags-row">
        ${(analysis?.idealCareer || []).map(c => `<span class="tag tag-career">${c}</span>`).join('')}
      </div>

      <div class="mbti-section-title">❤️ 연애 스타일</div>
      <div class="love-style-text">${analysis?.loveStyle || ''}</div>
    </div>
  `;

  // 궁합 카드
  if (compatibility && compatibility.target) {
    const score = compatibility.score || 0;
    const circumference = 2 * Math.PI * 32; // r=32
    const offset = circumference - (score / 100) * circumference;

    document.getElementById('mbti-compatibility-card').innerHTML = `
      <div class="compatibility-card">
        <div class="compatibility-header">
          <div>
            <div class="overall-title">💑 궁합 분석</div>
            <div class="compat-types">
              <span style="color:var(--primary)">${mbti}</span>
              <span class="compat-vs">vs</span>
              <span style="color:var(--secondary)">${compatibility.target}</span>
            </div>
          </div>
          <div class="compat-score-ring">
            <svg viewBox="0 0 80 80">
              <defs>
                <linearGradient id="score-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#FF2D78"/>
                  <stop offset="100%" stop-color="#A855F7"/>
                </linearGradient>
              </defs>
              <circle class="ring-bg" cx="40" cy="40" r="32"/>
              <circle class="ring-fill"
                cx="40" cy="40" r="32"
                stroke-dasharray="${circumference}"
                stroke-dashoffset="${offset}"
              />
            </svg>
            <div class="compat-score-text">
              <div class="compat-score-num">${score}</div>
              <div class="compat-score-label">점</div>
            </div>
          </div>
        </div>

        <div class="gauge-bar-wrap">
          <div class="gauge-label">
            <span class="gauge-label-text">궁합 점수</span>
            <span class="gauge-label-val">${score}점</span>
          </div>
          <div class="gauge-track">
            <div class="gauge-fill" style="width:${score}%"></div>
          </div>
        </div>

        <div class="overall-text">${compatibility.analysis || ''}</div>

        ${compatibility.tips?.length ? `
          <div class="compat-tips">
            <div class="compat-tips-title">소통 팁</div>
            ${compatibility.tips.map(tip => `<div class="compat-tip-item">${tip}</div>`).join('')}
          </div>` : ''}
      </div>
    `;
  } else {
    document.getElementById('mbti-compatibility-card').innerHTML = '';
  }

  const resultEl = document.getElementById('mbti-result');
  resultEl.style.display = 'block';
  resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ==========================================
   꿈해몽
   ========================================== */
async function readDream() {
  const dream = document.getElementById('dream-text').value.trim();

  if (dream.length < 10) return showError('꿈 내용을 10자 이상 입력해주세요.');

  showLoading('dream');

  const data = await callAPI('dream', { dream }).catch(e => {
    showError(e.message); return null;
  });
  hideLoading();
  if (!data) return;

  const { symbols, interpretation, psychology, advice, luckyNumber } = data;

  // 상징 태그
  document.getElementById('dream-symbols').innerHTML = `
    <div class="overall-title" style="margin-bottom:14px;">🔍 꿈의 상징</div>
    <div class="dream-symbols">
      ${(symbols || []).map(s => `
        <div class="symbol-tag">
          <div class="symbol-keyword">✦ ${s.keyword}</div>
          <div class="symbol-meaning">${s.meaning}</div>
        </div>`).join('')}
    </div>
  `;

  // 해석 + 심리 + 조언
  document.getElementById('dream-interpretation').innerHTML = `
    <div class="dream-section-card">
      <div class="dream-section-title" style="color:var(--secondary)">🌙 꿈의 해석</div>
      <div class="dream-section-text" id="dream-interp-text"></div>
    </div>
    <div class="dream-section-card">
      <div class="dream-section-title" style="color:var(--primary)">🧠 심리 분석</div>
      <div class="dream-section-text">${psychology || ''}</div>
    </div>
  `;

  document.getElementById('dream-advice').innerHTML = `
    <div class="dream-section-card">
      <div class="dream-section-title" style="color:var(--accent)">💡 현실 조언</div>
      <div class="dream-section-text">${advice || ''}</div>
      ${luckyNumber ? `<div class="dream-lucky-num">행운 숫자 ✦ ${luckyNumber}</div>` : ''}
    </div>
  `;

  const resultEl = document.getElementById('dream-result');
  resultEl.style.display = 'block';
  resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // 타이핑 효과
  const interpEl = document.getElementById('dream-interp-text');
  if (interpEl) typeText(interpEl, interpretation || '');
}

/* ==========================================
   겉과속 퀴즈
   ========================================== */
const INNERSELF_POOL = [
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

function selectInnerselfQuestions() {
  const catPool = { A: [], B: [], C: [], D: [] };
  INNERSELF_POOL.forEach(q => catPool[q.cat].push(q));
  ['A', 'B', 'C', 'D'].forEach(c => catPool[c].sort(() => Math.random() - 0.5));

  // 각 카테고리에서 2개씩 (8개), 랜덤 2개 카테고리에서 1개씩 추가 (총 10개)
  const selected = [];
  ['A', 'B', 'C', 'D'].forEach(c => selected.push(catPool[c][0], catPool[c][1]));
  const extraCats = ['A', 'B', 'C', 'D'].sort(() => Math.random() - 0.5).slice(0, 2);
  extraCats.forEach(c => selected.push(catPool[c][2]));

  return selected.sort(() => Math.random() - 0.5);
}

let innerselfAnswers = [];
let currentQuestion  = 0;
let selectedQuestions = [];

function initInnerselfQuiz() {
  innerselfAnswers  = [];
  currentQuestion   = 0;
  selectedQuestions = selectInnerselfQuestions();
  const container = document.getElementById('innerself-quiz');
  container.innerHTML = '';
  selectedQuestions.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'quiz-card' + (i === 0 ? ' active' : '');
    card.dataset.question = String(i + 1);
    card.innerHTML = `
      <div class="quiz-question">Q${i + 1}. ${item.q}</div>
      <div class="quiz-choices">
        ${item.choices.map((c, ci) => `
          <button class="choice-btn" data-value="${ci + 1}">
            <span class="choice-num">${['①', '②', '③'][ci]}</span> ${c}
          </button>`).join('')}
      </div>`;
    container.appendChild(card);
  });
  document.getElementById('innerself-progress-bar').style.width = '0%';
  document.getElementById('innerself-counter').textContent = '1 / 10';
}

// 이벤트 위임
document.getElementById('innerself-quiz').addEventListener('click', e => {
  const btn = e.target.closest('.choice-btn');
  if (!btn) return;
  selectAnswer(Number(btn.dataset.value));
});

function selectAnswer(value) {
  innerselfAnswers.push(value);
  const answered = innerselfAnswers.length;
  document.getElementById('innerself-progress-bar').style.width = `${(answered / 10) * 100}%`;
  if (answered < 10) {
    const cards = document.querySelectorAll('.quiz-card');
    cards[currentQuestion].classList.remove('active');
    currentQuestion++;
    cards[currentQuestion].classList.add('active');
    document.getElementById('innerself-counter').textContent = `${answered + 1} / 10`;
  } else {
    submitInnerself();
  }
}

initInnerselfQuiz();

/* ==========================================
   궁합
   ========================================== */
async function readCompatibility() {
  const p1year   = document.getElementById('compat-p1-year').value;
  const p1month  = document.getElementById('compat-p1-month').value;
  const p1day    = document.getElementById('compat-p1-day').value;
  const p1hour   = document.getElementById('compat-p1-hour').value;
  const p1gender = document.getElementById('compat-p1-gender').value;
  const p2year   = document.getElementById('compat-p2-year').value;
  const p2month  = document.getElementById('compat-p2-month').value;
  const p2day    = document.getElementById('compat-p2-day').value;
  const p2hour   = document.getElementById('compat-p2-hour').value;
  const p2gender = document.getElementById('compat-p2-gender').value;

  if (!p1year || !p1month || !p1day) return showError('나의 생년월일을 입력해주세요.');
  if (!p2year || !p2month || !p2day) return showError('상대방의 생년월일을 입력해주세요.');

  showLoading('compatibility');
  const data = await callAPI('compatibility', {
    person1: { year: Number(p1year), month: Number(p1month), day: Number(p1day), hour: Number(p1hour), gender: p1gender },
    person2: { year: Number(p2year), month: Number(p2month), day: Number(p2day), hour: Number(p2hour), gender: p2gender },
  }).catch(e => { showError(e.message); return null; });
  hideLoading();
  if (!data) return;
  renderCompatibility(data);
}

function renderCompatibility(data) {
  const { score = 0, grade = '', summary = '', details = {}, advice = '', luckyItems = {} } = data;

  document.getElementById('compat-grade-badge').textContent = grade;
  document.getElementById('compat-summary').textContent = summary;

  const circumference = 314; // 2π×50 ≈ 314.16
  const ringFill = document.getElementById('compat-ring-fill');
  ringFill.style.strokeDashoffset = circumference;

  let current = 0;
  const scoreEl = document.getElementById('compat-score-num');
  const timer = setInterval(() => {
    current = Math.min(current + Math.ceil(score / 50), score);
    scoreEl.textContent = current;
    ringFill.style.strokeDashoffset = circumference - (current / 100) * circumference;
    if (current >= score) clearInterval(timer);
  }, 20);

  const detailsMap = [
    { key: 'personality',    icon: '🌊', title: '성격 궁합' },
    { key: 'love',           icon: '❤️',  title: '연애 궁합' },
    { key: 'communication',  icon: '💬', title: '소통 방식' },
    { key: 'conflict',       icon: '⚡', title: '갈등 요소' },
    { key: 'future',         icon: '🔮', title: '미래 전망' },
  ];
  document.getElementById('compat-details').innerHTML = detailsMap.map(d => `
    <div class="fortune-item">
      <div class="fortune-item-icon">${d.icon}</div>
      <div class="fortune-item-title">${d.title}</div>
      <div class="fortune-item-text">${details[d.key] || '-'}</div>
    </div>`).join('');

  document.getElementById('compat-advice-card').innerHTML = `
    <div class="overall-title">💌 관계 조언</div>
    <div class="overall-text">${advice}</div>
    <div class="lucky-row">
      ${luckyItems.color    ? `<div class="lucky-item"><span class="lucky-label">행운 색상</span><span class="lucky-value">🎨 ${luckyItems.color}</span></div>` : ''}
      ${luckyItems.activity ? `<div class="lucky-item"><span class="lucky-label">추천 활동</span><span class="lucky-value">✨ ${luckyItems.activity}</span></div>` : ''}
      ${luckyItems.date     ? `<div class="lucky-item"><span class="lucky-label">데이트 장소</span><span class="lucky-value">💕 ${luckyItems.date}</span></div>` : ''}
    </div>`;

  const resultEl = document.getElementById('compat-result');
  resultEl.style.display = 'block';
  resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ==========================================
   전생
   ========================================== */
async function readPastlife() {
  const year   = document.getElementById('pastlife-year').value;
  const month  = document.getElementById('pastlife-month').value;
  const day    = document.getElementById('pastlife-day').value;
  const gender = document.querySelector('input[name="pastlife-gender"]:checked')?.value || 'M';

  if (!year || !month || !day) return showError('생년월일을 입력해주세요.');
  if (year < 1900 || year > 2026) return showError('올바른 연도를 입력해주세요.');

  showLoading('pastlife');
  const data = await callAPI('pastlife', {
    year: Number(year), month: Number(month), day: Number(day), gender,
  }).catch(e => { showError(e.message); return null; });
  hideLoading();
  if (!data) return;
  renderPastlife(data);
}

function renderPastlife(data) {
  const { era = '', region = '', role = '', story = '',
          personality_link = '', talent = '', lesson = '', soulmate_hint = '',
          image = null } = data;

  const imageSection = image && image.data
    ? `<div class="pastlife-image-card">
         <img src="data:${image.mimeType};base64,${image.data}" alt="전생 이미지" class="pastlife-image">
         <div class="pastlife-image-caption">${era} - ${role}</div>
       </div>`
    : '';

  document.getElementById('pastlife-header').innerHTML = `
    <div class="pastlife-header-layout">
      <div class="pastlife-header-text">
        <div class="pastlife-era">${era}</div>
        <div class="pastlife-region">${region}</div>
        <div class="pastlife-role">${role}</div>
      </div>
      ${imageSection}
    </div>`;

  typeText(document.getElementById('pastlife-story-text'), story);

  document.getElementById('pastlife-grid').innerHTML = [
    { icon: '🔗', title: '현재와의 연결', text: personality_link },
    { icon: '🌟', title: '타고난 재능',   text: talent },
    { icon: '📚', title: '배운 교훈',     text: lesson },
    { icon: '💞', title: '인연의 힌트',   text: soulmate_hint },
  ].map(c => `
    <div class="fortune-item">
      <div class="fortune-item-icon">${c.icon}</div>
      <div class="fortune-item-title">${c.title}</div>
      <div class="fortune-item-text">${c.text || '-'}</div>
    </div>`).join('');

  const resultEl = document.getElementById('pastlife-result');
  resultEl.style.display = 'block';
  resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ==========================================
   토정비결
   ========================================== */
async function readTojung() {
  const year   = document.getElementById('tojung-year').value;
  const month  = document.getElementById('tojung-month').value;
  const day    = document.getElementById('tojung-day').value;
  const gender = document.querySelector('input[name="tojung-gender"]:checked')?.value || 'M';

  if (!year || !month || !day) return showError('생년월일을 입력해주세요.');
  if (year < 1900 || year > 2026) return showError('올바른 연도를 입력해주세요.');

  showLoading('tojung');
  const data = await callAPI('tojung', {
    year: Number(year), month: Number(month), day: Number(day), gender,
  }).catch(e => { showError(e.message); return null; });
  hideLoading();
  if (!data) return;
  renderTojung(data);
}

function renderTojung(data) {
  const { yearOverview = '', yearGrade = '', monthly = [],
          bestMonth, worstMonth, yearAdvice = '', luckyItems = {} } = data;

  document.getElementById('tojung-year-card').innerHTML = `
    <div class="overall-title">📜 2026년 전체 운세 <span style="color:var(--accent);font-size:0.9rem;">(${yearGrade})</span></div>
    <div class="overall-text">${yearOverview}</div>`;

  const monthlyEl = document.getElementById('tojung-monthly');
  monthlyEl.innerHTML = '';
  (monthly || []).forEach(m => {
    const card = document.createElement('div');
    card.className = 'tojung-month-card';
    if (m.month === bestMonth)  card.classList.add('best');
    if (m.month === worstMonth) card.classList.add('worst');
    const stars = '⭐'.repeat(Math.min(Math.max(m.rating || 3, 1), 5));
    card.innerHTML = `
      <div class="tojung-month-num">${m.month}월</div>
      <div class="tojung-month-title">${m.title || ''}</div>
      <div class="tojung-stars">${stars}</div>
      <div class="tojung-fortune">${m.fortune || ''}</div>
      <div class="tojung-advice">${m.advice || ''}</div>`;
    monthlyEl.appendChild(card);
  });

  document.getElementById('tojung-advice-card').innerHTML = `
    <div class="overall-title">🔮 연간 조언</div>
    <div class="overall-text">${yearAdvice}</div>
    <div class="lucky-row">
      ${luckyItems.color     ? `<div class="lucky-item"><span class="lucky-label">행운 색상</span><span class="lucky-value">🎨 ${luckyItems.color}</span></div>` : ''}
      ${luckyItems.number != null ? `<div class="lucky-item"><span class="lucky-label">행운 숫자</span><span class="lucky-value">✦ ${luckyItems.number}</span></div>` : ''}
      ${luckyItems.direction ? `<div class="lucky-item"><span class="lucky-label">행운 방향</span><span class="lucky-value">🧭 ${luckyItems.direction}</span></div>` : ''}
    </div>`;

  const resultEl = document.getElementById('tojung-result');
  resultEl.style.display = 'block';
  resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ==========================================
   겉과속 제출
   ========================================== */
async function submitInnerself() {
  showLoading('innerself');
  const answers = innerselfAnswers.map((ans, i) => ({
    questionId: selectedQuestions[i].id,
    answer: ans,
  }));
  console.log('[innerself] 전송 데이터:', JSON.stringify(answers));
  const data = await callAPI('innerself', { answers })
    .catch(e => { showError(e.message); return null; });
  hideLoading();
  if (!data) return;
  console.log('[innerself] 서버 응답:', JSON.stringify(data));
  renderInnerself(data);
}

function renderInnerself(data) {
  const { outer = {}, inner = {}, gap = '', balance = '', compatibility = '', warning = '' } = data;

  document.getElementById('innerself-compare').innerHTML = `
    <div class="outer-card">
      <div class="self-type-emoji">${outer.emoji || '☀️'}</div>
      <div class="self-type-name">${outer.type || ''}</div>
      <div style="font-size:0.75rem;color:var(--primary);font-weight:700;margin-bottom:10px;">겉으로 보이는 나</div>
      <div class="fortune-item-text">${outer.description || ''}</div>
      <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:6px;">
        ${(outer.traits || []).map(t => `<span class="tag tag-strength">${t}</span>`).join('')}
      </div>
    </div>
    <div class="inner-card">
      <div class="self-type-emoji">${inner.emoji || '🌊'}</div>
      <div class="self-type-name">${inner.type || ''}</div>
      <div style="font-size:0.75rem;color:var(--secondary);font-weight:700;margin-bottom:10px;">속에 숨겨진 나</div>
      <div class="fortune-item-text">${inner.description || ''}</div>
      <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:6px;">
        ${(inner.traits || []).map(t => `<span class="tag tag-weakness">${t}</span>`).join('')}
      </div>
    </div>`;

  document.getElementById('innerself-analysis-cards').innerHTML = [
    { icon: '🔍', title: '겉과 속의 차이',   text: gap,           color: 'var(--secondary)' },
    { icon: '⚖️',  title: '균형을 위한 조언', text: balance,       color: 'var(--primary)' },
    { icon: '💑', title: '잘 맞는 사람',      text: compatibility, color: 'var(--accent)' },
    { icon: '⚠️',  title: '주의할 점',        text: warning,       color: '#FF7AAB' },
  ].map(c => `
    <div class="dream-section-card" style="margin-bottom:14px;">
      <div class="dream-section-title" style="color:${c.color}">${c.icon} ${c.title}</div>
      <div class="dream-section-text">${c.text || ''}</div>
    </div>`).join('') + `
  <div style="text-align:center;margin-top:28px;">
    <button class="btn-primary" id="innerself-retry-btn" style="margin:0 auto;">
      <span class="btn-icon">🔄</span> 다시 테스트하기
    </button>
  </div>`;

  // 퀴즈 카드 숨기고 결과 표시
  document.getElementById('innerself-quiz-card').style.display = 'none';
  const resultEl = document.getElementById('innerself-result');
  resultEl.style.display = 'block';
  resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // 다시 테스트하기 버튼 이벤트 (동적 생성 후 등록)
  const retryBtn = document.getElementById('innerself-retry-btn');
  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      resultEl.style.display = 'none';
      document.getElementById('innerself-quiz-card').style.display = 'block';
      initInnerselfQuiz();
    });
  }
}

// ===== 버튼 이벤트 바인딩 (onclick 인라인 핸들러 대신) =====
document.getElementById('tarot-btn').addEventListener('click', readTarot);
document.getElementById('saju-btn').addEventListener('click', readSaju);
document.getElementById('mbti-btn').addEventListener('click', readMBTI);
document.getElementById('dream-btn').addEventListener('click', readDream);
document.getElementById('compat-btn').addEventListener('click', readCompatibility);
document.getElementById('pastlife-btn').addEventListener('click', readPastlife);
document.getElementById('tojung-btn').addEventListener('click', readTojung);
// innerself는 마지막 답변 시 자동 제출 (별도 버튼 없음)
