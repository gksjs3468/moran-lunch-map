// 모란역 & 야탑역 인근 점심 맛집 데이터
export const BUDGET_LIMIT = 9000;

export const CATEGORIES = ['전체', '한식', '중식', '일식', '분식', '국밥', '패스트푸드', '기타'];

export const INITIAL_RESTAURANTS = [
  {
    "id": "moran-top-1",
    "name": "우본관",
    "category": "한식",
    "address": "경기 성남시 중원구 광명로 31 1층 104호",
    "lat": 37.4336627,
    "lng": 127.1324412,
    "phone": "031-755-9292",
    "naverMapUrl": "https://map.naver.com/p/search/우본관%20모란본점",
    "budgetFriendly": true,
    "avgPrice": 7900,
    "rating": 4.8,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "육회비빔밥",
      "점심특선",
      "가성비최고",
      "모란역1번출구"
    ],
    "description": "모란역 1번/12번 출구 도보 3분! 점심특선 육회 비빔밥 7,900원의 갓성비 명소.",
    "menus": [
      {
        "id": "m-ub-1",
        "name": "점심특선 육회 비빔밥",
        "price": 7900,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-ub-2",
        "name": "한우 차돌된장찌개",
        "price": 8900,
        "isRecommended": false,
        "updatedDate": "2026-10-30"
      }
    ],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "moran-top-2",
    "name": "전주콩뿌리콩나물국밥 모란점",
    "category": "한식",
    "address": "경기 성남시 중원구 성남대로1148번길 11 1층",
    "lat": 37.4323,
    "lng": 127.13025,
    "phone": "031-758-8889",
    "naverMapUrl": "https://map.naver.com/p/search/전주콩뿌리콩나물국밥%20모란",
    "budgetFriendly": true,
    "avgPrice": 9000,
    "rating": 4.6,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "콩나물국밥",
      "해장",
      "든든한국물",
      "모란먹자골목"
    ],
    "description": "모란역 먹자골목 안쪽! 시원하고 깊은 육수의 전주 콩나물 국밥 정석 9,000원.",
    "menus": [
      {
        "id": "m-jj-1",
        "name": "콩나물 국밥",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-jj-2",
        "name": "얼큰 콩나물국밥",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      }
    ],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "moran-top-3",
    "name": "미나리풍년쭈꾸미",
    "category": "한식",
    "address": "경기 성남시 중원구 성남대로1148번길 5-1 1층",
    "lat": 37.43245,
    "lng": 127.12985,
    "phone": "031-752-3392",
    "naverMapUrl": "https://map.naver.com/p/search/미나리풍년쭈꾸미%20모란",
    "budgetFriendly": true,
    "avgPrice": 9000,
    "rating": 4.7,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "제육덮밥",
      "쭈꾸미덮밥",
      "매콤한맛",
      "미나리"
    ],
    "description": "모란역 2번 출구 바로 뒷골목! 향긋한 미나리와 불향 쭈꾸미/제육 덮밥 9,000원.",
    "menus": [
      {
        "id": "m-mn-1",
        "name": "직화 제육 덮밥",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-mn-2",
        "name": "불향 쭈꾸미 덮밥",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      }
    ],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "moran-top-4",
    "name": "홍굴이해물짬뽕",
    "category": "중식",
    "address": "경기 성남시 중원구 둔촌대로101번길 29 1층",
    "lat": 37.4323958,
    "lng": 127.1299166,
    "phone": "031-756-5544",
    "naverMapUrl": "https://map.naver.com/p/search/홍굴이해물짬뽕%20모란",
    "budgetFriendly": true,
    "avgPrice": 8300,
    "rating": 4.5,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "짜장면",
      "짜장밥",
      "볶음밥",
      "해물짬뽕"
    ],
    "description": "짜장면 7,500원, 짜장밥 8,500원, 볶음밥 9,000원의 가성비 중식 맛집.",
    "menus": [
      {
        "id": "m-hg-1",
        "name": "짜장면",
        "price": 7500,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-hg-2",
        "name": "짜장밥",
        "price": 8500,
        "isRecommended": false,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-hg-3",
        "name": "고소한 볶음밥",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      }
    ],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "moran-top-5",
    "name": "베이징락",
    "category": "중식",
    "address": "경기 성남시 수정구 산성대로 93 1층 (진주빌딩)",
    "lat": 37.43415,
    "lng": 127.12935,
    "phone": "031-754-0060",
    "naverMapUrl": "https://map.naver.com/p/search/베이징락%20성남",
    "budgetFriendly": true,
    "avgPrice": 7600,
    "rating": 4.6,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "짜장면6500원",
      "가성비중식",
      "모란역10번출구"
    ],
    "description": "모란역 10번/11번 출구 대로변! 짜장 6,500원, 짬뽕 8,000원, 볶음밥 8,500원.",
    "menus": [
      {
        "id": "m-bj-1",
        "name": "옛날 짜장면",
        "price": 6500,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-bj-2",
        "name": "얼큰 짬뽕",
        "price": 8000,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-bj-3",
        "name": "중화 볶음밥",
        "price": 8500,
        "isRecommended": false,
        "updatedDate": "2026-10-30"
      }
    ],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "moran-top-6",
    "name": "덕원수제돈까스 모란직영점",
    "category": "한식",
    "address": "경기 성남시 수정구 산성대로 93 진주빌딩 1층",
    "lat": 37.4341906,
    "lng": 127.1293898,
    "phone": "031-755-8788",
    "naverMapUrl": "https://map.naver.com/p/search/덕원수제돈까스%20모란",
    "budgetFriendly": true,
    "avgPrice": 8000,
    "rating": 4.5,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "수제냉면",
      "돈까스명가",
      "모란역10번출구"
    ],
    "description": "모란역 10번 출구 진주빌딩! 살얼음 동동 물냉면/비빔냉면 8,000원.",
    "menus": [
      {
        "id": "m-dw-1",
        "name": "살얼음 물냉면",
        "price": 8000,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-dw-2",
        "name": "매콤 비빔냉면",
        "price": 8000,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      }
    ],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "moran-top-7",
    "name": "쿠니라멘 성남점",
    "category": "일식",
    "address": "경기 성남시 수정구 산성대로93번길 25 밀란체2 B01호",
    "lat": 37.4362554,
    "lng": 127.1289107,
    "phone": "031-758-0909",
    "naverMapUrl": "https://map.naver.com/p/search/쿠니라멘%20성남점",
    "budgetFriendly": true,
    "avgPrice": 9000,
    "rating": 4.7,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "일본라멘",
      "돈코츠라멘",
      "혼밥추천",
      "수진동"
    ],
    "description": "모란역 10번 출구 인근 수진동 상권! 쿠니라멘 & 핫쿠니라멘 9,000원.",
    "menus": [
      {
        "id": "m-kn-1",
        "name": "쿠니라멘 (돈코츠)",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-kn-2",
        "name": "핫쿠니라멘 (매운맛)",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      }
    ],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "moran-top-8",
    "name": "고봉민김밥 모란역점",
    "category": "분식",
    "address": "경기 성남시 중원구 광명로 2 1층",
    "lat": 37.43265,
    "lng": 127.1295,
    "phone": "031-758-5522",
    "naverMapUrl": "https://map.naver.com/p/search/고봉민김밥%20모란",
    "budgetFriendly": true,
    "avgPrice": 5500,
    "rating": 4.4,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "김밥",
      "참치김밥",
      "라면",
      "모란역2번출구"
    ],
    "description": "모란역 2번 출구 바로 앞! 돈까스·냉면 제외 전 메뉴 9,000원 이하.",
    "menus": [
      {
        "id": "m-gb-1",
        "name": "고봉민김밥",
        "price": 3800,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-gb-2",
        "name": "참치김밥",
        "price": 4800,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-gb-3",
        "name": "신라면",
        "price": 4500,
        "isRecommended": false,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-gb-4",
        "name": "새콤달콤 쫄면",
        "price": 6500,
        "isRecommended": false,
        "updatedDate": "2026-10-30"
      }
    ],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "moran-top-9",
    "name": "신사골감자탕 모란점",
    "category": "한식",
    "address": "경기 성남시 중원구 광명로 10-1 1층",
    "lat": 37.43292,
    "lng": 127.13035,
    "phone": "031-755-2882",
    "naverMapUrl": "https://map.naver.com/p/search/신사골감자탕%20모란",
    "budgetFriendly": true,
    "avgPrice": 8000,
    "rating": 4.6,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "뼈해장국",
      "황태해장국",
      "모란역광명로"
    ],
    "description": "모란역 2번 출구 광명로변! 뼈해장국 8,500원, 황태해장국 7,500원.",
    "menus": [
      {
        "id": "m-sg-1",
        "name": "사골 뼈해장국",
        "price": 8500,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-sg-2",
        "name": "황태 해장국",
        "price": 7500,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      }
    ],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "moran-top-10",
    "name": "신전떡볶이 성남모란점",
    "category": "분식",
    "address": "경기 성남시 중원구 광명로 12 1층",
    "lat": 37.4329751,
    "lng": 127.1305001,
    "phone": "031-752-6339",
    "naverMapUrl": "https://map.naver.com/p/search/신전떡볶이%20모란",
    "budgetFriendly": true,
    "avgPrice": 5000,
    "rating": 4.5,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "매운떡볶이",
      "치즈떡볶이",
      "컵밥",
      "전메뉴가능"
    ],
    "description": "광명로변 신사골감자탕 옆! 매콤 떡볶이와 컵밥 9천원 이하 조합.",
    "menus": [
      {
        "id": "m-sj-1",
        "name": "신전 떡볶이 (순/매)",
        "price": 3500,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-sj-2",
        "name": "치즈 떡볶이",
        "price": 5500,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-sj-3",
        "name": "스팸마요 컵밥",
        "price": 4000,
        "isRecommended": false,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-sj-4",
        "name": "오뎅 튀김 (5개)",
        "price": 1700,
        "isRecommended": false,
        "updatedDate": "2026-10-30"
      }
    ],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "moran-top-11",
    "name": "역전국밥 모란점",
    "category": "한식",
    "address": "경기 성남시 중원구 광명로 18 1층",
    "lat": 37.4331219,
    "lng": 127.1312011,
    "phone": "031-759-9898",
    "naverMapUrl": "https://map.naver.com/p/search/역전국밥%20모란",
    "budgetFriendly": true,
    "avgPrice": 9000,
    "rating": 4.5,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "순대국",
      "얼큰한국물",
      "광명로"
    ],
    "description": "광명로 성남동 주민센터 방면! 깔끔하고 진한 순대국 9,000원.",
    "menus": [
      {
        "id": "m-yj-1",
        "name": "진국 순대국",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-yj-2",
        "name": "얼큰 순대국",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      }
    ],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "moran-top-12",
    "name": "써브웨이 성남모란역점",
    "category": "패스트푸드",
    "address": "경기 성남시 중원구 성남대로 1156 1층",
    "lat": 37.4330793,
    "lng": 127.1293089,
    "phone": "031-756-7788",
    "naverMapUrl": "https://map.naver.com/p/search/써브웨이%20모란",
    "budgetFriendly": true,
    "avgPrice": 7200,
    "rating": 4.6,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "샌드위치",
      "에그마요",
      "모란역1번출구"
    ],
    "description": "모란역 1번 출구 바로 앞 대로변! 15cm 단품 샌드위치 5천~8천원대.",
    "menus": [
      {
        "id": "m-sw-1",
        "name": "에그마요 (15cm)",
        "price": 5900,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-sw-2",
        "name": "이탈리안 비엠티 (15cm)",
        "price": 7400,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-sw-3",
        "name": "로스트 치킨 (15cm)",
        "price": 8200,
        "isRecommended": false,
        "updatedDate": "2026-10-30"
      }
    ],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "moran-top-13",
    "name": "롯데리아 모란역점",
    "category": "패스트푸드",
    "address": "경기 성남시 중원구 광명로 8 1, 2층",
    "lat": 37.4328771,
    "lng": 127.1300094,
    "phone": "031-751-2486",
    "naverMapUrl": "https://map.naver.com/p/search/롯데리아%20모란",
    "budgetFriendly": true,
    "avgPrice": 6200,
    "rating": 4.3,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "버거",
      "착한점심",
      "모란역2번출구"
    ],
    "description": "모란역 2번 출구 광명로 입구 코너! 든든점심 버거 세트 6천~7천원대.",
    "menus": [
      {
        "id": "m-lt-1",
        "name": "데리버거 세트",
        "price": 5600,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-lt-2",
        "name": "불고기버거 세트",
        "price": 6900,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-lt-3",
        "name": "새우버거 세트",
        "price": 6900,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      }
    ],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "moran-top-14",
    "name": "맘스터치 모란역점",
    "category": "패스트푸드",
    "address": "경기 성남시 중원구 성남대로 1144 2층",
    "lat": 37.4318106,
    "lng": 127.1295256,
    "phone": "031-757-9282",
    "naverMapUrl": "https://map.naver.com/p/search/맘스터치%20모란",
    "budgetFriendly": true,
    "avgPrice": 7400,
    "rating": 4.6,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "싸이버거",
      "케이준감자튀김",
      "모란역3번출구"
    ],
    "description": "모란역 3번 출구 앞 2층! 두툼한 치킨 싸이버거 세트 7,300원.",
    "menus": [
      {
        "id": "m-mt-1",
        "name": "싸이버거 세트",
        "price": 7300,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-mt-2",
        "name": "싸이버거 단품",
        "price": 4900,
        "isRecommended": false,
        "updatedDate": "2026-10-30"
      },
      {
        "id": "m-mt-3",
        "name": "불싸이버거 세트",
        "price": 7700,
        "isRecommended": true,
        "updatedDate": "2026-10-30"
      }
    ],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "moran-top-15",
    "name": "병천아우네순대",
    "category": "국밥",
    "address": "경기 성남시 중원구 산성대로80번길 11 1층",
    "lat": 37.43225,
    "lng": 127.12805,
    "phone": "031-754-0828",
    "naverMapUrl": "https://map.naver.com/p/search/병천아우네순대%20성남",
    "budgetFriendly": true,
    "avgPrice": 9000,
    "rating": 4.6,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "장터순대국",
      "순대국",
      "국밥",
      "착한가격업소",
      "모란시장"
    ],
    "description": "모란시장 인근 착한가격업소! 든든하고 진한 육수의 장터순대국 9,000원.",
    "menus": [
      {
        "id": "m-bcas-1",
        "name": "장터순대국",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-11-02"
      }
    ],
    "updatedAt": "2026-11-02",
    "region": "moran"
  },
  {
    "id": "moran-top-16",
    "name": "시골추어탕매운탕",
    "category": "국밥",
    "address": "경기 성남시 중원구 산성대로80번길 18 1층 102호",
    "lat": 37.43215,
    "lng": 127.128,
    "phone": "031-755-6677",
    "naverMapUrl": "https://map.naver.com/p/search/시골추어탕매운탕%20성남",
    "budgetFriendly": true,
    "avgPrice": 8750,
    "rating": 4.5,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "통추어탕",
      "갈은추어탕",
      "소내장탕",
      "소한마리탕",
      "모란시장"
    ],
    "description": "모란시장 골목의 든든한 보양탕 전문점! 통추어탕 9천원, 소내장탕 8천원 등 갓성비 탕 요리.",
    "menus": [
      {
        "id": "m-sgct-1",
        "name": "통추어탕",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-11-02"
      },
      {
        "id": "m-sgct-2",
        "name": "갈은 추어탕",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-11-02"
      },
      {
        "id": "m-sgct-3",
        "name": "소내장탕",
        "price": 8000,
        "isRecommended": true,
        "updatedDate": "2026-11-02"
      },
      {
        "id": "m-sgct-4",
        "name": "소한마리탕",
        "price": 9000,
        "isRecommended": false,
        "updatedDate": "2026-11-02"
      }
    ],
    "updatedAt": "2026-11-02",
    "region": "moran"
  },
  {
    "id": "moran-top-17",
    "name": "전주식당",
    "category": "한식",
    "address": "경기 성남시 중원구 산성대로80번길 5",
    "lat": 37.43235,
    "lng": 127.1281,
    "phone": "031-751-3221",
    "naverMapUrl": "https://map.naver.com/p/search/전주식당%20성남동",
    "budgetFriendly": true,
    "avgPrice": 7000,
    "rating": 4.5,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "순두부백반",
      "부대찌개",
      "백반",
      "가성비",
      "실제가격비교필요"
    ],
    "description": "모란시장 골목 가성비 백반 맛집. 순두부백반 6,000원, 부대찌개 8,000원 (실제 가격 비교 및 확인 필요).",
    "menus": [
      {
        "id": "m-jjsd-1",
        "name": "순두부백반",
        "price": 6000,
        "isRecommended": true,
        "updatedDate": "2026-11-02"
      },
      {
        "id": "m-jjsd-2",
        "name": "부대찌개",
        "price": 8000,
        "isRecommended": true,
        "updatedDate": "2026-11-02"
      }
    ],
    "updatedAt": "2026-11-02",
    "region": "moran"
  },
  {
    "id": "moran-top-18",
    "name": "홍콩반점0410 모란시장점",
    "category": "중식",
    "address": "경기 성남시 중원구 둔촌대로 101 월드팰리스 1층",
    "lat": 37.4297769,
    "lng": 127.1304856,
    "phone": "031-755-0410",
    "naverMapUrl": "https://map.naver.com/p/search/홍콩반점0410%20모란시장점",
    "budgetFriendly": true,
    "avgPrice": 8000,
    "rating": 4.4,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "짜장면",
      "짬뽕",
      "중식",
      "모란시장",
      "가성비"
    ],
    "description": "모란시장 사거리 월드팰리스 1층. 믿고 먹는 짜장면 7,000원, 불맛 짬뽕 9,000원.",
    "menus": [
      {
        "id": "m-hkbj-1",
        "name": "짜장면",
        "price": 7000,
        "isRecommended": true,
        "updatedDate": "2026-11-02"
      },
      {
        "id": "m-hkbj-2",
        "name": "짬뽕",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-11-02"
      }
    ],
    "updatedAt": "2026-11-02",
    "region": "moran"
  },
  {
    "id": "moran-top-19",
    "name": "황제짬뽕",
    "category": "중식",
    "address": "경기 성남시 수정구 산성대로93번길 28 1층",
    "lat": 37.4364505,
    "lng": 127.1290975,
    "phone": "031-751-1888",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1287208737",
    "budgetFriendly": true,
    "avgPrice": 7500,
    "rating": 4.6,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "짜장면",
      "짬뽕",
      "중식",
      "모란역1번출구",
      "가성비"
    ],
    "description": "모란역 1번 출구 도보 3분! 짜장면 7,000원, 불맛 가득 짬뽕 8,000원의 갓성비 중식당.",
    "menus": [
      {
        "id": "m-hj-1",
        "name": "짜장면",
        "price": 7000,
        "isRecommended": true,
        "updatedDate": "2026-11-04"
      },
      {
        "id": "m-hj-2",
        "name": "짬뽕",
        "price": 8000,
        "isRecommended": true,
        "updatedDate": "2026-11-04"
      }
    ],
    "updatedAt": "2026-11-04",
    "region": "moran"
  },
  {
    "id": "moran-top-20",
    "name": "한가득",
    "category": "한식",
    "address": "경기 성남시 수정구 산성대로93번길 25 밀란체2 1층 103호",
    "lat": 37.4364127,
    "lng": 127.1287749,
    "phone": "031-753-6390",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1408543901",
    "budgetFriendly": true,
    "avgPrice": 8500,
    "rating": 4.6,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "순두부라면",
      "된장찌개",
      "순두부찌개",
      "제육덮밥",
      "찌개백반",
      "모란역1번출구"
    ],
    "description": "모란역 밀란체2 1층 든든한 찌개·백반 밥집! 뚝배기 순두부라면 9,000원, 찌개류 8,000원, 제육덮밥 9,000원.",
    "menus": [
      {
        "id": "m-hgd-1",
        "name": "뚝배기 순두부라면",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-11-04"
      },
      {
        "id": "m-hgd-2",
        "name": "된장찌개",
        "price": 8000,
        "isRecommended": false,
        "updatedDate": "2026-11-04"
      },
      {
        "id": "m-hgd-3",
        "name": "순두부찌개",
        "price": 8000,
        "isRecommended": false,
        "updatedDate": "2026-11-04"
      },
      {
        "id": "m-hgd-4",
        "name": "제육덮밥",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-11-04"
      }
    ],
    "updatedAt": "2026-11-04",
    "region": "moran"
  },
  {
    "id": "moran-top-21",
    "name": "어사랑돈사랑",
    "category": "한식",
    "address": "경기 성남시 수정구 성남대로1194번길 5 1층",
    "lat": 37.4365729,
    "lng": 127.129141,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/2004957377",
    "budgetFriendly": true,
    "avgPrice": 9000,
    "rating": 4.5,
    "isTopPick": true,
    "verifiedByUser": true,
    "tags": [
      "제육볶음",
      "통돼지찌개",
      "한식",
      "모란역1번출구",
      "든든한점심"
    ],
    "description": "모란역 1번 출구 골목 든든한 고기·찌개 밥상! 불향 제육볶음 9,000원, 푸짐한 통돼지찌개 9,000원.",
    "menus": [
      {
        "id": "m-asds-1",
        "name": "제육볶음",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-11-04"
      },
      {
        "id": "m-asds-2",
        "name": "통돼지찌개",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-11-04"
      }
    ],
    "updatedAt": "2026-11-04",
    "region": "moran"
  },
  {
    "id": "scraped-1962405716",
    "name": "엄마의밥상",
    "category": "백반",
    "address": "제일로73번길 16",
    "lat": 37.4336153,
    "lng": 127.133661,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1962405716",
    "imageUrl": "https://ldb-phinf.pstatic.net/20220930_259/1664498276310LkbNW_JPEG/ED61AB8A-F29D-4FAE-AABD-4192B53A3601.jpeg",
    "reviewCount": 50,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "백반",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (제일로73번길 16) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1808976880",
    "name": "우심85",
    "category": "육류",
    "address": "성남대로1140번길 11 1층 우심85",
    "lat": 37.4316814,
    "lng": 127.1307191,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1808976880",
    "imageUrl": "https://ldb-phinf.pstatic.net/20261003_75/1790983557696NXR9B_JPEG/%B0%ED%B1%DE_%C0%B0%C8%B8%BF%CD_%BB%FD%B0%ED%B1%E2_%B8%F0%B5%D2_%C7%C3%B7%A1%C5%CD.jpg",
    "reviewCount": 326,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "육류",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (성남대로1140번길 11 1층 우심85) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-756062482",
    "name": "아르까",
    "category": "백반",
    "address": "성남대로1148번길 2",
    "lat": 37.4323138,
    "lng": 127.1295593,
    "phone": "031-756-1945",
    "naverMapUrl": "https://map.naver.com/p/entry/place/756062482",
    "imageUrl": "https://ldb-phinf.pstatic.net/20210518_191/1621327415927cXuEJ_JPEG/VqwGD844sC2HTfzDayxLvNC5.jpg",
    "reviewCount": 193,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "백반",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (성남대로1148번길 2) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-2002142278",
    "name": "계화정 성남모란점",
    "category": "닭갈비",
    "address": "제일로35번길 54 1층",
    "lat": 37.4325473,
    "lng": 127.1315352,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/2002142278",
    "imageUrl": "https://ldb-phinf.pstatic.net/20250806_210/1754453612406QJp2H_JPEG/%C7%C3%B7%B9%C0%CC%BD%BA2.jpg",
    "reviewCount": 646,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "닭갈비",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (제일로35번길 54 1층) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1685440753",
    "name": "정아네밥집",
    "category": "한식",
    "address": "성남대로1155번길 4",
    "lat": 37.43296,
    "lng": 127.1284511,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1685440753",
    "imageUrl": "https://ldb-phinf.pstatic.net/20210515_70/1621073007934in1eg_JPEG/sLMTQnlBLXbnaW7PVjlevIQn.jpg",
    "reviewCount": 144,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "한식",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (성남대로1155번길 4) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-19421758",
    "name": "장터식당",
    "category": "한식",
    "address": "둔촌대로83번길 2",
    "lat": 37.4304564,
    "lng": 127.1283865,
    "phone": "031-721-0176",
    "naverMapUrl": "https://map.naver.com/p/entry/place/19421758",
    "imageUrl": "https://ldb-phinf.pstatic.net/20220923_17/1663881358274juqMt_JPEG/1663380919292.jpg",
    "reviewCount": 553,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "한식",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (둔촌대로83번길 2) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1980889797",
    "name": "찌개랑 밥이랑 태평역 본점",
    "category": "한식",
    "address": "성남대로1221번길 11 1층 찌개랑 밥이랑",
    "lat": 37.4386869,
    "lng": 127.1264949,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1980889797",
    "imageUrl": "https://ldb-phinf.pstatic.net/20251014_96/1760412888751AODQG_JPEG/1000071382.jpg",
    "reviewCount": 97,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "한식",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (성남대로1221번길 11 1층 찌개랑 밥이랑) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1611230103",
    "name": "이가네수라간 태평역점",
    "category": "육류",
    "address": "성남대로1221번길 12 1층 이가네수라간",
    "lat": 37.4388133,
    "lng": 127.1264928,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1611230103",
    "imageUrl": "https://ldb-phinf.pstatic.net/20251008_256/1759933011265E0iDX_JPEG/1000014763.jpg",
    "reviewCount": 213,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "육류",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (성남대로1221번길 12 1층 이가네수라간) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1205910872",
    "name": "이자카야잔잔 모란역점",
    "category": "이자카야",
    "address": "성남대로1148번길 26 1층",
    "lat": 37.432788,
    "lng": 127.1320824,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1205910872",
    "imageUrl": "https://ldb-phinf.pstatic.net/20250423_10/1745391345649ydNNH_JPEG/%B8%F0%B6%F54.jpeg",
    "reviewCount": 1,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "이자카야",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (성남대로1148번길 26 1층) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1574802319",
    "name": "꽁지네김밥",
    "category": "분식",
    "address": "성남대로 1133",
    "lat": 37.4309388,
    "lng": 127.1288948,
    "phone": "031-721-4643",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1574802319",
    "imageUrl": "https://ldb-phinf.pstatic.net/20210514_113/1620988938877oWaBI_JPEG/81b0KdmZRUhsjUqyvMpP-36B.jpg",
    "reviewCount": 3,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "김밥",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "모란역 5번 출구 앞. 24시간 언제든 가성비 좋게 김밥과 라면을 즐길 수 있는 분식집.",
    "menus": [
      {
        "id": "m-kj-1",
        "name": "야채김밥",
        "price": 3000,
        "isRecommended": true
      },
      {
        "id": "m-kj-2",
        "name": "라면",
        "price": 4000,
        "isRecommended": true
      },
      {
        "id": "m-kj-3",
        "name": "떡볶이",
        "price": 4000,
        "isRecommended": true
      },
      {
        "id": "m-kj-4",
        "name": "참치김밥",
        "price": 4500,
        "isRecommended": true
      }
    ],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1144345928",
    "name": "볼하이 본점",
    "category": "이자카야",
    "address": "제일로35번길 55 3층",
    "lat": 37.4324491,
    "lng": 127.1312877,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1144345928",
    "imageUrl": "https://ldb-phinf.pstatic.net/20220428_239/1651094554578ocToT_JPEG/KakaoTalk_20220428_060813367_02.jpg",
    "reviewCount": 492,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "이자카야",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (제일로35번길 55 3층) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-2030774014",
    "name": "면빨",
    "category": "김밥",
    "address": "성남대로 1132 1층 106호",
    "lat": 37.430874,
    "lng": 127.1296034,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/2030774014",
    "imageUrl": "https://ldb-phinf.pstatic.net/20250822_180/1755814549585vovLa_JPEG/1755814490091.jpg",
    "reviewCount": 65,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "김밥",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (성남대로 1132 1층 106호) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-2048809518",
    "name": "이층횟집",
    "category": "생선회",
    "address": "둔촌대로101번길 18 2층",
    "lat": 37.4313299,
    "lng": 127.1302597,
    "phone": "031-778-8804",
    "naverMapUrl": "https://map.naver.com/p/entry/place/2048809518",
    "imageUrl": "https://ldb-phinf.pstatic.net/20251028_115/1761645343904lFzAa_JPEG/KakaoTalk_Photo_2025-10-28-18-54-42-1.jpeg",
    "reviewCount": 156,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "생선회",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (둔촌대로101번길 18 2층) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-35606619",
    "name": "왕십리곱창순대국",
    "category": "순대",
    "address": "제일로35번길 29 1층 왕십리곱창순대국",
    "lat": 37.4311415,
    "lng": 127.1336972,
    "phone": "031-759-7595",
    "naverMapUrl": "https://map.naver.com/p/entry/place/35606619",
    "imageUrl": "https://ldb-phinf.pstatic.net/20241228_11/1735366655883bgJVk_JPEG/1000028702.jpg",
    "reviewCount": 303,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "순대",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (제일로35번길 29 1층 왕십리곱창순대국) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-2032816156",
    "name": "밧골순대국머릿고기",
    "category": "순대",
    "address": "성남대로1151번길 4 1층",
    "lat": 37.4326336,
    "lng": 127.1285427,
    "phone": "031-752-0111",
    "naverMapUrl": "https://map.naver.com/p/entry/place/2032816156",
    "imageUrl": "https://ldb-phinf.pstatic.net/20260619_216/1781871230379oEeks_JPEG/1000003041.jpg",
    "reviewCount": 62,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "순대",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (성남대로1151번길 4 1층) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1489467735",
    "name": "이로 이자카야",
    "category": "일식당",
    "address": "광명로16번길 11 1층 이로 이자카야",
    "lat": 37.4321889,
    "lng": 127.1312794,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1489467735",
    "imageUrl": "https://ldb-phinf.pstatic.net/20241128_167/17327861502769HIXW_JPEG/%B4%EB%B9%E6%BE%EE.jpg",
    "reviewCount": 3,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "일식당",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (광명로16번길 11 1층 이로 이자카야) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-2034765085",
    "name": "소울식당",
    "category": "한식",
    "address": "제일로35번길 29-1 1층 소울식당",
    "lat": 37.4311993,
    "lng": 127.1335454,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/2034765085",
    "imageUrl": "https://ldb-phinf.pstatic.net/20260316_171/1773638617473Ahf1O_JPEG/17736385611944993612835152047206.jpg",
    "reviewCount": 270,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "한식",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (제일로35번길 29-1 1층 소울식당) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-2056026789",
    "name": "두끼 성남모란점",
    "category": "분식",
    "address": "성남대로1148번길 3 2층",
    "lat": 37.4325195,
    "lng": 127.1296384,
    "phone": "031-752-0070",
    "naverMapUrl": "https://map.naver.com/p/entry/place/2056026789",
    "imageUrl": "https://ldb-phinf.pstatic.net/20250706_100/17517936997020ej1x_PNG/4.png",
    "reviewCount": 42,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "분식",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (성남대로1148번길 3 2층) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1115263061",
    "name": "정직유부 성남모란점",
    "category": "분식",
    "address": "성남대로 1132 114호",
    "lat": 37.4309624,
    "lng": 127.1300819,
    "phone": "031-752-7911",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1115263061",
    "imageUrl": "https://ldb-phinf.pstatic.net/20211112_277/1636707968358KDAKp_JPEG/SNS_%C3%CA%B1%E2%BC%BC%C6%C3_%BB%E7%C1%F8_%C0%FC%B4%DE.jpg",
    "reviewCount": 267,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "분식",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "모란 센트럴스퀘어 1층. 불맛을 입힌 수제 토핑 유부초밥과 우동/라면 혼밥 맛집.",
    "menus": [
      {
        "id": "m-jj-1",
        "name": "정직유부 (4p)",
        "price": 4700,
        "isRecommended": true
      },
      {
        "id": "m-jj-2",
        "name": "참치마요유부 (4p)",
        "price": 5900,
        "isRecommended": true
      },
      {
        "id": "m-jj-3",
        "name": "볶음김치유부 (4p)",
        "price": 5900,
        "isRecommended": true
      },
      {
        "id": "m-jj-4",
        "name": "정직라면",
        "price": 3500,
        "isRecommended": true
      },
      {
        "id": "m-jj-5",
        "name": "정직우동",
        "price": 5500,
        "isRecommended": true
      },
      {
        "id": "m-jj-6",
        "name": "[1인] 혼밥세트 (유부3p+면)",
        "price": 9000,
        "isRecommended": true
      }
    ],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-2004982160",
    "name": "영웅반점 모란본점",
    "category": "중식",
    "address": "산성대로 60",
    "lat": 37.432687,
    "lng": 127.1259136,
    "phone": "031-751-7272",
    "naverMapUrl": "https://map.naver.com/p/entry/place/2004982160",
    "imageUrl": "https://ldb-phinf.pstatic.net/20260713_240/1783917611550rdqtO_JPEG/IMG_1570.jpg",
    "reviewCount": 7,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "중식당",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "산성대로변 위치. 한우사골 육수와 자가제면 손짜장면 전문점.",
    "menus": [
      {
        "id": "m-yh-1",
        "name": "특허 손짜장면",
        "price": 9000,
        "isRecommended": true
      }
    ],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-2055568245",
    "name": "칭하이",
    "category": "중식",
    "address": "성남대로 1149 2층",
    "lat": 37.4323854,
    "lng": 127.1286911,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/2055568245",
    "imageUrl": "https://ldb-phinf.pstatic.net/20251114_229/17631067764264Vqdd_JPEG/IMG_4804.jpeg",
    "reviewCount": 83,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "중식당",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "모란역 7번 출구 앞 2층. 방송에도 다수 소개된 오랜 전통의 모란역 중식당.",
    "menus": [
      {
        "id": "m-ch-1",
        "name": "유니짜장면",
        "price": 6500,
        "isRecommended": true
      },
      {
        "id": "m-ch-2",
        "name": "해물짬뽕",
        "price": 9000,
        "isRecommended": true
      }
    ],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-38317991",
    "name": "고래성",
    "category": "중식당",
    "address": "제일로109번길 1",
    "lat": 37.4363675,
    "lng": 127.1337277,
    "phone": "031-752-1346",
    "naverMapUrl": "https://map.naver.com/p/entry/place/38317991",
    "imageUrl": "https://ldb-phinf.pstatic.net/20190130_292/1548847972981eXuof_JPEG/KyyHw22M27gGA5zegtgerHmo.jpg",
    "reviewCount": 1,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "중식당",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (제일로109번길 1) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1464755144",
    "name": "조개의진심, 카이네꼬 모란점",
    "category": "한식",
    "address": "성남대로1148번길 28 1층",
    "lat": 37.4328317,
    "lng": 127.132256,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1464755144",
    "imageUrl": "https://ldb-phinf.pstatic.net/20260629_273/17827324592812Wtoi_JPEG/IMG_9787.jpg",
    "reviewCount": 883,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "한식",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (성남대로1148번길 28 1층) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-37260503",
    "name": "등촌샤브칼국수 성남점",
    "category": "칼국수",
    "address": "광명로42번길 15",
    "lat": 37.4325794,
    "lng": 127.1342411,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/37260503",
    "imageUrl": "https://ldb-phinf.pstatic.net/20151105_107/1446713223612DchU3_JPEG/166981558755306_0.jpeg",
    "reviewCount": 1,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "칼국수",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (광명로42번길 15) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1429515623",
    "name": "시장을 여는 사람들 모란점",
    "category": "요리주점",
    "address": "둔촌대로101번길 27 엠타워 2층 201호, 204호",
    "lat": 37.4321278,
    "lng": 127.1297856,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1429515623",
    "imageUrl": "https://ldb-phinf.pstatic.net/20230319_284/16792300929133kOwq_JPEG/%B4%D9%BF%EE%B7%CE%B5%E5_%286%29.jpg",
    "reviewCount": 560,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "요리주점",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (둔촌대로101번길 27 엠타워 2층 201호, 204호) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-2044764593",
    "name": "망부석 성남모란점",
    "category": "요리주점",
    "address": "둔촌대로101번길 27 2층 망부석",
    "lat": 37.4321279,
    "lng": 127.1297856,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/2044764593",
    "imageUrl": "https://ldb-phinf.pstatic.net/20250818_94/17555043569118KO0X_PNG/1000060343.png",
    "reviewCount": 336,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "요리주점",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (둔촌대로101번길 27 2층 망부석) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-2041757426",
    "name": "을지포차 모란점",
    "category": "요리주점",
    "address": "광명로16번길 5 2층",
    "lat": 37.4328351,
    "lng": 127.1312078,
    "phone": "070-8633-3161",
    "naverMapUrl": "https://map.naver.com/p/entry/place/2041757426",
    "imageUrl": "https://ldb-phinf.pstatic.net/20250818_232/17555065576615F3oO_JPEG/%C4%C1%BC%C1%BC%A6_1.jpg",
    "reviewCount": 128,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "요리주점",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (광명로16번길 5 2층) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1168441708",
    "name": "감성쪽갈비 모란본점",
    "category": "육류",
    "address": "성남대로1148번길 16-1 1층 감성쪽갈비",
    "lat": 37.4324918,
    "lng": 127.1310114,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1168441708",
    "imageUrl": "https://ldb-phinf.pstatic.net/20250219_70/1739892812373uukej_JPEG/1000021082.jpg",
    "reviewCount": 1,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "육류",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (성남대로1148번길 16-1 1층 감성쪽갈비) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1654300304",
    "name": "꾼돈 숯불갈비 모란본점",
    "category": "육류",
    "address": "둔촌대로151번길 48 102동 102호 꾼돈숯불갈비 모란본점",
    "lat": 37.4301568,
    "lng": 127.1305156,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1654300304",
    "imageUrl": "https://ldb-phinf.pstatic.net/20260902_14/1788281545757MkUiX_JPEG/%BD%A1%BA%D2_%B5%C5%C1%F6%B0%A5%BA%F1%BF%CD_%C7%B3%BC%BA%C7%D1_%C7%D1%BB%F3.jpg",
    "reviewCount": 3,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "육류",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (둔촌대로151번길 48 102동 102호 꾼돈숯불갈비 모란본점) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1623769557",
    "name": "류돈",
    "category": "육류",
    "address": "광명로 34-1 1층 류돈",
    "lat": 37.4334568,
    "lng": 127.1329716,
    "phone": "031-751-2003",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1623769557",
    "imageUrl": "https://ldb-phinf.pstatic.net/20231007_216/1696680142952ttyeG_JPEG/%B4%D9%BF%EE%B7%CE%B5%E5_%281%29.jpg",
    "reviewCount": 283,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "육류",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (광명로 34-1 1층 류돈) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1589204842",
    "name": "연탄길 모란본점",
    "category": "육류",
    "address": "성남대로1140번길 13 1층",
    "lat": 37.4316995,
    "lng": 127.1308494,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1589204842",
    "imageUrl": "https://ldb-phinf.pstatic.net/20210522_182/1621674946385KYLqb_JPEG/nb4j6wWoqVYWYGKgwDDgfD5q.jpg",
    "reviewCount": 345,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "육류",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (성남대로1140번길 13 1층) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1358640683",
    "name": "별미곱창 모란직영점",
    "category": "곱창",
    "address": "성남대로1148번길 8 별미곱창",
    "lat": 37.4324554,
    "lng": 127.1302496,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1358640683",
    "imageUrl": "https://ldb-phinf.pstatic.net/20240201_127/170676672125572n9m_PNG/%BA%B0%B9%CC%B0%F6%C3%A2_%B8%F0%B6%F5%C1%A1_240201_%281%29.png",
    "reviewCount": 537,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "곱창",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (성남대로1148번길 8 별미곱창) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1153760681",
    "name": "토부덮밥",
    "category": "덮밥",
    "address": "성남대로 1132 1층 118호",
    "lat": 37.4309457,
    "lng": 127.1298129,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1153760681",
    "imageUrl": "https://ldb-phinf.pstatic.net/20210913_29/16314991927947kku7_JPEG/rnPRi_d-L_BzCkJtWPVfuByO.jpeg.jpg",
    "reviewCount": 490,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "덮밥",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (성남대로 1132 1층 118호) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1905754473",
    "name": "다닐식당",
    "category": "일식당",
    "address": "제일로63번길 25-4 1층 다닐식당",
    "lat": 37.4319694,
    "lng": 127.1329273,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1905754473",
    "imageUrl": "https://naverbooking-phinf.pstatic.net/20260411_54/1775895224176HWwn6_JPEG/image.jpg",
    "reviewCount": 380,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "일식당",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (제일로63번길 25-4 1층 다닐식당) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1243825116",
    "name": "햇쌀",
    "category": "베트남음식",
    "address": "광명로42번길 12 1층일부호",
    "lat": 37.4328366,
    "lng": 127.1339657,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1243825116",
    "imageUrl": "https://ldb-phinf.pstatic.net/20241227_230/1735287106141ULnka_JPEG/1000015134.jpg",
    "reviewCount": 1,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "베트남음식",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (광명로42번길 12 1층일부호) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-33305834",
    "name": "등갈비달인 모란 본점",
    "category": "육류",
    "address": "제일로35번길 52 1층",
    "lat": 37.4324382,
    "lng": 127.1315501,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/33305834",
    "imageUrl": "https://ldb-phinf.pstatic.net/20220428_51/1651134352829L02GA_JPEG/KakaoTalk_20220428_172447859_01.jpg",
    "reviewCount": 8,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "육류",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (제일로35번길 52 1층) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-1528847751",
    "name": "삼시세끼쭈꾸미 본점",
    "category": "주꾸미요리",
    "address": "성남대로1130번길 9 102호 삼시세끼쭈꾸미 모란점",
    "lat": 37.4307528,
    "lng": 127.1305402,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1528847751",
    "imageUrl": "https://ldb-phinf.pstatic.net/20221222_137/1671696645899UIEGF_JPEG/1671696560571.jpg",
    "reviewCount": 2,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "주꾸미요리",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (성남대로1130번길 9 102호 삼시세끼쭈꾸미 모란점) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-38287163",
    "name": "맛찬들왕소금구이 모란점",
    "category": "육류",
    "address": "둔촌대로101번길 16-7 비전빌딩 1층 맛찬들왕소금구이",
    "lat": 37.4312327,
    "lng": 127.1304417,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/38287163",
    "imageUrl": "https://ldb-phinf.pstatic.net/20220927_43/16642463649592T8DS_JPEG/1.jpg",
    "reviewCount": 3,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "육류",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (둔촌대로101번길 16-7 비전빌딩 1층 맛찬들왕소금구이) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "scraped-2052034035",
    "name": "호르몬치치 모란점",
    "category": "육류",
    "address": "둔촌대로101번길 26 2층",
    "lat": 37.4319299,
    "lng": 127.1301123,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/2052034035",
    "imageUrl": "https://ldb-phinf.pstatic.net/20260928_97/17905868495482Eho0_JPEG/KakaoTalk_20260409_143109446_28.jpg",
    "reviewCount": 641,
    "budgetFriendly": true,
    "avgPrice": null,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "육류",
      "네이버스크랩",
      "현장확인필요"
    ],
    "description": "네이버 지도 등록 기준 정보입니다. (둔촌대로101번길 26 2층) 실제 매장 방문 시 메뉴/가격 확인이 필요합니다.",
    "menus": [],
    "updatedAt": "2026-10-30",
    "region": "moran"
  },
  {
    "id": "yatap-1",
    "region": "yatap",
    "name": "원두막한식뷔페",
    "category": "한식",
    "address": "경기 성남시 분당구 장미로48번길 14 엔즈빌오피스텔 2층",
    "lat": 37.412533,
    "lng": 127.12579,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/search/원두막한식뷔페%20야탑",
    "budgetFriendly": true,
    "avgPrice": 8000,
    "rating": 4.6,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "한식뷔페",
      "무한리필",
      "야탑역4번출구",
      "가성비최고"
    ],
    "description": "야탑역 4번 출구 인근 엔즈빌오피스텔 2층! 매일 바뀌는 국과 반찬, 쌈 채소를 8,000원에 즐기는 한식뷔페.",
    "menus": [
      {
        "id": "m-yt-1-1",
        "name": "점심 한식뷔페 (대인)",
        "price": 8000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-2",
    "region": "yatap",
    "name": "옹기종기한식뷔페",
    "category": "한식",
    "address": "경기 성남시 분당구 장미로 48 노블리치오피스텔 B동 3층",
    "lat": 37.41305,
    "lng": 127.12595,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/search/옹기종기한식뷔페%20야탑",
    "budgetFriendly": true,
    "avgPrice": 9000,
    "rating": 4.5,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "한식뷔페",
      "백반",
      "야탑역4번출구"
    ],
    "description": "야탑역 노블리치 오피스텔 B동 3층에 위치한 깔끔한 직장인 점심 한식뷔페.",
    "menus": [
      {
        "id": "m-yt-2-1",
        "name": "한식뷔페 점심",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-3",
    "region": "yatap",
    "name": "전주밥상",
    "category": "한식",
    "address": "경기 성남시 분당구 매화로 54",
    "lat": 37.41165,
    "lng": 127.1345,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/search/전주밥상%20야탑",
    "budgetFriendly": true,
    "avgPrice": 8000,
    "rating": 4.5,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "백반",
      "집밥",
      "매화로",
      "혼밥추천"
    ],
    "description": "야탑 매화로 라인의 집밥 같은 손맛 가득한 반찬과 찌개가 나오는 가성비 백반집.",
    "menus": [
      {
        "id": "m-yt-3-1",
        "name": "점심 백반",
        "price": 8000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-4",
    "region": "yatap",
    "name": "제육발견",
    "category": "한식",
    "address": "경기 성남시 분당구 야탑로161번길 15",
    "lat": 37.41055,
    "lng": 127.1367,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/search/제육발견%20야탑",
    "budgetFriendly": true,
    "avgPrice": 7900,
    "rating": 4.5,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "제육덮밥",
      "가성비",
      "매콤한맛"
    ],
    "description": "매콤하고 든든한 제육덮밥을 7,900원대 가성비 가격으로 즐길 수 있는 제육 전문 식당.",
    "menus": [
      {
        "id": "m-yt-4-1",
        "name": "제육덮밥",
        "price": 7900,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-5",
    "region": "yatap",
    "name": "신사골감자탕 야탑점",
    "category": "국밥",
    "address": "경기 성남시 분당구 야탑로105번길 11",
    "lat": 37.410353,
    "lng": 127.130637,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/search/신사골감자탕%20야탑",
    "budgetFriendly": true,
    "avgPrice": 8000,
    "rating": 4.6,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "뼈해장국",
      "황태해장국",
      "국밥",
      "해장"
    ],
    "description": "뜨끈한 사골 육수에 푸짐한 뼈다귀가 들어간 뼈해장국(8,500원대) 가성비 해장국집.",
    "menus": [
      {
        "id": "m-yt-5-1",
        "name": "사골 뼈해장국",
        "price": 8500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-5-2",
        "name": "황태 해장국",
        "price": 7500,
        "isRecommended": false,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-6",
    "region": "yatap",
    "name": "전주현대옥 야탑점",
    "category": "국밥",
    "address": "경기 성남시 분당구 장미로48번길 14 엔즈빌오피스텔 1층",
    "lat": 37.41248,
    "lng": 127.12585,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/search/전주현대옥%20야탑",
    "budgetFriendly": true,
    "avgPrice": 9000,
    "rating": 4.5,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "콩나물국밥",
      "해장",
      "점심회전율빠름"
    ],
    "description": "깔끔한 전주식 콩나물국밥을 남부시장식/끓이는식 취향에 맞게 선택할 수 있는 국밥집.",
    "menus": [
      {
        "id": "m-yt-6-1",
        "name": "전주남부시장식 콩나물국밥",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-6-2",
        "name": "전주끓이는식 콩나물국밥",
        "price": 9000,
        "isRecommended": false,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-7",
    "region": "yatap",
    "name": "큰집멸치국수 야탑점",
    "category": "분식",
    "address": "경기 성남시 분당구 장미로 42 야탑리더스 1층 123호",
    "lat": 37.41348,
    "lng": 127.12551,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/search/큰집멸치국수%20야탑",
    "budgetFriendly": true,
    "avgPrice": 6500,
    "rating": 4.5,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "멸치국수",
      "수제비",
      "칼제비",
      "가성비"
    ],
    "description": "야탑역 4번 출구 인근! 진한 멸치육수 국수와 수제비, 칼제비를 6,000원대에 즐기는 맛집.",
    "menus": [
      {
        "id": "m-yt-7-1",
        "name": "멸치국수",
        "price": 6000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-7-2",
        "name": "수제비",
        "price": 7000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-7-3",
        "name": "칼제비",
        "price": 7500,
        "isRecommended": false,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-8",
    "region": "yatap",
    "name": "밀숲 야탑점",
    "category": "분식",
    "address": "경기 성남시 분당구 야탑로75번길 9 금호프라자 112호",
    "lat": 37.41145,
    "lng": 127.1268,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/search/밀숲%20야탑",
    "budgetFriendly": true,
    "avgPrice": 7000,
    "rating": 4.6,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "사골칼국수",
      "초저가",
      "혼밥추천",
      "야탑역3번출구"
    ],
    "description": "담백한 사골 육수 기반의 칼국수를 합리적인 가격으로 빠르게 즐길 수 있는 야탑 가성비 명소.",
    "menus": [
      {
        "id": "m-yt-8-1",
        "name": "사골 칼국수",
        "price": 6500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-8-2",
        "name": "칼만두국",
        "price": 8000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-9",
    "region": "yatap",
    "name": "샬롬돈까스 야탑본점",
    "category": "한식",
    "address": "경기 성남시 분당구 야탑로161번길 8-4",
    "lat": 37.410305,
    "lng": 127.136941,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/search/샬롬돈까스%20야탑",
    "budgetFriendly": true,
    "avgPrice": 9000,
    "rating": 4.7,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "수제돈까스",
      "등심돈까스",
      "야탑맛집"
    ],
    "description": "두툼하고 바삭한 수제 등심돈까스로 야탑 직장인들에게 꾸준한 사랑을 받는 돈까스 전문점.",
    "menus": [
      {
        "id": "m-yt-9-1",
        "name": "수제 등심돈까스",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-10",
    "region": "yatap",
    "name": "짱가네 야탑본점",
    "category": "한식",
    "address": "경기 성남시 분당구 야탑로69번길 22-4",
    "lat": 37.4122,
    "lng": 127.1262,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/search/짱가네%20야탑",
    "budgetFriendly": true,
    "avgPrice": 8500,
    "rating": 4.6,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "매콤돈까스",
      "칡불냉면",
      "야탑역3번출구",
      "줄서는맛집"
    ],
    "description": "야탑역 3번 출구 인근 대표 줄서는 맛집! 시원한 칡냉면과 바삭한 매콤돈까스 조합이 일품.",
    "menus": [
      {
        "id": "m-yt-10-1",
        "name": "칡 물냉면 / 비빔냉면",
        "price": 8000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-10-2",
        "name": "매운 돈까스",
        "price": 11000,
        "isRecommended": false,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-11",
    "region": "yatap",
    "name": "야탑김밥",
    "category": "분식",
    "address": "경기 성남시 분당구 장미로 42 관보빌딩 1층",
    "lat": 37.413445,
    "lng": 127.1255,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/search/야탑김밥",
    "budgetFriendly": true,
    "avgPrice": 5800,
    "rating": 4.7,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "뚱뚱이김밥",
      "참치김밥",
      "쫄면",
      "포장추천"
    ],
    "description": "NC백화점 뒤편 장미로 명물! 속이 꽉 찬 뚱뚱이 김밥과 쫄면, 순두부찌개 등 가성비 분식.",
    "menus": [
      {
        "id": "m-yt-11-1",
        "name": "원조김밥",
        "price": 4000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-11-2",
        "name": "참치김밥",
        "price": 5000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-11-3",
        "name": "쫄면",
        "price": 7500,
        "isRecommended": false,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-11-4",
        "name": "순두부찌개",
        "price": 8500,
        "isRecommended": false,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-12",
    "region": "yatap",
    "name": "신전떡볶이 야탑점",
    "category": "분식",
    "address": "경기 성남시 분당구 매화로 56",
    "lat": 37.4118,
    "lng": 127.1348,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/search/신전떡볶이%20야탑",
    "budgetFriendly": true,
    "avgPrice": 5300,
    "rating": 4.5,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "매운떡볶이",
      "치즈떡볶이",
      "컵밥",
      "매화로"
    ],
    "description": "매화로 라인! 매콤한 떡볶이와 스팸마요 컵밥 조합을 9,000원 이하로 든든하게 해결 가능.",
    "menus": [
      {
        "id": "m-yt-12-1",
        "name": "신전 떡볶이 (순/중/매)",
        "price": 4500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-12-2",
        "name": "치즈 떡볶이",
        "price": 6500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-12-3",
        "name": "스팸마요 컵밥",
        "price": 5000,
        "isRecommended": false,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-13",
    "region": "yatap",
    "name": "참진짜장짬뽕 야탑점",
    "category": "중식",
    "address": "경기 성남시 분당구 야탑로75번길 15 세화2001빌딩 101호",
    "lat": 37.411159,
    "lng": 127.12681,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/search/참진짜장짬뽕%20야탑",
    "budgetFriendly": true,
    "avgPrice": 8000,
    "rating": 4.6,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "짜장면",
      "곱빼기무료",
      "짬뽕",
      "야탑역3번출구"
    ],
    "description": "야탑역 3번 출구 인근! 짜장면 7,000원, 짬뽕 9,000원에 곱빼기 추가금이 무료인 대혜자 중식당.",
    "menus": [
      {
        "id": "m-yt-13-1",
        "name": "짜장면 (곱빼기 무료)",
        "price": 7000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-13-2",
        "name": "해물짬뽕 (곱빼기 무료)",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-14",
    "region": "yatap",
    "name": "야탑반점",
    "category": "중식",
    "address": "경기 성남시 분당구 매화로47번길 7 1층",
    "lat": 37.4116884,
    "lng": 127.1332477,
    "phone": "031-781-5882",
    "naverMapUrl": "https://map.naver.com/p/entry/place/2044341873",
    "budgetFriendly": true,
    "avgPrice": 8250,
    "rating": 4.5,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "짜장면",
      "해물짬뽕",
      "공깃밥무료",
      "매화로"
    ],
    "description": "야탑역 1번 출구 도보 7분! 식사 주문 시 공깃밥을 무료 제공하는 인심 좋은 로컬 중식당.",
    "menus": [
      {
        "id": "m-yt-14-1",
        "name": "짜장면",
        "price": 7500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-14-2",
        "name": "해물짬뽕",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-15",
    "region": "yatap",
    "name": "홍콩반점0410 분당야탑점",
    "category": "중식",
    "address": "경기 성남시 분당구 야탑로69번길 3 강남프라자 2층",
    "lat": 37.4112,
    "lng": 127.12635,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/search/홍콩반점0410%20분당야탑점",
    "budgetFriendly": true,
    "avgPrice": 7150,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "짜장면",
      "짬뽕",
      "중식",
      "야탑먹자골목"
    ],
    "description": "야탑역 먹자골목 초입 강남프라자 2층! 짜장면 6,500원, 짬뽕 7,800원의 갓성비 중식.",
    "menus": [
      {
        "id": "m-yt-15-1",
        "name": "짜장면",
        "price": 6500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-15-2",
        "name": "짬뽕",
        "price": 7800,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-16",
    "region": "yatap",
    "name": "역전우동0410 야탑역점",
    "category": "일식",
    "address": "경기 성남시 분당구 성남대로925번길 11 1층 108호",
    "lat": 37.412028,
    "lng": 127.127348,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/search/역전우동0410%20야탑역점",
    "budgetFriendly": true,
    "avgPrice": 6800,
    "rating": 4.5,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "우동",
      "냉모밀",
      "치킨마요덮밥",
      "혼밥추천"
    ],
    "description": "야탑역 바로 앞 혼밥 성지! 옛날우동부터 냉모밀, 매콤치킨마요덮밥까지 대부분 8천원 이하.",
    "menus": [
      {
        "id": "m-yt-16-1",
        "name": "옛날우동",
        "price": 5500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-16-2",
        "name": "냉모밀",
        "price": 7500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-16-3",
        "name": "매콤치킨마요덮밥",
        "price": 8000,
        "isRecommended": false,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-17",
    "region": "yatap",
    "name": "라라멘",
    "category": "일식",
    "address": "경기 성남시 중원구 성남대로997번길 51-14 1층",
    "lat": 37.41706,
    "lng": 127.12574,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/search/라라멘%20성남",
    "budgetFriendly": true,
    "avgPrice": 8750,
    "rating": 4.6,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "일본라멘",
      "돈코츠라멘",
      "카라미소라멘",
      "야탑생활권"
    ],
    "description": "15시간 이상 우려낸 진한 돈코츠 육수 라멘을 8,500원~9,000원대 가성비로 즐길 수 있는 라멘집.",
    "menus": [
      {
        "id": "m-yt-17-1",
        "name": "돈코츠라멘",
        "price": 8500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-17-2",
        "name": "카라미소라멘 (매운맛)",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-18",
    "region": "yatap",
    "name": "맘스터치 야탑1호점",
    "category": "패스트푸드",
    "address": "경기 성남시 분당구 벌말로40번길 3 성산빌딩",
    "lat": 37.411574,
    "lng": 127.138568,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/search/맘스터치%20야탑",
    "budgetFriendly": true,
    "avgPrice": 6350,
    "rating": 4.5,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "싸이버거",
      "치킨버거",
      "벌말로"
    ],
    "description": "두툼한 닭다리살 패티의 싸이버거 세트 7,500원대로 든든하게 한 끼 해결 가능한 버거 맛집.",
    "menus": [
      {
        "id": "m-yt-18-1",
        "name": "싸이버거 세트",
        "price": 7500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-18-2",
        "name": "싸이버거 단품",
        "price": 5200,
        "isRecommended": false,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-19",
    "region": "yatap",
    "name": "써브웨이 성남터미널점",
    "category": "패스트푸드",
    "address": "경기 성남시 분당구 성남대로925번길 16 1층",
    "lat": 37.4146,
    "lng": 127.124,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/search/써브웨이%20성남터미널점",
    "budgetFriendly": true,
    "avgPrice": 8200,
    "rating": 4.5,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "샌드위치",
      "에그마요",
      "테마폴리스",
      "야탑역"
    ],
    "description": "성남종합버스터미널(테마폴리스) 1층! 15cm 에그마요·비엠티 등 가볍고 건강한 점심 샌드위치.",
    "menus": [
      {
        "id": "m-yt-19-1",
        "name": "에그마요 (15cm)",
        "price": 7200,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-19-2",
        "name": "이탈리안 비엠티 (15cm)",
        "price": 8500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-19-3",
        "name": "로티세리 바비큐 치킨 (15cm)",
        "price": 9000,
        "isRecommended": false,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-20",
    "region": "yatap",
    "name": "롯데리아 야탑역점",
    "category": "패스트푸드",
    "address": "경기 성남시 분당구 성남대로925번길 16 테마폴리스",
    "lat": 37.4144,
    "lng": 127.1243,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/search/롯데리아%20야탑역점",
    "budgetFriendly": true,
    "avgPrice": 6700,
    "rating": 4.3,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": true,
    "tags": [
      "버거",
      "착한점심",
      "테마폴리스",
      "야탑역"
    ],
    "description": "야탑역 테마폴리스 내 위치! 데리·불고기·새우버거 세트 등 가성비 빠른 점심.",
    "menus": [
      {
        "id": "m-yt-20-1",
        "name": "데리버거 세트",
        "price": 5800,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-20-2",
        "name": "불고기버거 세트",
        "price": 7100,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-20-3",
        "name": "새우버거 세트",
        "price": 7100,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-21",
    "region": "yatap",
    "name": "인더비엣 야탑직영점",
    "category": "기타",
    "address": "경기 성남시 분당구 성남대로926번길 6 야탑 대덕프라자 2층 207호, 208호",
    "lat": 37.4120006,
    "lng": 127.1297342,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1211744208",
    "budgetFriendly": true,
    "avgPrice": 9500,
    "rating": 4.5,
    "isTopPick": true,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "쌀국수",
      "면추가무료",
      "1만원이하",
      "야탑역1번출구"
    ],
    "description": "야탑역 1번 출구 대덕프라자 2층! 진한 육수의 소고기 양지차돌 쌀국수를 9,500원(면 추가 무료)에 즐길 수 있는 곳.",
    "menus": [
      {
        "id": "m-yt-21-1",
        "name": "소고기 양지차돌 쌀국수",
        "price": 9500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-22",
    "region": "yatap",
    "name": "백소정 야탑역점",
    "category": "일식",
    "address": "경기 성남시 분당구 야탑로75번길 15 101-2호, 104호",
    "lat": 37.4112471,
    "lng": 127.126765,
    "phone": "031-8039-7788",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1352205297",
    "budgetFriendly": true,
    "avgPrice": 9400,
    "rating": 4.5,
    "isTopPick": true,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "소바",
      "카레",
      "1만원이하",
      "혼밥추천"
    ],
    "description": "깔끔한 일식 한상! 키소카레(8,900원)와 냉소바/자루소바(9,900원)를 1만원 이하로 즐길 수 있습니다.",
    "menus": [
      {
        "id": "m-yt-22-1",
        "name": "키소카레",
        "price": 8900,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-22-2",
        "name": "냉소바 / 자루소바",
        "price": 9900,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-22-3",
        "name": "로스카츠",
        "price": 11500,
        "isRecommended": false,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-23",
    "region": "yatap",
    "name": "코이라멘 야탑점",
    "category": "일식",
    "address": "경기 성남시 분당구 야탑로69번길 18 1층 104호",
    "lat": 37.4116441,
    "lng": 127.1266847,
    "phone": "031-781-3339",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1107450329",
    "budgetFriendly": true,
    "avgPrice": 9750,
    "rating": 4.5,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "차슈덮밥",
      "냉소바",
      "1만원이하",
      "혼밥"
    ],
    "description": "야탑 먹자골목 인기 일식점! 들기름냉소바(9,500원)와 차슈덮밥(10,000원)이 1만원 예산에 딱 맞습니다.",
    "menus": [
      {
        "id": "m-yt-23-1",
        "name": "들기름냉소바 / 냉모밀",
        "price": 9500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-23-2",
        "name": "차슈덮밥",
        "price": 10000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-23-3",
        "name": "돈코츠라멘 (오리지날)",
        "price": 10500,
        "isRecommended": false,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-24",
    "region": "yatap",
    "name": "모노끼 야탑본점",
    "category": "일식",
    "address": "경기 성남시 분당구 야탑로69번길 24-6",
    "lat": 37.4117586,
    "lng": 127.1273019,
    "phone": "031-702-2929",
    "naverMapUrl": "https://map.naver.com/p/entry/place/35722234",
    "budgetFriendly": true,
    "avgPrice": 8250,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "냉모밀",
      "우동",
      "야탑터줏대감",
      "1만원이하"
    ],
    "description": "야탑 터줏대감 돈까스·모밀 전문점! 유부우동(7,500원)과 냉모밀/판모밀(9,000원)을 1만원 이하로 즐길 수 있습니다.",
    "menus": [
      {
        "id": "m-yt-24-1",
        "name": "유부우동",
        "price": 7500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-24-2",
        "name": "냉모밀 / 판모밀",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-24-3",
        "name": "로스까스",
        "price": 12000,
        "isRecommended": false,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-25",
    "region": "yatap",
    "name": "담소소사골순대육개장 야탑점",
    "category": "국밥",
    "address": "경기 성남시 분당구 야탑로69번길 24-6 두만프라자",
    "lat": 37.4117551,
    "lng": 127.127387,
    "phone": "031-703-1821",
    "naverMapUrl": "https://map.naver.com/p/entry/place/33068086",
    "budgetFriendly": true,
    "avgPrice": 9500,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "소사골순대국",
      "국밥",
      "1만원이하",
      "든든한한끼"
    ],
    "description": "소사골 육수로 깔끔하고 깊은 국물을 내는 순대국 전문점! 우순대국·일품순대국을 9,500원대에 맛볼 수 있습니다.",
    "menus": [
      {
        "id": "m-yt-25-1",
        "name": "우(牛)순대국 (소사골)",
        "price": 9500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-25-2",
        "name": "일품순대국 (소사골)",
        "price": 9500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-25-3",
        "name": "담소 육개장",
        "price": 10500,
        "isRecommended": false,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-26",
    "region": "yatap",
    "name": "야탑1번순대국",
    "category": "국밥",
    "address": "경기 성남시 분당구 장미로100번길 15-12 1층",
    "lat": 37.4122093,
    "lng": 127.1324985,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1754291606",
    "budgetFriendly": true,
    "avgPrice": 8000,
    "rating": 4.4,
    "isTopPick": true,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "순대국",
      "8천원",
      "1만원이하",
      "가성비국밥"
    ],
    "description": "맛고을 공영주차장 앞 가성비 순대국 맛집! 잡내 없이 진한 순대국이 8,000원.",
    "menus": [
      {
        "id": "m-yt-26-1",
        "name": "순대국",
        "price": 8000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-27",
    "region": "yatap",
    "name": "장수본가해장국 야탑점",
    "category": "국밥",
    "address": "경기 성남시 분당구 야탑로69번길 18 동아프라자 106, 107호",
    "lat": 37.4115078,
    "lng": 127.1266982,
    "phone": "031-781-0321",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1132668331",
    "budgetFriendly": true,
    "avgPrice": 10000,
    "rating": 4.3,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "차돌순두부",
      "해장국",
      "1만원이하",
      "야탑먹자골목"
    ],
    "description": "동아프라자 1층 해장국 전문점! 차돌박이순두부 10,000원으로 든든한 점심 한 끼 해결 가능.",
    "menus": [
      {
        "id": "m-yt-27-1",
        "name": "차돌박이순두부",
        "price": 10000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-27-2",
        "name": "양선지해장국",
        "price": 11000,
        "isRecommended": false,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-28",
    "region": "yatap",
    "name": "왕노가",
    "category": "한식",
    "address": "경기 성남시 분당구 장미로100번길 20 1층",
    "lat": 37.4120947,
    "lng": 127.1316035,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/36973883",
    "budgetFriendly": true,
    "avgPrice": 8000,
    "rating": 4.4,
    "isTopPick": true,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "제육쌈밥",
      "무한리필",
      "가성비끝판왕",
      "1만원이하"
    ],
    "description": "평일 점심 제육쌈밥 무한리필 1인 8,000원(2인 이상 주문)! 야탑 직장인 가성비 점심 성지.",
    "menus": [
      {
        "id": "m-yt-28-1",
        "name": "평일 점심 제육쌈밥 무한리필 (2인 이상)",
        "price": 8000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-29",
    "region": "yatap",
    "name": "만복식탁",
    "category": "한식",
    "address": "경기 성남시 분당구 장미로48번길 14",
    "lat": 37.4124835,
    "lng": 127.1256667,
    "phone": "031-707-9435",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1674997525",
    "budgetFriendly": true,
    "avgPrice": 7500,
    "rating": 4.4,
    "isTopPick": true,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "집밥백반",
      "순두부찌개",
      "제육볶음",
      "혼밥환영"
    ],
    "description": "엔즈빌 라인 정갈한 집밥 스타일 한식! 얼큰순두부찌개(7,000원)와 제육볶음(8,000원)에 나물 반찬이 일품.",
    "menus": [
      {
        "id": "m-yt-29-1",
        "name": "얼큰순두부찌개",
        "price": 7000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-29-2",
        "name": "제육볶음",
        "price": 8000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-30",
    "region": "yatap",
    "name": "싸움의고수 익스프레스 분당야탑점",
    "category": "한식",
    "address": "경기 성남시 분당구 매화로 38 1층 102호",
    "lat": 37.4109329,
    "lng": 127.1341744,
    "phone": "031-701-4634",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1341549818",
    "budgetFriendly": true,
    "avgPrice": 9200,
    "rating": 4.3,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "1인보쌈",
      "혼밥전문",
      "1만원이하",
      "매화로"
    ],
    "description": "눈치 보지 않고 혼자 즐기는 1인 보쌈 정식! S·M 사이즈 모두 1만원 이하로 든든하게 해결 가능.",
    "menus": [
      {
        "id": "m-yt-30-1",
        "name": "1인 보쌈 (S)",
        "price": 8500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-30-2",
        "name": "1인 보쌈 (M)",
        "price": 9900,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-31",
    "region": "yatap",
    "name": "카레공방 야탑점",
    "category": "일식",
    "address": "경기 성남시 분당구 야탑로69번길 8 한주코아 1층",
    "lat": 37.41053,
    "lng": 127.126953,
    "phone": "031-707-9304",
    "naverMapUrl": "https://map.naver.com/p/entry/place/13284704",
    "budgetFriendly": true,
    "avgPrice": 8500,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "일본식카레",
      "카레리필",
      "1만원이하",
      "혼밥"
    ],
    "description": "한주코아 1층 일본식 카레 전문점! 공방카레 기본(8,500원) 주문 시 카레 소스 리필 가능.",
    "menus": [
      {
        "id": "m-yt-31-1",
        "name": "공방카레 (기본)",
        "price": 8500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-31-2",
        "name": "버섯공방카레",
        "price": 10500,
        "isRecommended": false,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-31-3",
        "name": "수제 돈까스카레",
        "price": 12000,
        "isRecommended": false,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-32",
    "region": "yatap",
    "name": "김가네 야탑역점",
    "category": "분식",
    "address": "경기 성남시 분당구 성남대로925번길 37 한승베네피아오피스텔",
    "lat": 37.412205,
    "lng": 127.124577,
    "phone": "031-781-5004",
    "naverMapUrl": "https://map.naver.com/p/entry/place/11761033",
    "budgetFriendly": true,
    "avgPrice": 7600,
    "rating": 4.2,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "김밥",
      "라볶이",
      "우동",
      "1만원이하"
    ],
    "description": "한승베네피아오피스텔 1층! 김가네김밥·라볶이부터 왕새우튀김우동(10,000원)까지 전천후 분식 점심.",
    "menus": [
      {
        "id": "m-yt-32-1",
        "name": "김가네김밥",
        "price": 5500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-32-2",
        "name": "참치마요김밥",
        "price": 6500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-32-3",
        "name": "라볶이",
        "price": 8500,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-32-4",
        "name": "왕새우튀김우동",
        "price": 10000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-33",
    "region": "yatap",
    "name": "역전국수 야탑터미널점",
    "category": "분식",
    "address": "경기 성남시 분당구 성남대로925번길 16",
    "lat": 37.4131098,
    "lng": 127.1273427,
    "phone": "031-703-0308",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1369343782",
    "budgetFriendly": true,
    "avgPrice": 6000,
    "rating": 4.2,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "멸치국수",
      "비빔밥",
      "테마폴리스",
      "초스피드"
    ],
    "description": "성남종합버스터미널(테마폴리스) 내 초스피드 가성비 국수·비빔밥! 6,000원대로 빠르고 가볍게 한 끼.",
    "menus": [
      {
        "id": "m-yt-33-1",
        "name": "멸치국수",
        "price": 6000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-33-2",
        "name": "비빔국수",
        "price": 6000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      },
      {
        "id": "m-yt-33-3",
        "name": "야채비빔밥",
        "price": 6000,
        "isRecommended": true,
        "updatedDate": "2026-12-10"
      }
    ],
    "updatedAt": "2026-12-10"
  },
  {
    "id": "yatap-34",
    "region": "yatap",
    "name": "샬롬돈까스 야탑직영3호점",
    "category": "한식",
    "address": "경기 성남시 분당구 벌말로40번길 5-1 야탑조합상가",
    "lat": 37.4114996,
    "lng": 127.1387196,
    "phone": "031-702-6348",
    "naverMapUrl": "https://map.naver.com/p/entry/place/21166222",
    "budgetFriendly": true,
    "avgPrice": 9750,
    "rating": 4.5,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "수제돈까스",
      "벌말로40번길",
      "야탑조합상가",
      "1만원이하"
    ],
    "description": "벌말로40번길 4-1 바로 맞은편 야탑조합상가 1층! 돈가스 9,000원부터 매운·치즈·소시지돈가스(10,000원)까지 초근접 돈가스집.",
    "menus": [
      {
        "id": "m-yt-34-1",
        "name": "돈가스",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-34-2",
        "name": "매운돈가스",
        "price": 10000,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-34-3",
        "name": "체다치즈돈가스",
        "price": 10000,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-34-4",
        "name": "소시지돈가스",
        "price": 10000,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      }
    ],
    "updatedAt": "2026-12-11"
  },
  {
    "id": "yatap-35",
    "region": "yatap",
    "name": "후라이보스 야탑직영점",
    "category": "분식",
    "address": "경기 성남시 분당구 벌말로 37 1층 6호",
    "lat": 37.411394,
    "lng": 127.1381406,
    "phone": "031-707-3982",
    "naverMapUrl": "https://map.naver.com/p/entry/place/2066947652",
    "budgetFriendly": true,
    "avgPrice": 5400,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "떡볶이",
      "꼬마김밥",
      "우동",
      "벌말로초근접"
    ],
    "description": "벌말로40번길 도보 1분 거리 종합분식점! 떡볶이(4,500원)·꼬마김밥(3,500원)·꼬치어묵우동·꿔바로우(7,000원) 등 가성비 분식.",
    "menus": [
      {
        "id": "m-yt-35-1",
        "name": "보스떡볶이",
        "price": 4500,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-35-2",
        "name": "꼬마김밥 (4pcs)",
        "price": 3500,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-35-3",
        "name": "순대 (+내장)",
        "price": 5000,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-35-4",
        "name": "꼬치어묵우동",
        "price": 7000,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-35-5",
        "name": "숙성 돈등심꿔바로우 (중)",
        "price": 7000,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      }
    ],
    "updatedAt": "2026-12-11"
  },
  {
    "id": "yatap-36",
    "region": "yatap",
    "name": "스텔라떡볶이 경기분당야탑점",
    "category": "분식",
    "address": "경기 성남시 분당구 벌말로 41 1층 107호",
    "lat": 37.4116811,
    "lng": 127.1382137,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/2034672986",
    "budgetFriendly": true,
    "avgPrice": 7900,
    "rating": 4.3,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "스텔라떡볶이",
      "벌말로41",
      "분식",
      "간편점심"
    ],
    "description": "성원프라자 1층(벌말로 41) 도보 1분! 스텔라 떡볶이 7,900원으로 가볍게 즐기기 좋은 분식 매장.",
    "menus": [
      {
        "id": "m-yt-36-1",
        "name": "스텔라 떡볶이",
        "price": 7900,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      }
    ],
    "updatedAt": "2026-12-11"
  },
  {
    "id": "yatap-37",
    "region": "yatap",
    "name": "오백국수 야탑점",
    "category": "분식",
    "address": "경기 성남시 분당구 벌말로 43",
    "lat": 37.4118255,
    "lng": 127.1382095,
    "phone": "031-701-4868",
    "naverMapUrl": "https://map.naver.com/p/entry/place/36202861",
    "budgetFriendly": true,
    "avgPrice": 7600,
    "rating": 4.5,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "멸치국수",
      "칼국수",
      "수제비",
      "혼밥성지"
    ],
    "description": "대경오피스텔 1층(도보 1분)! 멸치국수 5,500원, 칼국수·수제비 7,500원~8,500원, 죽 7,000원의 직장인 단골 국수집.",
    "menus": [
      {
        "id": "m-yt-37-1",
        "name": "멸치국수",
        "price": 5500,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-37-2",
        "name": "비빔국수",
        "price": 7500,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-37-3",
        "name": "생칼국수",
        "price": 7500,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-37-4",
        "name": "얼큰칼국수",
        "price": 8000,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-37-5",
        "name": "들깨칼국수",
        "price": 8500,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-37-6",
        "name": "칼만두국",
        "price": 8500,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-37-7",
        "name": "영양닭죽",
        "price": 7000,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      }
    ],
    "updatedAt": "2026-12-11"
  },
  {
    "id": "yatap-38",
    "region": "yatap",
    "name": "한솥도시락 분당중탑점",
    "category": "한식",
    "address": "경기 성남시 분당구 벌말로 37",
    "lat": 37.4113315,
    "lng": 127.1379528,
    "phone": "",
    "naverMapUrl": "https://map.naver.com/p/entry/place/13376451",
    "budgetFriendly": true,
    "avgPrice": 5980,
    "rating": 4.3,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "도시락",
      "치킨마요",
      "가성비",
      "초근접"
    ],
    "description": "벌말로 37(도보 1분) 한솥도시락! 빅치킨마요 4,600원, 돈까스도련님 5,200원, 동백 6,700원 등 초저가 든든 도시락.",
    "menus": [
      {
        "id": "m-yt-38-1",
        "name": "빅치킨마요",
        "price": 4600,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-38-2",
        "name": "돈까스 카레",
        "price": 5100,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-38-3",
        "name": "돈까스도련님",
        "price": 5200,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-38-4",
        "name": "치킨제육",
        "price": 5500,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-38-5",
        "name": "동백",
        "price": 6700,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-38-6",
        "name": "진달래",
        "price": 8800,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      }
    ],
    "updatedAt": "2026-12-11"
  },
  {
    "id": "yatap-39",
    "region": "yatap",
    "name": "가마솥순대국",
    "category": "국밥",
    "address": "경기 성남시 분당구 벌말로 47 명지그린프라자",
    "lat": 37.4122289,
    "lng": 127.1382262,
    "phone": "031-702-6663",
    "naverMapUrl": "https://map.naver.com/p/entry/place/18488420",
    "budgetFriendly": true,
    "avgPrice": 10000,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "순대국",
      "뼈해장국",
      "벌말로47",
      "도보2분"
    ],
    "description": "명지그린프라자 1층(도보 2분)! 순대국·뼈해장국 10,000원으로 가까운 거리에서 뜨끈하게 해장 및 식사하기 좋은 곳.",
    "menus": [
      {
        "id": "m-yt-39-1",
        "name": "순대국",
        "price": 10000,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-39-2",
        "name": "뼈해장국",
        "price": 10000,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-39-3",
        "name": "김치순대국",
        "price": 11000,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-39-4",
        "name": "순대국(특)",
        "price": 12000,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      }
    ],
    "updatedAt": "2026-12-11"
  },
  {
    "id": "yatap-40",
    "region": "yatap",
    "name": "뿅의전설 야탑 본점",
    "category": "중식",
    "address": "경기 성남시 분당구 야탑로139번길 2",
    "lat": 37.4098138,
    "lng": 127.134465,
    "phone": "031-703-3062",
    "naverMapUrl": "https://map.naver.com/p/entry/place/19728310",
    "budgetFriendly": true,
    "avgPrice": 9000,
    "rating": 4.6,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "수타면",
      "손짜장",
      "해물짬뽕",
      "야탑인기맛집"
    ],
    "description": "리뷰 5,700건 이상의 야탑 대표 수타 중식 맛집(도보 6분)! 손짜장·짜장밥 9,000원, 해물짬뽕 12,000원.",
    "menus": [
      {
        "id": "m-yt-40-1",
        "name": "손짜장",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-40-2",
        "name": "짜장밥",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-40-3",
        "name": "물만두",
        "price": 5000,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-40-4",
        "name": "해물짬뽕",
        "price": 12000,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      }
    ],
    "updatedAt": "2026-12-11"
  },
  {
    "id": "yatap-41",
    "region": "yatap",
    "name": "명동칼국수 야탑점",
    "category": "한식",
    "address": "경기 성남시 분당구 장미로122번길 4 1층 명동칼국수",
    "lat": 37.4128911,
    "lng": 127.1342826,
    "phone": "031-701-5570",
    "naverMapUrl": "https://map.naver.com/p/entry/place/18487479",
    "budgetFriendly": true,
    "avgPrice": 9200,
    "rating": 4.4,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "칼국수",
      "왕만두국",
      "떡국",
      "1만원이하"
    ],
    "description": "장미로122번길(도보 6분) 칼국수·만두 전문점! 명동칼국수·왕만두국·떡국 9,000원, 얼큰 명칼국수·떡왕만두국 9,500원.",
    "menus": [
      {
        "id": "m-yt-41-1",
        "name": "명동칼국수",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-41-2",
        "name": "얼큰 명칼국수",
        "price": 9500,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-41-3",
        "name": "왕만두국",
        "price": 9000,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-41-4",
        "name": "떡왕만두국",
        "price": 9500,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-41-5",
        "name": "떡국",
        "price": 9000,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      }
    ],
    "updatedAt": "2026-12-11"
  },
  {
    "id": "yatap-42",
    "region": "yatap",
    "name": "신김밥천국",
    "category": "분식",
    "address": "경기 성남시 분당구 매화로 56",
    "lat": 37.4124453,
    "lng": 127.1341005,
    "phone": "031-709-6688",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1820574914",
    "budgetFriendly": true,
    "avgPrice": 6900,
    "rating": 4.3,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "김밥",
      "찌개",
      "덮밥",
      "가성비만능"
    ],
    "description": "매화로 56(도보 6분)! 야채김밥 4,000원부터 잔치국수·쫄면 7,000원, 김치찌개·제육덮밥·돈가스 8,000원까지 메뉴가 다양한 분식·한식집.",
    "menus": [
      {
        "id": "m-yt-42-1",
        "name": "야채김밥",
        "price": 4000,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-42-2",
        "name": "참치김밥",
        "price": 5000,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-42-3",
        "name": "라면",
        "price": 4500,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-42-4",
        "name": "잔치국수",
        "price": 7000,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-42-5",
        "name": "김치찌개",
        "price": 8000,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-42-6",
        "name": "제육덮밥",
        "price": 8000,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-42-7",
        "name": "돈가스",
        "price": 8000,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-42-8",
        "name": "뚝배기불고기",
        "price": 8500,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      }
    ],
    "updatedAt": "2026-12-11"
  },
  {
    "id": "yatap-43",
    "region": "yatap",
    "name": "나진국밥 분당야탑점",
    "category": "국밥",
    "address": "경기 성남시 분당구 매화로 56 1층 103호, 104호",
    "lat": 37.4125397,
    "lng": 127.1340962,
    "phone": "031-708-0109",
    "naverMapUrl": "https://map.naver.com/p/entry/place/1608631238",
    "budgetFriendly": true,
    "avgPrice": 10000,
    "rating": 4.5,
    "isTopPick": false,
    "verifiedByUser": false,
    "needsVerification": false,
    "tags": [
      "국밥",
      "하얀국밥",
      "황태해장국",
      "매화로56"
    ],
    "description": "매화로 56(도보 6분)! 국밥·하얀국밥·황태해장국 모두 10,000원으로 깔끔하게 즐기는 국밥 전문점.",
    "menus": [
      {
        "id": "m-yt-43-1",
        "name": "국밥",
        "price": 10000,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-43-2",
        "name": "하얀국밥",
        "price": 10000,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-43-3",
        "name": "황태해장국",
        "price": 10000,
        "isRecommended": true,
        "updatedDate": "2026-12-11"
      },
      {
        "id": "m-yt-43-4",
        "name": "특국밥",
        "price": 12000,
        "isRecommended": false,
        "updatedDate": "2026-12-11"
      }
    ],
    "updatedAt": "2026-12-11"
  }
];
