import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 회사 기준 좌표: 경기 성남시 분당구 벌말로40번길 4-1
const COMPANY = {
  address: '경기 성남시 분당구 벌말로40번길 4-1',
  lat: 37.4115,
  lng: 127.1386,
  radiusMeters: 550,
  budgetLimit: 10000,
};

// 회사 주변 집중 검색 키워드
const SEARCH_QUERIES = [
  '벌말로40번길 식당',
  '벌말로39번길 식당',
  '벌말로49번길 식당',
  '벌말로 맛집',
  '벌말로 밥집',
  '벌말로 국수 김밥 분식',
  '벌말로 순대국 찌개 한식',
  '장미로148번길 식당',
  '장미로156번길 식당',
  '장미로122번길 식당',
  '야탑로161번길 식당',
  '야탑로139번길 식당',
  '야탑3동 식당',
  '야탑3동 돈가스 중식 국밥',
  '매화로 맛집',
  '매화로 백반 김밥 분식',
];

// 음식점이 아닌 업종/장소 및 주점·카페·디저트 제외 필터
const NON_LUNCH_PATTERN =
  /미용|학원|아파트|주차|공인|에어컨|기획|꽃|헬스|피트니스|스터디|PC|복권|건축|병원|약국|치과|내과|의원|교회|학교|유치원|공중전화|태권도|피아노|미술|영어|수학|노래방|편의점|카페|디저트|베이커리|아이스크림|커피|포장마차|요리주점|민속주점|호프|맥주|도배|공방|테니스|스포츠|임대업|건강기능|가공식품|배달대행|재가노인/;

// 이미 검토 완료되어 점심(1만원 이하) 목록에서 제외한 매장 ID (중복 알림 방지)
const REVIEWED_EXCLUDED_IDS = new Set([
  '2021489666', // 밥풀릭스 분당야탑점 (1만원 초과)
  '1624315838', // 땅스부대찌개 성남야탑점 (포장/밀키트 위주)
  '21701150',   // 예돈돈가스 야탑점 (14,000원대)
  '1349721977', // 어화둥둥 (11,000원~)
  '1220088793', // 사랑과선행 식당 (구내식당형)
  '1299147714', // 짚불태백 야탑점 (12,000원~)
  '1111083005', // 남가일몽 (요리주점/중식 12,900원~)
  '2028521855', // 제육대가쭈대가 야탑점 (15,000원)
  '1934918542', // 장어이야기 야탑점 (장어)
  '1021953473', // 야탑8돈 삼겹살 (고기집)
  '2017217645', // 아빠가 만든 곱창 (곱창)
  '2094304640', // 큰손닭강정 분당야탑점 (닭강정)
  '2027022430', // 두부만드는사람들 야탑점 (두부/반찬 판매)
  '1325893120', // 참숯야탑막창소갈비살 야탑점 (고기집)
  '2030478641', // 남녘들 (한식/메뉴 미등록)
  '13577169',   // 앗싸곱창 분당점 (곱창)
  '11783465',   // 도미노피자 야탑점 (배달피자)
  '1571045672', // 꽈배기마법사 야탑점 (간식)
]);

const REQUEST_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15',
  'Accept-Language': 'ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7',
};

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function extractApolloJson(html) {
  const marker = '__APOLLO_STATE__ = ';
  const idx = html.indexOf(marker);
  if (idx === -1) return null;

  const start = idx + marker.length;
  let depth = 0;
  let inString = false;
  let escape = false;
  let end = -1;

  for (let i = start; i < html.length; i++) {
    const ch = html[i];
    if (escape) {
      escape = false;
      continue;
    }
    if (ch === '\\') {
      escape = true;
      continue;
    }
    if (ch === '"') {
      inString = !inString;
      continue;
    }
    if (!inString) {
      if (ch === '{') depth++;
      else if (ch === '}') {
        depth--;
        if (depth === 0) {
          end = i + 1;
          break;
        }
      }
    }
  }

  if (end === -1) return null;
  try {
    return JSON.parse(html.slice(start, end));
  } catch {
    return null;
  }
}

function calcDistanceMeters(lat1, lng1, lat2, lng2) {
  const dLat = (lat1 - lat2) * 111000;
  const dLng = (lng1 - lng2) * 88800;
  return Math.round(Math.hypot(dLat, dLng));
}

function normalizeName(name = '') {
  return String(name).replace(/\s+/g, '').replace(/[()]/g, '').toLowerCase();
}

function extractPlaceIdFromUrl(url = '') {
  const m = String(url).match(/place\/(\d+)/);
  return m ? m[1] : null;
}

function mapCategory(rawCat = '') {
  if (/중식|짜장|짬뽕|마라/.test(rawCat)) return '중식';
  if (/일식|초밥|우동|라멘|카레/.test(rawCat)) return '일식';
  if (/순대|국밥|해장국|설렁탕|곰탕/.test(rawCat)) return '국밥';
  if (/분식|떡볶이|김밥|국수/.test(rawCat)) return '분식';
  if (/햄버거|버거|패스트|샌드위치/.test(rawCat)) return '패스트푸드';
  if (/한식|백반|찌개|전골|돈가스|돈까스|육류|칼국수|만두/.test(rawCat)) return '한식';
  return '기타';
}

function parsePrice(priceObj) {
  const text = priceObj?.displayText || (typeof priceObj === 'string' ? priceObj : '');
  const digits = String(text).replace(/[^0-9]/g, '');
  if (!digits) return null;
  const n = parseInt(digits, 10);
  return Number.isFinite(n) && n > 0 ? n : null;
}

async function searchPlaces(query) {
  const url = `https://m.search.naver.com/search.naver?query=${encodeURIComponent(query)}`;
  try {
    const res = await fetch(url, { headers: REQUEST_HEADERS });
    if (!res.ok) return [];
    const html = await res.text();
    const data = extractApolloJson(html);
    if (!data) return [];

    const out = [];
    for (const v of Object.values(data)) {
      if (v && v.__typename === 'PlaceListBusinessesItem') {
        const lat = parseFloat(v.y);
        const lng = parseFloat(v.x);
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;
        out.push({
          placeId: String(v.id),
          name: String(v.name || '').replace(/<[^>]*>/g, '').trim(),
          rawCategory: String(v.category || ''),
          address: String(v.roadAddress || v.address || v.fullAddress || ''),
          lat,
          lng,
          phone: String(v.phone || ''),
        });
      }
    }
    return out;
  } catch {
    return [];
  }
}

async function fetchPlaceMenus(placeId) {
  const url = `https://m.place.naver.com/restaurant/${placeId}/menu/list`;
  try {
    const res = await fetch(url, { headers: REQUEST_HEADERS });
    if (!res.ok) return { phone: '', menus: [] };
    const html = await res.text();
    const data = extractApolloJson(html);
    if (!data) return { phone: '', menus: [] };

    let phone = '';
    const menus = [];
    for (const v of Object.values(data)) {
      if (v && v.__typename === 'PlaceDetailBase') {
        phone = String(v.phone || v.virtualPhone || '');
      }
      if (v && v.__typename === 'PlaceMenuItem') {
        const price = parsePrice(v.price);
        if (v.name && price) {
          menus.push({ name: String(v.name).trim(), price });
        }
      }
    }
    return { phone, menus };
  } catch {
    return { phone: '', menus: [] };
  }
}

function getNextYatapIdNumber(restaurants) {
  let maxNum = 0;
  for (const r of restaurants) {
    const m = String(r.id || '').match(/^yatap-(\d+)$/);
    if (m) {
      maxNum = Math.max(maxNum, parseInt(m[1], 10));
    }
  }
  return maxNum + 1;
}

function appendGitHubOutput(key, value) {
  const outFile = process.env.GITHUB_OUTPUT;
  if (!outFile) return;
  fs.appendFileSync(outFile, `${key}=${value}\n`, 'utf8');
}

function writeGitHubSummary(markdown) {
  const summaryFile = process.env.GITHUB_STEP_SUMMARY;
  if (!summaryFile) return;
  fs.appendFileSync(summaryFile, `${markdown}\n`, 'utf8');
}

async function run() {
  const isDryRun = process.argv.includes('--dry-run');
  const dbPath = path.resolve(__dirname, '../data/db.json');
  const initPath = path.resolve(__dirname, '../src/data/initialRestaurants.js');

  const currentDb = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  const existingRestaurants = currentDb.restaurants || [];

  const existingPlaceIds = new Set();
  const existingNames = new Set();
  for (const r of existingRestaurants) {
    const pid = extractPlaceIdFromUrl(r.naverMapUrl);
    if (pid) existingPlaceIds.add(pid);
    existingNames.add(normalizeName(r.name));
  }

  console.log(`🔎 회사(${COMPANY.address}) 반경 ${COMPANY.radiusMeters}m 신규 식당 주간 점검 시작...`);
  console.log(`   현재 DB 식당 수: ${existingRestaurants.length}곳 (DryRun: ${isDryRun})`);

  const discovered = new Map();
  let totalRawHits = 0;

  for (const q of SEARCH_QUERIES) {
    const list = await searchPlaces(q);
    totalRawHits += list.length;
    for (const item of list) {
      if (!discovered.has(item.placeId)) {
        discovered.set(item.placeId, item);
      }
    }
    await sleep(300);
  }

  if (totalRawHits === 0) {
    const msg = '⚠️ 네이버 검색 응답이 비어 있어(일시 차단 또는 네트워크 오류) 이번 점검을 안전하게 건너뜁니다.';
    console.log(msg);
    appendGitHubOutput('added_count', '0');
    writeGitHubSummary(`### 🍱 주간 회사 근처 식당 점검\n\n${msg}`);
    return;
  }

  const nearbyCandidates = [];
  for (const item of discovered.values()) {
    const dist = calcDistanceMeters(item.lat, item.lng, COMPANY.lat, COMPANY.lng);
    if (dist > COMPANY.radiusMeters) continue;
    if (NON_LUNCH_PATTERN.test(`${item.rawCategory} ${item.name}`)) continue;
    if (REVIEWED_EXCLUDED_IDS.has(item.placeId)) continue;
    if (existingPlaceIds.has(item.placeId)) continue;
    if (existingNames.has(normalizeName(item.name))) continue;
    nearbyCandidates.push({ ...item, dist });
  }

  nearbyCandidates.sort((a, b) => a.dist - b.dist);
  console.log(`📋 미등록 근처 후보 ${nearbyCandidates.length}곳 발견. 상세 메뉴 확인 중...`);

  const today = new Date().toISOString().split('T')[0];
  let nextIdNum = getNextYatapIdNumber(existingRestaurants);
  const newlyAdded = [];
  const overBudgetList = [];

  for (const cand of nearbyCandidates) {
    const detail = await fetchPlaceMenus(cand.placeId);
    await sleep(300);

    const budgetMenus = detail.menus.filter((m) => m.price <= COMPANY.budgetLimit);
    // 메뉴가 등록되어 있는데 모두 1만원 초과이면 DB에 넣지 않고 리포트만 남김
    if (detail.menus.length > 0 && budgetMenus.length === 0) {
      overBudgetList.push({ ...cand, menus: detail.menus.slice(0, 3) });
      continue;
    }

    const selectedMenus = (budgetMenus.length > 0 ? budgetMenus : detail.menus).slice(0, 6);
    const avgPrice =
      selectedMenus.length > 0
        ? Math.round(selectedMenus.reduce((sum, m) => sum + m.price, 0) / selectedMenus.length)
        : null;

    const idNum = nextIdNum++;
    const category = mapCategory(cand.rawCategory);
    const record = {
      id: `yatap-${idNum}`,
      region: 'yatap',
      name: cand.name,
      category,
      address: cand.address.startsWith('경기') ? cand.address : `경기 성남시 분당구 ${cand.address}`,
      lat: cand.lat,
      lng: cand.lng,
      phone: cand.phone || detail.phone || '',
      naverMapUrl: `https://map.naver.com/p/entry/place/${cand.placeId}`,
      budgetFriendly: true,
      avgPrice,
      rating: 4.3,
      isTopPick: false,
      verifiedByUser: false,
      needsVerification: true,
      tags: [category, '벌말로인근', '신규발굴', ...(selectedMenus.length === 0 ? ['메뉴확인필요'] : [])],
      description: `회사(${COMPANY.address})에서 약 ${cand.dist}m 거리의 신규 발견 식당입니다. (${cand.rawCategory || category}) 현장 메뉴 및 가격 확인 부탁드립니다.`,
      menus: selectedMenus.map((m, idx) => ({
        id: `m-yt-${idNum}-${idx + 1}`,
        name: m.name,
        price: m.price,
        isRecommended: idx < 3,
        updatedDate: today,
      })),
      updatedAt: today,
    };

    newlyAdded.push({ record, dist: cand.dist });
  }

  if (newlyAdded.length > 0 && !isDryRun) {
    currentDb.restaurants = [...existingRestaurants, ...newlyAdded.map((x) => x.record)];
    currentDb.lastCheckedNearbyAt = new Date().toISOString();
    fs.writeFileSync(dbPath, JSON.stringify(currentDb, null, 2), 'utf8');

    const initOutput = `// 모란역 & 야탑역 인근 점심 맛집 데이터
export const BUDGET_LIMIT = 9000;

export const CATEGORIES = ['전체', '한식', '중식', '일식', '분식', '국밥', '패스트푸드', '기타'];

export const INITIAL_RESTAURANTS = ${JSON.stringify(currentDb.restaurants, null, 2)};
`;
    fs.writeFileSync(initPath, initOutput, 'utf8');
  }

  appendGitHubOutput('added_count', String(newlyAdded.length));

  const lines = [
    `### 🍱 주간 회사 근처(${COMPANY.address}) 식당 점검 결과 (${today})`,
    '',
    `- 스캔한 근처 장소: ${discovered.size}곳`,
    `- 새로 추가된 점심 식당: **${newlyAdded.length}곳**`,
    '',
  ];

  if (newlyAdded.length > 0) {
    lines.push('#### ✨ 신규 추가 식당');
    for (const { record, dist } of newlyAdded) {
      const menuText =
        record.menus.length > 0
          ? record.menus.slice(0, 3).map((m) => `${m.name} ${m.price.toLocaleString()}원`).join(', ')
          : '메뉴 정보 확인 필요';
      lines.push(`- **${record.name}** (${record.category}, 약 ${dist}m) — ${record.address} | ${menuText} | [네이버 지도](${record.naverMapUrl})`);
    }
    lines.push('');
  } else {
    lines.push('이번 주에는 새로 추가할 만한 미등록 식당이 발견되지 않았습니다.\n');
  }

  if (overBudgetList.length > 0) {
    lines.push('#### 참고: 1만원 초과 신규 후보 (DB 미반영)');
    for (const item of overBudgetList) {
      const sample = item.menus.map((m) => `${m.name} ${m.price.toLocaleString()}원`).join(', ');
      lines.push(`- ${item.name} (약 ${item.dist}m) — ${sample}`);
    }
  }

  const report = lines.join('\n');
  console.log('\n' + report);
  writeGitHubSummary(report);

  // 워크플로우 이슈 생성용 임시 리포트 파일 (RUNNER_TEMP 경로 사용)
  if (process.env.RUNNER_TEMP) {
    const reportPath = path.join(process.env.RUNNER_TEMP, 'nearby-check-report.md');
    fs.writeFileSync(reportPath, report, 'utf8');
  }
}

run();
