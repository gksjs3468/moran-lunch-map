export const DEFAULT_REGION = 'moran';

export const REGIONS = {
  moran: {
    id: 'moran',
    name: '모란',
    stationName: '모란역',
    fullStationName: '수도권 8호선/수인분당선 모란역',
    title: '모란 점심 로드',
    subtitle: '모란역 직장인 직접 검증 9,000원 이하 착한 점심 지도',
    badgeText: '9,000원 갓성비',
    budgetLimit: 9000,
    center: { lat: 37.432145, lng: 127.129088 },
    zoom: 16,
    mockBounds: {
      minLat: 37.4305,
      maxLat: 37.4375,
      minLng: 127.1265,
      maxLng: 127.1345,
    },
    scrapeBounds: {
      minLat: 37.425,
      maxLat: 37.442,
      minLng: 127.120,
      maxLng: 127.138,
    },
    roads: {
      vertical: { label: '성남대로', percent: 42 },
      horizontal: { label: '둔촌대로', percent: 52 },
    },
  },
  yatap: {
    id: 'yatap',
    name: '야탑',
    stationName: '야탑역',
    fullStationName: '수인분당선 야탑역',
    title: '야탑 점심 로드',
    subtitle: '야탑역 직장인 추천 10,000원 이하 가성비 점심 지도',
    badgeText: '10,000원 갓성비',
    budgetLimit: 10000,
    center: { lat: 37.41127, lng: 127.12872 },
    zoom: 15,
    mockBounds: {
      minLat: 37.4090,
      maxLat: 37.4180,
      minLng: 127.1210,
      maxLng: 127.1415,
    },
    scrapeBounds: {
      minLat: 37.405,
      maxLat: 37.420,
      minLng: 127.118,
      maxLng: 127.142,
    },
    roads: {
      vertical: { label: '성남대로', percent: 43 },
      horizontal: { label: '야탑로', percent: 68 },
    },
  },
};

export const REGION_LIST = [REGIONS.moran, REGIONS.yatap];

export function getRestaurantRegion(restaurant) {
  if (!restaurant) return DEFAULT_REGION;
  if (restaurant.region && REGIONS[restaurant.region]) {
    return restaurant.region;
  }
  const address = restaurant.address || '';
  const name = restaurant.name || '';
  if (
    address.includes('야탑') ||
    address.includes('매화로') ||
    address.includes('장미로') ||
    address.includes('벌말로') ||
    address.includes('여수동') ||
    name.includes('야탑')
  ) {
    return 'yatap';
  }
  return DEFAULT_REGION;
}

export function getRegionBudgetLimit(target) {
  if (typeof target === 'string') {
    return (REGIONS[target] || REGIONS[DEFAULT_REGION]).budgetLimit;
  }
  const regionId = getRestaurantRegion(target);
  return (REGIONS[regionId] || REGIONS[DEFAULT_REGION]).budgetLimit;
}
