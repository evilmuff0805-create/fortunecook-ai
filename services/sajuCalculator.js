/**
 * 사주팔자 4기둥 계산 모듈
 * 천간/지지/오행 정확 계산
 */

const 천간 = ['갑','을','병','정','무','기','경','신','임','계'];
const 지지 = ['자','축','인','묘','진','사','오','미','신','유','술','해'];

const 천간오행 = { 갑:'목', 을:'목', 병:'화', 정:'화', 무:'토', 기:'토', 경:'금', 신:'금', 임:'수', 계:'수' };
const 지지오행 = { 자:'수', 축:'토', 인:'목', 묘:'목', 진:'토', 사:'화', 오:'화', 미:'토', 신:'금', 유:'금', 술:'토', 해:'수' };

// 년주: (year - 4) % 10 = 천간, (year - 4) % 12 = 지지
function getYearPillar(year) {
  const ganIdx = ((year - 4) % 10 + 10) % 10;
  const jiIdx  = ((year - 4) % 12 + 12) % 12;
  return { gan: 천간[ganIdx], ji: 지지[jiIdx], ganIdx, jiIdx };
}

// 월주: 년간 기준 월간 시작점 결정
function getMonthPillar(year, month) {
  const yearGanIdx = ((year - 4) % 10 + 10) % 10;
  // 년간 인덱스별 월간 시작: 갑기=병(2), 을경=무(4), 병신=경(6), 정임=임(8), 무계=갑(0)
  const startGan = [2, 4, 6, 8, 0, 2, 4, 6, 8, 0][yearGanIdx];
  const monthGanIdx = (startGan + (month - 1)) % 10;
  // 월주 지지: 1월=인(2) 고정
  const monthJiIdx = (month + 1) % 12;
  return { gan: 천간[monthGanIdx], ji: 지지[monthJiIdx], ganIdx: monthGanIdx, jiIdx: monthJiIdx };
}

// 일주: 1900-01-01 기준 일수 차이로 60갑자 인덱스 계산
// 1900-01-01 = 경자일 (천간 경=6, 지지 자=0) → 60갑자 인덱스 36
function getDayPillar(year, month, day) {
  const base   = new Date(Date.UTC(1900, 0, 1));
  const target = new Date(Date.UTC(year, month - 1, day));
  const diffDays = Math.floor((target - base) / (1000 * 60 * 60 * 24));
  const idx    = ((diffDays % 60) + 60 + 36) % 60;
  const ganIdx = idx % 10;
  const jiIdx  = idx % 12;
  return { gan: 천간[ganIdx], ji: 지지[jiIdx], ganIdx, jiIdx };
}

// 시주: 일간 기준 시간 시작점 결정
function getHourPillar(dayGanIdx, hour) {
  if (hour < 0) return null;
  // 시지: 자시=0(23,0), 축시=1(1,2), 인시=2(3,4), ...
  const hourJiIdx = Math.floor(((hour + 1) % 24) / 2);
  // 일간별 시간 시작: 갑기=갑(0), 을경=병(2), 병신=무(4), 정임=경(6), 무계=임(8)
  const startGan  = [0, 2, 4, 6, 8, 0, 2, 4, 6, 8][dayGanIdx];
  const hourGanIdx = (startGan + hourJiIdx) % 10;
  return { gan: 천간[hourGanIdx], ji: 지지[hourJiIdx], ganIdx: hourGanIdx, jiIdx: hourJiIdx };
}

// 4기둥 8글자에서 오행 카운트 및 비율 계산
function calculateElements(pillars) {
  const count = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };

  pillars.forEach(p => {
    if (!p) return;
    count[천간오행[p.gan]]++;
    count[지지오행[p.ji]]++;
  });

  const total = Object.values(count).reduce((a, b) => a + b, 0);
  const percent = {};
  for (const [key, val] of Object.entries(count)) {
    percent[key] = total > 0 ? Math.round((val / total) * 100) : 0;
  }

  return { count, percent };
}

function calculateSaju(year, month, day, hour) {
  const yearP  = getYearPillar(year);
  const monthP = getMonthPillar(year, month);
  const dayP   = getDayPillar(year, month, day);
  const hourP  = getHourPillar(dayP.ganIdx, hour);

  const pillars  = [yearP, monthP, dayP, hourP];
  const elements = calculateElements(pillars);

  // 일간이 본인을 나타내는 핵심 오행
  const 일간      = dayP.gan;
  const mainElement = 천간오행[일간];

  return {
    yearPillar:  yearP.gan  + yearP.ji,
    monthPillar: monthP.gan + monthP.ji,
    dayPillar:   dayP.gan   + dayP.ji,
    hourPillar:  hourP ? hourP.gan + hourP.ji : '미입력',
    elements,
    dayGan:      일간,
    mainElement,
  };
}

module.exports = { calculateSaju };
