import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Navigation, Sparkles, AlertCircle, RefreshCw, KeyRound, ExternalLink, Eye, EyeOff, X, Layers } from 'lucide-react';
import { storageService } from '../services/storageService';
import { REGIONS, DEFAULT_REGION } from '../data/regions';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getMercatorPixel(lat, lng, zoom) {
  const scale = 256 * Math.pow(2, zoom);
  const x = ((lng + 180) / 360) * scale;
  const clampedLat = Math.max(-85, Math.min(85, lat));
  const sinLat = Math.sin((clampedLat * Math.PI) / 180);
  const y = (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * scale;
  return { x, y };
}

/**
 * 지도상 위치가 겹치는 식당들을 하나의 대표 마커 + 추가 개수(+N) 그룹으로 묶습니다.
 */
function groupOverlappingRestaurants(restaurants, getPoint, threshold, selectedId) {
  const clusters = [];

  for (const r of restaurants) {
    if (typeof r.lat !== 'number' || typeof r.lng !== 'number') continue;
    const pt = getPoint(r);
    let matched = null;

    for (const cluster of clusters) {
      const dx = (pt.x - cluster.point.x) / 1.6;
      const dy = pt.y - cluster.point.y;
      if (Math.hypot(dx, dy) <= threshold) {
        matched = cluster;
        break;
      }
    }

    if (matched) {
      matched.items.push(r);
    } else {
      clusters.push({ point: pt, items: [r] });
    }
  }

  return clusters.map((cluster) => {
    const sorted = [...cluster.items].sort((a, b) => {
      if (a.id === selectedId) return -1;
      if (b.id === selectedId) return 1;
      const aTop = a.verifiedByUser || a.isTopPick ? 1 : 0;
      const bTop = b.verifiedByUser || b.isTopPick ? 1 : 0;
      if (aTop !== bTop) return bTop - aTop;
      const aMenus = a.menus && a.menus.length > 0 ? 1 : 0;
      const bMenus = b.menus && b.menus.length > 0 ? 1 : 0;
      return bMenus - aMenus;
    });
    return {
      representative: sorted[0],
      items: sorted,
      extraCount: sorted.length - 1,
    };
  });
}

export default function NaverMapView({
  restaurants = [],
  selectedRestaurant = null,
  onSelectRestaurant = () => {},
  budgetLimit = 9000,
  isAdmin = false,
  region = REGIONS[DEFAULT_REGION],
}) {
  const mapWrapperRef = useRef(null);
  const mapContainerRef = useRef(null);
  const naverMapInstance = useRef(null);
  const stationMarkerRef = useRef(null);
  const markersRef = useRef([]);
  const prevRegionIdRef = useRef(region.id);

  const effectiveIsAdmin = isAdmin || (typeof window !== 'undefined' && sessionStorage.getItem('moran_admin_authenticated') === 'true');
  const [clientId, setClientId] = useState(storageService.getNaverClientId());
  const [inputKey, setInputKey] = useState(clientId);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [showKeyPassword, setShowKeyPassword] = useState(false);
  const [sdkLoaded, setSdkLoaded] = useState(false);
  const [sdkError, setSdkError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  // 지도 마커 겹침 방지 필터: 'verified' (검증 점심 맛집만 깔끔하게) vs 'all' (전체)
  const [mapFilterMode, setMapFilterMode] = useState('verified');
  const [mapZoom, setMapZoom] = useState(region.zoom || 16);
  // 겹친 위치 마커 클릭 시 펼쳐지는 식당 선택 리스트
  const [overlapGroup, setOverlapGroup] = useState(null);

  // 네이버 지도 스크립트 동적 로드
  useEffect(() => {
    if (!clientId) {
      setSdkLoaded(false);
      setSdkError(false);
      return;
    }

    // 이미 존재하는 스크립트 태그가 있다면 제거 후 다시 로드
    const existingScript = document.getElementById('naver-map-script');
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement('script');
    script.id = 'naver-map-script';
    script.type = 'text/javascript';
    // NCP 최신 Maps API v3는 ncpKeyId를 표준으로 사용합니다.
    script.src = `https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${clientId}`;
    script.async = true;

    script.onload = () => {
      if (window.naver && window.naver.maps) {
        setSdkLoaded(true);
        setSdkError(false);
        setErrorMessage('');
      } else {
        setSdkError(true);
        setErrorMessage('네이버 지도 객체(window.naver.maps)가 초기화되지 않았습니다. Web 서비스 URL 등록 여부를 확인해 주세요.');
      }
    };

    script.onerror = (e) => {
      console.error('Failed to load Naver Maps SDK script:', e);
      setSdkError(true);
      setErrorMessage('네이버 지도 스크립트를 불러오지 못했습니다. NCP 콘솔에서 Dynamic Map API 선택 및 서비스 URL(http://localhost, http://localhost:5173 등)을 확인해 주세요.');
      setSdkLoaded(false);
    };

    document.head.appendChild(script);

    return () => {
      // cleanup
    };
  }, [clientId]);

  // 지도 인스턴스 초기화
  useEffect(() => {
    if (!sdkLoaded || !mapContainerRef.current || !window.naver?.maps) return;

    try {
      const mapOptions = {
        center: new window.naver.maps.LatLng(region.center.lat, region.center.lng),
        zoom: region.zoom || 16,
        zoomControl: true,
        zoomControlOptions: {
          position: window.naver.maps.Position.RIGHT_CENTER,
        },
      };

      const map = new window.naver.maps.Map(mapContainerRef.current, mapOptions);
      naverMapInstance.current = map;
      setMapZoom(map.getZoom());

      window.naver.maps.Event.addListener(map, 'zoom_changed', () => {
        setMapZoom(map.getZoom());
      });
    } catch (err) {
      console.error('Failed to init naver map', err);
      setSdkError(true);
    }
  }, [sdkLoaded]);

  // 사이드바/상세 패널 토글로 지도 컨테이너 크기가 바뀔 때 네이버 지도 크기 재계산
  // (map.setSize가 mapContainerRef에 고정 px를 설정하므로 반드시 외부 래퍼 mapWrapperRef를 관찰해야 함)
  useEffect(() => {
    if (!sdkLoaded || !mapWrapperRef.current || !mapContainerRef.current || !naverMapInstance.current || !window.naver?.maps) return;

    const map = naverMapInstance.current;
    const wrapper = mapWrapperRef.current;
    const container = mapContainerRef.current;

    const syncMapSize = () => {
      try {
        const { width, height } = wrapper.getBoundingClientRect();
        const w = Math.round(width);
        const h = Math.round(height);
        if (w > 0 && h > 0) {
          container.style.width = `${w}px`;
          container.style.height = `${h}px`;
          if (typeof map.setSize === 'function') {
            map.setSize(new window.naver.maps.Size(w, h));
          }
          if (window.naver?.maps?.Event?.trigger) {
            window.naver.maps.Event.trigger(map, 'resize');
          }
        }
      } catch {
        // ignore resize errors before map initialization settles
      }
    };

    syncMapSize();
    const rafId = requestAnimationFrame(syncMapSize);

    if (typeof ResizeObserver === 'undefined') {
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new ResizeObserver(() => {
      syncMapSize();
    });

    observer.observe(wrapper);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [sdkLoaded]);

  // 지역 변경 시 중심 좌표, 줌 및 지하철역 마커 갱신
  useEffect(() => {
    if (!sdkLoaded || !naverMapInstance.current || !window.naver?.maps) return;
    const map = naverMapInstance.current;

    if (stationMarkerRef.current) {
      stationMarkerRef.current.setMap(null);
      stationMarkerRef.current = null;
    }

    stationMarkerRef.current = new window.naver.maps.Marker({
      position: new window.naver.maps.LatLng(region.center.lat, region.center.lng),
      map: map,
      zIndex: 90000,
      icon: {
        content: `
          <div style="transform: translate(-50%, -50%); background-color: #ea580c; color: white; padding: 4px 9px; border-radius: 9999px; font-size: 11px; font-weight: 800; box-shadow: 0 4px 8px rgba(0,0,0,0.3); border: 2px solid white; display: flex; align-items: center; gap: 4px; font-family: -apple-system, BlinkMacSystemFont, 'Pretendard', sans-serif;">
            <span>🚇 ${region.stationName}</span>
          </div>
        `,
        anchor: new window.naver.maps.Point(0, 0),
      },
    });

    if (prevRegionIdRef.current !== region.id) {
      prevRegionIdRef.current = region.id;
      const nextZoom = region.zoom || 16;
      map.setCenter(new window.naver.maps.LatLng(region.center.lat, region.center.lng));
      map.setZoom(nextZoom);
      setMapZoom(nextZoom);
      setOverlapGroup(null);
    }
  }, [sdkLoaded, region]);

  // 식당 마커 렌더링
  useEffect(() => {
    if (!naverMapInstance.current || !window.naver?.maps) return;

    // 기존 마커 초기화
    markersRef.current.forEach((marker) => marker.setMap(null));
    markersRef.current = [];

    const map = naverMapInstance.current;

    // 필터 모드에 따라 표시할 식당 목록 필터링 (선택된 식당은 항상 지도에 유지)
    const targetRestaurants = mapFilterMode === 'verified'
      ? restaurants.filter((r) => (r.menus && r.menus.length > 0) || r.id === selectedRestaurant?.id)
      : restaurants;

    const groups = groupOverlappingRestaurants(
      targetRestaurants,
      (r) => getMercatorPixel(r.lat, r.lng, mapZoom),
      28,
      selectedRestaurant?.id
    );

    groups.forEach(({ representative: restaurant, items, extraCount }) => {
      const isSelected = selectedRestaurant?.id === restaurant.id;
      const isTop = restaurant.verifiedByUser || restaurant.isTopPick;
      const hasMenus = restaurant.menus && restaurant.menus.length > 0;
      const budgetMenus = hasMenus ? restaurant.menus.filter((m) => m.price <= budgetLimit) : [];
      const minPrice = budgetMenus.length > 0
        ? Math.min(...budgetMenus.map((m) => m.price))
        : (hasMenus ? Math.min(...restaurant.menus.map((m) => m.price)) : null);
      const hasBudgetMenu = budgetMenus.length > 0;
      const isStacked = extraCount > 0;

      // 선택된 식당은 최상단 zIndex 및 독보적 강조 색상
      const zIndex = isSelected ? 100000 : isStacked ? 950 : isTop ? 800 : hasMenus ? 200 : 50;

      const themeColor = isSelected
        ? '#ea580c' // 활성 오렌지
        : isTop
        ? '#1c1917' // 검증 맛집 (다크 차콜)
        : hasBudgetMenu
        ? '#059669' // 든든한 에메랄드
        : '#64748b'; // 메뉴 미등록 / 기타 (차분한 슬레이트)

      const priceBadgeHtml = minPrice !== null && isFinite(minPrice)
        ? `<span style="background: rgba(255,255,255,0.22); padding: 1px 5px; border-radius: 6px; font-size: 10px; font-weight: 800; font-family: -apple-system, BlinkMacSystemFont, 'Pretendard', sans-serif;">
            ${minPrice.toLocaleString()}원
          </span>`
        : '';

      const overlapBadgeHtml = isStacked
        ? `<span style="
            position: absolute;
            top: -8px;
            right: -8px;
            background: ${isSelected ? '#ffffff' : '#f59e0b'};
            color: ${isSelected ? '#ea580c' : '#1c1917'};
            border: 2px solid ${isSelected ? '#ea580c' : '#ffffff'};
            border-radius: 9999px;
            padding: 0 5px;
            min-width: 22px;
            height: 19px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 10px;
            font-weight: 900;
            line-height: 1;
            box-shadow: 0 2px 6px rgba(0,0,0,0.28);
            font-family: -apple-system, BlinkMacSystemFont, 'Pretendard', sans-serif;
          ">+${extraCount}</span>`
        : '';

      const stackedCardShadow = isStacked
        ? isSelected
          ? '3px 3px 0 0 rgba(255,255,255,0.95), 5px 5px 0 0 rgba(234,88,12,0.5), 0 0 0 4px rgba(234, 88, 12, 0.7), 0 4px 12px rgba(0,0,0,0.3)'
          : '3px 3px 0 0 rgba(255,255,255,0.95), 5px 5px 0 0 rgba(28,25,23,0.32)'
        : isSelected
        ? '0 0 0 4px rgba(234, 88, 12, 0.7), 0 4px 12px rgba(0,0,0,0.3)'
        : 'none';

      const safeName = escapeHtml(restaurant.name);

      // transform: translate(-50%, -100%) 로 마커 하단 뾰족침이 정확한 위/경도 좌표에 일치하도록 구현
      // 선택된 식당은 scale(1.18)과 강력한 외곽선으로 최상단에서 돋보이게 처리
      const markerContent = isSelected
        ? `
        <div style="
          position: relative;
          transform: translate(-50%, -100%) scale(1.18);
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          filter: drop-shadow(0 8px 16px rgba(234, 88, 12, 0.45));
          transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
          z-index: 100000;
          user-select: none;
        ">
          <!-- 선택된 툴팁 본체 (최상단 강조 링) -->
          <div style="
            position: relative;
            background: #ea580c;
            color: #ffffff;
            padding: 6px 11px;
            border-radius: 14px;
            font-size: 12px;
            font-weight: 800;
            border: 2.5px solid #ffffff;
            display: flex;
            align-items: center;
            gap: 5px;
            white-space: nowrap;
            font-family: -apple-system, BlinkMacSystemFont, 'Pretendard', sans-serif;
            letter-spacing: -0.2px;
            box-shadow: ${stackedCardShadow};
          ">
            <span style="font-size: 12px;">📍</span>
            <span>${safeName}</span>
            ${priceBadgeHtml}
            ${overlapBadgeHtml}
          </div>

          <!-- 꼬리침 -->
          <div style="
            width: 0;
            height: 0;
            border-left: 7px solid transparent;
            border-right: 7px solid transparent;
            border-top: 8px solid #ea580c;
            margin-top: -1px;
          "></div>

          <!-- 앵커 도트 -->
          <div style="
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: #ea580c;
            border: 2px solid #ffffff;
            box-shadow: 0 0 0 2px rgba(234, 88, 12, 0.8);
            margin-top: 1px;
          "></div>
        </div>
      `
        : !hasMenus && !isStacked && mapFilterMode === 'all'
        ? `
        <!-- 메뉴 미등록 식당은 시야를 가리지 않도록 아담한 미니 도트 핀으로 표시 -->
        <div style="
          position: relative;
          transform: translate(-50%, -100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));
          transition: transform 0.15s ease;
          user-select: none;
        " title="${safeName}">
          <div style="
            background: #64748b;
            color: #ffffff;
            padding: 3px 6px;
            border-radius: 8px;
            font-size: 10px;
            font-weight: 600;
            border: 1.5px solid #ffffff;
            white-space: nowrap;
            font-family: -apple-system, BlinkMacSystemFont, 'Pretendard', sans-serif;
            opacity: 0.85;
          ">
            <span>${safeName}</span>
          </div>
          <div style="
            width: 0;
            height: 0;
            border-left: 4px solid transparent;
            border-right: 4px solid transparent;
            border-top: 5px solid #64748b;
            margin-top: -1px;
          "></div>
          <div style="
            width: 5px;
            height: 5px;
            border-radius: 50%;
            background: #64748b;
            border: 1px solid #ffffff;
            margin-top: 1px;
          "></div>
        </div>
      `
        : `
        <div style="
          position: relative;
          transform: translate(-50%, -100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          filter: drop-shadow(0 4px 6px rgba(0,0,0,0.25));
          transition: transform 0.2s ease;
          user-select: none;
        ">
          <!-- 툴팁 본체 -->
          <div style="
            position: relative;
            background: ${themeColor};
            color: #ffffff;
            padding: 5px 9px;
            border-radius: 12px;
            font-size: 11px;
            font-weight: 700;
            border: 2px solid #ffffff;
            display: flex;
            align-items: center;
            gap: 4px;
            white-space: nowrap;
            font-family: -apple-system, BlinkMacSystemFont, 'Pretendard', sans-serif;
            letter-spacing: -0.2px;
            box-shadow: ${stackedCardShadow};
          ">
            ${isTop ? '<span style="color: #fbbf24; font-size: 11px;">⭐</span>' : restaurant.needsVerification ? '<span style="font-size: 10px; opacity: 0.9;">🔍</span>' : ''}
            <span>${safeName}</span>
            ${priceBadgeHtml}
            ${overlapBadgeHtml}
          </div>

          <!-- 위치를 정확히 가리키는 꼬리침 (화살표 팁) -->
          <div style="
            width: 0;
            height: 0;
            border-left: 6px solid transparent;
            border-right: 6px solid transparent;
            border-top: 7px solid ${themeColor};
            margin-top: -1px;
          "></div>

          <!-- 정확한 지도 좌표 앵커 도트 -->
          <div style="
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: ${themeColor};
            border: 1.5px solid #ffffff;
            box-shadow: 0 1px 3px rgba(0,0,0,0.3);
            margin-top: 1px;
          "></div>
        </div>
      `;

      const marker = new window.naver.maps.Marker({
        position: new window.naver.maps.LatLng(restaurant.lat, restaurant.lng),
        map: map,
        zIndex: zIndex, // 선택된 마커는 100,000으로 무조건 최상단 노출!
        icon: {
          content: markerContent,
          anchor: new window.naver.maps.Point(0, 0),
        },
      });

      window.naver.maps.Event.addListener(marker, 'click', () => {
        onSelectRestaurant(restaurant);
        map.panTo(new window.naver.maps.LatLng(restaurant.lat, restaurant.lng));
        if (isStacked) {
          setOverlapGroup({ regionId: region.id, filterMode: mapFilterMode, items });
        } else {
          setOverlapGroup(null);
        }
      });

      markersRef.current.push(marker);
    });
  }, [restaurants, selectedRestaurant, budgetLimit, sdkLoaded, mapFilterMode, mapZoom, region.id]);

  // 선택된 식당 위치로 지도 이동
  useEffect(() => {
    if (naverMapInstance.current && selectedRestaurant && window.naver?.maps) {
      naverMapInstance.current.panTo(
        new window.naver.maps.LatLng(selectedRestaurant.lat, selectedRestaurant.lng)
      );
    }
  }, [selectedRestaurant]);

  const handleSaveKey = () => {
    if (!inputKey.trim()) {
      alert('네이버 클라우드 플랫폼의 Client ID (ncpKeyId)를 입력해주세요.');
      return;
    }
    storageService.saveNaverClientId(inputKey.trim());
    setClientId(inputKey.trim());
    setShowKeyModal(false);
  };

  const activeOverlapGroup = (() => {
    if (!overlapGroup || overlapGroup.regionId !== region.id || overlapGroup.filterMode !== mapFilterMode) {
      return null;
    }
    const restaurantMap = new Map(restaurants.map((r) => [r.id, r]));
    const currentItems = overlapGroup.items
      .map((item) => restaurantMap.get(item.id))
      .filter(Boolean);
    if (currentItems.length <= 1) return null;
    if (selectedRestaurant && !currentItems.some((item) => item.id === selectedRestaurant.id)) {
      return null;
    }
    return currentItems;
  })();

  return (
    <div ref={mapWrapperRef} className="relative w-full min-w-0 h-full min-h-[350px] flex-1 overflow-hidden bg-stone-100 flex flex-col">
      {/* 지도 상단 오버레이 컨트롤 바 */}
      <div className="absolute top-3 left-3 right-3 z-30 flex items-center justify-between pointer-events-none">
        {/* 마커 겹침 방지 토글 칩: 추천 맛집만 깔끔하게 보기 / 전체 보기 */}
        <div className="bg-white/95 backdrop-blur-md p-1 rounded-2xl shadow-lg border border-stone-200/90 pointer-events-auto flex items-center gap-1">
          <button
            onClick={() => {
              setMapFilterMode('verified');
              setOverlapGroup(null);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              mapFilterMode === 'verified'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <span>⭐ 추천 맛집</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
              mapFilterMode === 'verified' ? 'bg-orange-700/80 text-white' : 'bg-stone-200 text-stone-700'
            }`}>
              {restaurants.filter((r) => r.menus && r.menus.length > 0).length}
            </span>
          </button>

          <button
            onClick={() => {
              setMapFilterMode('all');
              setOverlapGroup(null);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              mapFilterMode === 'all'
                ? 'bg-stone-900 text-white shadow-sm'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <span>전체 식당</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
              mapFilterMode === 'all' ? 'bg-stone-800 text-white' : 'bg-stone-200 text-stone-700'
            }`}>
              {restaurants.length}
            </span>
          </button>
        </div>

        {/* 관리자에게만 노출되는 API 설정 버튼 (일반 사용자에게는 완전 숨김) */}
        {effectiveIsAdmin && (
          <div className="pointer-events-auto flex items-center gap-1.5">
            {sdkError && (
              <button
                onClick={() => setShowKeyModal(true)}
                className="flex items-center gap-1.5 text-xs font-bold px-2.5 py-1.5 bg-rose-500 text-white rounded-xl shadow-xs transition"
                title="지도 설정 확인 (관리자 전용)"
              >
                <AlertCircle className="w-3.5 h-3.5" />
                <span>지도 설정</span>
              </button>
            )}
            <button
              onClick={() => setShowKeyModal(true)}
              className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 bg-white/95 backdrop-blur-md hover:bg-white text-stone-700 rounded-xl shadow-xs border border-stone-200 transition"
              title="네이버 지도 API 설정 (관리자 전용)"
            >
              <KeyRound className="w-3.5 h-3.5 text-stone-500" />
              <span className="hidden sm:inline">지도 API 설정</span>
            </button>
          </div>
        )}
      </div>

      {/* 겹친 위치 식당 선택 팝오버 카드 */}
      {activeOverlapGroup && (
        <div className="absolute top-16 left-3 right-3 sm:right-auto sm:w-72 z-30 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-stone-200/90 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="px-3.5 py-2.5 bg-stone-50/90 border-b border-stone-100 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-xs font-black text-stone-800">
                겹친 위치 식당 ({activeOverlapGroup.length}곳)
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOverlapGroup(null)}
              className="p-1 text-stone-400 hover:text-stone-700 rounded-lg hover:bg-stone-200/60 transition"
              title="닫기"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="max-h-56 overflow-y-auto p-1.5 space-y-1">
            {activeOverlapGroup.map((item) => {
              const isItemSelected = selectedRestaurant?.id === item.id;
              const isItemTop = item.verifiedByUser || item.isTopPick;
              const itemMenus = item.menus || [];
              const itemBudgetMenus = itemMenus.filter((m) => m.price <= budgetLimit);
              const itemMinPrice = itemBudgetMenus.length > 0
                ? Math.min(...itemBudgetMenus.map((m) => m.price))
                : (itemMenus.length > 0 ? Math.min(...itemMenus.map((m) => m.price)) : null);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectRestaurant(item)}
                  className={`w-full text-left px-2.5 py-2 rounded-xl border transition flex items-center justify-between gap-2 ${
                    isItemSelected
                      ? 'bg-orange-50 border-orange-400 shadow-xs'
                      : 'bg-white hover:bg-stone-50 border-stone-100'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1 truncate">
                      {isItemTop && <span className="text-[11px] shrink-0">⭐</span>}
                      <span className={`text-xs font-bold truncate ${isItemSelected ? 'text-orange-700' : 'text-stone-800'}`}>
                        {item.name}
                      </span>
                    </div>
                    <span className="text-[10px] text-stone-400">{item.category}</span>
                  </div>
                  <span className={`text-[11px] font-extrabold shrink-0 tabular-nums ${
                    itemMinPrice !== null ? 'text-orange-600' : 'text-stone-400 font-semibold'
                  }`}>
                    {itemMinPrice !== null ? `${itemMinPrice.toLocaleString()}원~` : '정보 없음'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 네이버 지도 컨테이너 (SDK 활성화 시) */}
      {clientId && !sdkError ? (
        <div className="relative w-full min-w-0 h-full flex-1 overflow-hidden">
          <div ref={mapContainerRef} className="absolute inset-0 w-full h-full" />
        </div>
      ) : (
        /* 네이버 API 키가 없거나 로드 전일 때 제공되는 친절한 대화형 가상 지역 지도 */
        <InteractiveMockMap
          restaurants={restaurants}
          selectedRestaurant={selectedRestaurant}
          onSelectRestaurant={onSelectRestaurant}
          onSelectOverlapGroup={(items) =>
            setOverlapGroup(items ? { regionId: region.id, filterMode: mapFilterMode, items } : null)
          }
          budgetLimit={budgetLimit}
          onOpenKeyModal={() => setShowKeyModal(true)}
          mapFilterMode={mapFilterMode}
          region={region}
        />
      )}

      {/* 네이버 지도 API Key 입력 모달 */}
      {showKeyModal && (
        <div className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 bg-green-50 rounded-xl text-green-600">
                <Navigation className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">네이버 지도 API 설정</h3>
            </div>

            <p className="text-xs text-gray-500 leading-relaxed mb-4">
              실제 고화질 네이버 지도를 표시하려면 네이버 클라우드 플랫폼(NCP)의 <b>Maps Client ID (ncpKeyId)</b>가 필요합니다.
              입력하지 않아도 내장된 <b>'{region.stationName} 인터랙티브 지도'</b>로 모든 기능을 정상적으로 사용할 수 있습니다!
            </p>

            {sdkError && errorMessage && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-red-800">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>네이버 지도 로드 실패 안내</span>
                </div>
                <p className="leading-relaxed">{errorMessage}</p>
                <div className="mt-2 pt-2 border-t border-red-100 text-[11px] text-red-600">
                  <p><b>체크리스트:</b></p>
                  <p>1. NCP 콘솔의 Application 설정에서 <b>Web Dynamic Map</b> 체크 확인</p>
                  <p>2. 서비스 URL 목록에 <b>http://localhost</b> 및 <b>{window.location.origin}</b> 등록 여부 확인</p>
                </div>
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  NCP Client ID (ncpKeyId)
                </label>
                <div className="relative">
                  <input
                    type={showKeyPassword ? "text" : "password"}
                    value={inputKey}
                    onChange={(e) => setInputKey(e.target.value)}
                    placeholder="예: l0xmghzb8h..."
                    className="w-full pl-3 pr-10 py-2.5 text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none font-mono tracking-wider"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKeyPassword(!showKeyPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    title={showKeyPassword ? "API 키 숨기기" : "API 키 보기"}
                  >
                    {showKeyPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800">
                <p className="font-semibold mb-1">💡 무료 발급 안내 (NCP 콘솔)</p>
                <ol className="list-decimal pl-4 space-y-0.5 text-[11px] text-amber-700">
                  <li>네이버 클라우드 플랫폼 콘솔 접속 (무료)</li>
                  <li>AI·NAVER API &gt; Application 등록 &gt; Web Dynamic Map 체크</li>
                  <li>서비스 URL에 <code>http://localhost:5173</code> 등록</li>
                  <li>발급된 Client ID 복사 후 여기에 입력</li>
                </ol>
                <a
                  href="https://www.ncloud.com/product/applicationService/maps"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-amber-900 underline"
                >
                  NCP 지도 서비스 바로가기 <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-5">
              <button
                type="button"
                onClick={() => setShowKeyModal(false)}
                className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl transition"
              >
                닫기 (가상지도로 계속)
              </button>
              <button
                type="button"
                onClick={handleSaveKey}
                className="px-4 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-md transition"
              >
                키 적용하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// 네이버 API 키 등록 전에도 지역 상권 공간감을 제공하는 가상 반응형 맵
function InteractiveMockMap({
  restaurants,
  selectedRestaurant,
  onSelectRestaurant,
  onSelectOverlapGroup = () => {},
  budgetLimit,
  onOpenKeyModal,
  mapFilterMode = 'verified',
  region = REGIONS[DEFAULT_REGION],
}) {
  const { minLat, maxLat, minLng, maxLng } = region.mockBounds;

  const toPercentCoords = (lat, lng) => {
    const rawX = ((lng - minLng) / (maxLng - minLng)) * 100;
    const rawY = 100 - ((lat - minLat) / (maxLat - minLat)) * 100; // 위도가 높을수록 위쪽(0%)
    return {
      x: Math.min(Math.max(rawX, 8), 92),
      y: Math.min(Math.max(rawY, 8), 92),
    };
  };

  const toPercent = (lat, lng) => {
    const { x, y } = toPercentCoords(lat, lng);
    return {
      left: `${x}%`,
      top: `${y}%`,
    };
  };

  const stationPos = toPercent(region.center.lat, region.center.lng);
  const vRoad = region.roads?.vertical?.percent ?? 42;
  const hRoad = region.roads?.horizontal?.percent ?? 52;

  // 겹침 방지 필터링 (선택된 식당은 항상 노출)
  const targetRestaurants = mapFilterMode === 'verified'
    ? restaurants.filter((r) => (r.menus && r.menus.length > 0) || r.id === selectedRestaurant?.id)
    : restaurants;

  const groupedRestaurants = groupOverlappingRestaurants(
    targetRestaurants,
    (r) => toPercentCoords(r.lat, r.lng),
    4.2,
    selectedRestaurant?.id
  );

  return (
    <div className="relative w-full h-full flex-1 overflow-hidden select-none bg-[#e8ecf2]">
      {/* 배경 그리드 및 도로망 일러스트레이션 */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#cbd5e1" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        {/* 세로 중심 대로 */}
        <line x1={`${vRoad}%`} y1="0%" x2={`${vRoad}%`} y2="100%" stroke="#cbd5e1" strokeWidth="18" />
        <line x1={`${vRoad}%`} y1="0%" x2={`${vRoad}%`} y2="100%" stroke="#ffffff" strokeWidth="10" />
        {/* 가로 중심 대로 */}
        <line x1="0%" y1={`${hRoad}%`} x2="100%" y2={`${hRoad}%`} stroke="#cbd5e1" strokeWidth="16" />
        <line x1="0%" y1={`${hRoad}%`} x2="100%" y2={`${hRoad}%`} stroke="#ffffff" strokeWidth="8" />
      </svg>

      {/* 역 중심 랜드마크 */}
      <div
        style={{ left: stationPos.left, top: stationPos.top }}
        className="absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center pointer-events-none"
      >
        <div className="w-10 h-10 rounded-full bg-amber-500 border-4 border-white shadow-xl flex items-center justify-center text-white font-extrabold text-sm animate-bounce">
          🚇
        </div>
        <div className="mt-1 px-2.5 py-1 bg-amber-900/90 text-white text-[11px] font-bold rounded-lg shadow-md whitespace-nowrap">
          {region.fullStationName}
        </div>
      </div>

      {/* 식당 마커 핀들 (위치 좌표와 툴팁 100% 일치) */}
      {groupedRestaurants.map(({ representative: restaurant, items, extraCount }) => {
        const pos = toPercent(restaurant.lat, restaurant.lng);
        const isSelected = selectedRestaurant?.id === restaurant.id;
        const isTop = restaurant.verifiedByUser || restaurant.isTopPick;
        const hasMenus = restaurant.menus && restaurant.menus.length > 0;
        const budgetMenus = hasMenus ? restaurant.menus.filter((m) => m.price <= budgetLimit) : [];
        const minPrice = budgetMenus.length > 0
          ? Math.min(...budgetMenus.map((m) => m.price))
          : (hasMenus ? Math.min(...restaurant.menus.map((m) => m.price)) : null);
        const meetsBudget = budgetMenus.length > 0;
        const isStacked = extraCount > 0;

        // 선택된 식당은 최상단 z-[9999] 및 강조 스타일 적용
        const zIndexClass = isSelected
          ? 'z-[9999] scale-125'
          : isStacked
          ? 'z-40 hover:scale-105'
          : isTop
          ? 'z-30 hover:scale-105'
          : hasMenus
          ? 'z-20 hover:scale-105'
          : 'z-10 hover:scale-105';

        const pinColor = isSelected
          ? 'bg-orange-600 border-white text-white shadow-xl ring-4 ring-orange-400/80'
          : isTop
          ? 'bg-stone-900 border-white text-white'
          : meetsBudget
          ? 'bg-emerald-600 border-white text-white'
          : 'bg-slate-600 border-white text-white opacity-85';

        const arrowColor = isSelected
          ? 'border-t-orange-600'
          : isTop
          ? 'border-t-stone-900'
          : meetsBudget
          ? 'border-t-emerald-600'
          : 'border-t-slate-600';

        const handleMarkerClick = () => {
          onSelectRestaurant(restaurant);
          onSelectOverlapGroup(isStacked ? items : null);
        };

        // 메뉴 미등록 단일 식당은 시야 방지용 미니 핀 도트로 렌더링 (겹치거나 선택 시에는 풀 뱃지)
        if (!hasMenus && !isSelected && !isStacked && mapFilterMode === 'all') {
          return (
            <button
              key={restaurant.id}
              onClick={handleMarkerClick}
              style={{ left: pos.left, top: pos.top }}
              title={restaurant.name}
              className="absolute -translate-x-1/2 -translate-y-full z-10 group transition-all duration-150 flex flex-col items-center pointer-events-auto hover:z-50 hover:scale-125"
            >
              <div className="px-1.5 py-0.5 rounded-md bg-slate-700 text-white text-[9px] font-semibold border border-white opacity-85 whitespace-nowrap shadow-xs">
                {restaurant.name}
              </div>
              <div className="w-0 h-0 border-l-[3px] border-l-transparent border-r-[3px] border-r-transparent border-t-[4px] border-t-slate-700" />
              <div className="w-1.5 h-1.5 rounded-full bg-slate-700 border border-white mt-0.5" />
            </button>
          );
        }

        return (
          <button
            key={restaurant.id}
            onClick={handleMarkerClick}
            style={{ left: pos.left, top: pos.top }}
            className={`absolute -translate-x-1/2 -translate-y-full transition-all duration-200 flex flex-col items-center pointer-events-auto ${zIndexClass}`}
          >
            {/* 툴팁 본체 (겹침 시 카드 겹침 그림자 + +N 뱃지) */}
            <div
              className={`relative flex items-center gap-1.5 px-2.5 py-1 rounded-xl shadow-lg border-2 text-xs font-bold transition-all whitespace-nowrap ${pinColor} ${
                isStacked
                  ? isSelected
                    ? '[box-shadow:3px_3px_0_0_rgba(255,255,255,0.95),5px_5px_0_0_rgba(234,88,12,0.5)]'
                    : '[box-shadow:3px_3px_0_0_rgba(255,255,255,0.95),5px_5px_0_0_rgba(28,25,23,0.32)]'
                  : ''
              }`}
            >
              {isSelected ? (
                <span className="text-[12px]">📍</span>
              ) : isTop ? (
                <span className="text-[11px]">⭐</span>
              ) : restaurant.needsVerification ? (
                <span className="text-[10px]">🔍</span>
              ) : null}
              <span className="tracking-tight">{restaurant.name}</span>
              {minPrice !== null && isFinite(minPrice) && (
                <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded-md font-extrabold tabular-nums">
                  {minPrice.toLocaleString()}원
                </span>
              )}
              {isStacked && (
                <span
                  className={`absolute -top-2 -right-2 min-w-[22px] h-[19px] px-1.5 rounded-full text-[10px] font-black flex items-center justify-center border-2 shadow-md leading-none ${
                    isSelected
                      ? 'bg-white text-orange-600 border-orange-600'
                      : 'bg-amber-400 text-stone-950 border-white'
                  }`}
                >
                  +{extraCount}
                </span>
              )}
            </div>

            {/* 마커 꼬리침 (화살표 팁) */}
            <div
              className={`w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[6px] ${arrowColor} -mt-0.5`}
            />

            {/* 정확한 위치 핀 도트 */}
            <div
              className={`w-1.5 h-1.5 rounded-full border border-white shadow-xs mt-0.5 ${
                isSelected ? 'bg-orange-600 ring-2 ring-orange-300' : 'bg-stone-800'
              }`}
            />
          </button>
        );
      })}

      {/* 우측 하단: 안내 뱃지 */}
      <div className="absolute bottom-4 right-4 z-20 bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-lg border border-gray-200 text-xs text-gray-600 max-w-xs space-y-1">
        <div className="flex items-center gap-1.5 font-bold text-gray-800">
          <Sparkles className="w-4 h-4 text-orange-600" />
          <span>{region.title}</span>
        </div>
        <p className="text-[11px] text-gray-500 leading-snug">
          {region.stationName} 중심 {budgetLimit.toLocaleString()}원 이하 맛집을 한눈에 확인할 수 있습니다.
        </p>
      </div>
    </div>
  );
}
