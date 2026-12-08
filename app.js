(() => {
  const STORAGE_KEY = 'foodreview_state_v2';
  const DATA = window.FOODREVIEW_DATA;

  function createSvgFoodFallback(label, bg1, bg2, emoji) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#g)"/>
      <circle cx="300" cy="185" r="95" fill="rgba(255,255,255,0.22)"/>
      <text x="300" y="210" font-size="96" text-anchor="middle">${emoji}</text>
      <text x="300" y="330" font-family="sans-serif" font-size="28" font-weight="bold" fill="#FFFFFF" text-anchor="middle">${label}</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  const CATEGORY_FALLBACKS = {
    'อาหารไทย': 'sssa/thai-stirfry.jpg',
    'อาหารญี่ปุ่น': 'sushi-set.svg',
    'อาหารอีสาน': 'sssa/somtum-esan.jpg',
    'อาหารทะเล': 'sssa/thai-kruabanna.jpg',
    'ของหวาน': 'sssa/strawberry-bingsu.jpg',
    'ฟาสต์ฟู้ด': 'sssa/hero-steak.jpg',
    'คาเฟ่': 'sssa/cafe-mnp.jpg'
  };

  function getDefaultState() {
    return {
      restaurants: JSON.parse(JSON.stringify(DATA.restaurants)),
      favorites: [...DATA.initialFavorites],
      myReviews: JSON.parse(JSON.stringify(DATA.initialMyReviews)),
      userLocation: { name: 'สยาม / ปทุมวัน (กรุงเทพฯ)', lat: 13.7462, lng: 100.5347, isDefault: true },
      settings: {
        userName: 'คุณนักชิม (Foodie)',
        favCategory: 'อาหารไทย',
        notifications: true,
        autoDistance: true
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      let restaurants = Array.isArray(parsed.restaurants) && parsed.restaurants.length
        ? parsed.restaurants
        : getDefaultState().restaurants;

      // Merge any newly added default restaurants & fix legacy assets/ paths
      const existingIds = new Set(restaurants.map((r) => r.id));
      DATA.restaurants.forEach((defRest) => {
        if (!existingIds.has(defRest.id)) {
          restaurants.push(JSON.parse(JSON.stringify(defRest)));
        }
      });
      restaurants = restaurants.map((r) => {
        if (typeof r.image === 'string' && r.image.startsWith('assets/')) {
          const fixed = r.image === 'assets/sushi-set.svg' ? 'sushi-set.svg' : r.image.replace(/^assets\//, 'sssa/');
          return { ...r, image: fixed };
        }
        return r;
      });

      return {
        restaurants,
        favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [...DATA.initialFavorites],
        myReviews: Array.isArray(parsed.myReviews) ? parsed.myReviews : getDefaultState().myReviews,
        userLocation: parsed.userLocation && typeof parsed.userLocation.lat === 'number'
          ? parsed.userLocation
          : getDefaultState().userLocation,
        settings: Object.assign(getDefaultState().settings, parsed.settings || {})
      };
    } catch {
      return getDefaultState();
    }
  }

  let state = loadState();
  let currentView = 'home';
  let activeSearchQuery = '';
  let activeCategoryFilter = 'ทั้งหมด';
  let activeRadiusKm = 'all';
  let activeMapRegion = 'ทั่วประเทศ';
  let activeMapFilter = 'ทั้งหมด';
  let activeMapRestId = 'rest-4';
  let nearbyFocusMode = false;
  let detailOpenRestId = null;
  let detailRatingValue = 5;
  let homeFormRating = 0;
  let modalFormRating = 5;
  let homeUploadedDataUrl = '';
  let modalUploadedDataUrl = '';
  let pickedCoordsForHome = null;
  let isMapPickMode = false;

  // Leaflet & GPS Runtime
  let miniMap = null;
  let miniPinsLayer = null;
  let miniRouteLayer = null;
  let fullMap = null;
  let fullPinsLayer = null;
  let fullRouteLayer = null;
  let fullUserLayer = null;
  let gpsWatchId = null;
  let simTimer = null;
  let simMarker = null;
  let lastRouteCoords = [];
  let lastRouteSteps = [];
  let routeRequestSeq = 0;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }

  // ===== Geo & Formatting Helpers =====
  function haversineKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function calcDistanceKm(rest) {
    if (state.userLocation.isDefault && typeof rest.distanceKm === 'number' && !state.settings.autoDistance) {
      return rest.distanceKm;
    }
    if (state.userLocation.isDefault && typeof rest.distanceKm === 'number') {
      return rest.distanceKm;
    }
    const km = haversineKm(state.userLocation.lat, state.userLocation.lng, rest.lat, rest.lng);
    return Number(Math.max(0.1, km).toFixed(1));
  }

  function formatReviewCount(num) {
    if (num >= 1000) {
      const k = (num / 1000).toFixed(1).replace(/\.0$/, '');
      return `${k}k รีวิว`;
    }
    return `${num} รีวิว`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const stack = document.getElementById('toastStack');
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span class="toast-dot"></span><span>${escapeHtml(msg)}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 3200);
  }

  function getImageFallbackForCategory(category) {
    return CATEGORY_FALLBACKS[category] || createSvgFoodFallback(category || 'ร้านอาหาร', '#F4A836', '#C86D2D', '🍽️');
  }

  function handleImgError(imgEl, category) {
    if (imgEl.dataset.fallbackApplied) return;
    imgEl.dataset.fallbackApplied = '1';
    const emojiMap = {
      'อาหารไทย': '🍛',
      'อาหารญี่ปุ่น': '🍣',
      'อาหารอีสาน': '🥗',
      'อาหารทะเล': '🦐',
      'ของหวาน': '🍧',
      'ฟาสต์ฟู้ด': '🍔',
      'คาเฟ่': '☕'
    };
    imgEl.src = createSvgFoodFallback(category || 'FoodReview', '#E59A3C', '#8B4E1D', emojiMap[category] || '🍽️');
  }

  function createPinSvg(isActive) {
    const fill = isActive ? '#D94330' : '#E85D4A';
    const size = isActive ? 34 : 27;
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" style="filter: drop-shadow(0 3px 5px rgba(45,20,10,0.34));">
        <path d="M16 2C9.9 2 5 6.9 5 13c0 8.2 11 17 11 17s11-8.8 11-17c0-6.1-4.9-11-11-11z" fill="${fill}" stroke="#FFFFFF" stroke-width="2"/>
        <circle cx="16" cy="12.5" r="4" fill="#FFFFFF"/>
      </svg>
    `;
  }

  // ===== View Switching =====
  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${viewName}`);
    });
    document.querySelectorAll('.nav-item[data-view]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });
    document.getElementById('sidebar').classList.remove('open');

    if (viewName === 'home' && miniMap) {
      setTimeout(() => miniMap.invalidateSize(), 80);
    }
    if (viewName === 'search') renderSearchView();
    if (viewName === 'map') {
      renderFullMapView();
      if (fullMap) setTimeout(() => fullMap.invalidateSize(), 90);
    }
    if (viewName === 'reviews') renderMyReviewsView();
    if (viewName === 'settings') renderSettingsView();
  }

  // ===== Restaurant Card Builder =====
  function createRestaurantCard(rest, showProvince = false) {
    const isFav = state.favorites.includes(rest.id);
    const dist = calcDistanceKm(rest);
    const card = document.createElement('article');
    card.className = 'restaurant-card';
    card.innerHTML = `
      <div class="card-thumb-wrap">
        <img src="${escapeHtml(rest.image)}" alt="${escapeHtml(rest.name)}" />
        ${rest.isUserAdded ? '<span class="card-badge-new">เพิ่มใหม่</span>' : ''}
        <button type="button" class="fav-btn ${isFav ? 'favorited' : ''}" aria-label="ถูกใจร้าน ${escapeHtml(rest.name)}">
          <svg viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>
      <div class="card-body">
        ${showProvince && rest.province ? `<span class="province-chip">📍 ${escapeHtml(rest.province)}</span>` : ''}
        <h4 class="card-title">${escapeHtml(rest.name)}</h4>
        <div class="card-rating">
          <span class="star-icon">★</span>
          <span class="rating-score">${Number(rest.rating).toFixed(1)}</span>
          <span class="rating-count">(${formatReviewCount(rest.reviewCount)})</span>
        </div>
        <div class="card-footer">
          <div class="card-distance">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>
            </svg>
            <span>${dist} กม.</span>
          </div>
          <button type="button" class="btn-detail">ดูรายละเอียด</button>
        </div>
      </div>
    `;

    const img = card.querySelector('img');
    img.addEventListener('error', () => handleImgError(img, rest.category));

    card.querySelector('.fav-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorite(rest.id);
    });

    card.querySelector('.btn-detail').addEventListener('click', () => openDetailModal(rest.id));
    card.querySelector('.card-thumb-wrap').addEventListener('click', (e) => {
      if (!e.target.closest('.fav-btn')) openDetailModal(rest.id);
    });

    return card;
  }

  function toggleFavorite(restId) {
    const idx = state.favorites.indexOf(restId);
    const rest = state.restaurants.find((r) => r.id === restId);
    if (idx === -1) {
      state.favorites.push(restId);
      showToast(`บันทึก "${rest ? rest.name : 'ร้านอาหาร'}" ในรายการโปรดแล้ว`);
    } else {
      state.favorites.splice(idx, 1);
      showToast(`นำ "${rest ? rest.name : 'ร้านอาหาร'}" ออกจากรายการโปรดแล้ว`);
    }
    saveState();
    renderAll();
  }

  // ===== Render Home =====
  function renderRecommended() {
    const grid = document.getElementById('recommendedGrid');
    grid.innerHTML = '';

    const userAdded = state.restaurants.filter((r) => r.isUserAdded);
    const weekly = state.restaurants.filter((r) => r.featuredWeekly && !r.isUserAdded);
    const toDisplay = [...userAdded, ...weekly].slice(0, 3);
    toDisplay.forEach((rest) => grid.appendChild(createRestaurantCard(rest, false)));
  }

  function renderCategories() {
    const row = document.getElementById('categoriesRow');
    row.innerHTML = '';
    DATA.categories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'category-tile';
      btn.innerHTML = `
        <div class="category-icon-box">${cat.iconSvg}</div>
        <span class="category-label">${escapeHtml(cat.label)}</span>
      `;
      btn.addEventListener('click', () => {
        activeCategoryFilter = cat.id;
        switchView('search');
      });
      row.appendChild(btn);
    });
  }

  function renderPresetLocations() {
    const host = document.getElementById('districtOptions');
    host.innerHTML = '';
    DATA.presetLocations.forEach((loc) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'popover-item';
      btn.innerHTML = `
        <span>📍</span>
        <div><strong>${escapeHtml(loc.name)}</strong><br /><span style="color:var(--muted)">${escapeHtml(loc.sub)}</span></div>
      `;
      btn.addEventListener('click', () => {
        stopLiveGpsWatch();
        state.userLocation = {
          name: loc.name,
          lat: loc.lat,
          lng: loc.lng,
          isDefault: loc.lat === 13.7462
        };
        saveState();
        document.getElementById('locationPopover').classList.remove('open');
        renderAll();
        if (miniMap) miniMap.setView([loc.lat, loc.lng], 13);
        showToast(`เปลี่ยนตำแหน่งเป็น "${loc.name}"`);
      });
      host.appendChild(btn);
    });
  }

  // ===== Leaflet Mini Map (Home) =====
  function ensureMiniMap() {
    if (typeof L === 'undefined') {
      document.getElementById('miniFallbackSvg').style.display = 'block';
      return false;
    }
    if (!miniMap) {
      miniMap = L.map('miniLeafletMap', {
        zoomControl: false,
        attributionControl: false
      }).setView([state.userLocation.lat, state.userLocation.lng], 13);

      L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
        maxZoom: 20
      }).addTo(miniMap);

      miniRouteLayer = L.layerGroup().addTo(miniMap);
      miniPinsLayer = L.layerGroup().addTo(miniMap);
    }
    return true;
  }

  function renderMiniMap() {
    const activeRest = state.restaurants.find((r) => r.id === activeMapRestId) || state.restaurants[0];
    if (activeRest) {
      const popupImg = document.getElementById('miniPopupImg');
      popupImg.dataset.fallbackApplied = '';
      popupImg.src = activeRest.image;
      popupImg.onerror = () => handleImgError(popupImg, activeRest.category);
      document.getElementById('miniPopupName').textContent = activeRest.name;
      document.getElementById('miniPopupRating').textContent = Number(activeRest.rating).toFixed(1);
      document.getElementById('miniPopupCount').textContent = `(${formatReviewCount(activeRest.reviewCount)})`;
      document.getElementById('miniPopupDist').textContent = `${calcDistanceKm(activeRest)} กม.`;
    }

    if (!ensureMiniMap()) return;
    miniPinsLayer.clearLayers();
    miniRouteLayer.clearLayers();

    // User GPS pulsing marker
    const userIcon = L.divIcon({
      className: 'leaflet-div-pin',
      html: '<div class="gps-user-pulse"></div>',
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });
    L.marker([state.userLocation.lat, state.userLocation.lng], { icon: userIcon })
      .bindTooltip('ตำแหน่งของคุณ')
      .addTo(miniPinsLayer);

    // Nearby pins (closest 8 to user location)
    const nearby = [...state.restaurants]
      .sort((a, b) => calcDistanceKm(a) - calcDistanceKm(b))
      .slice(0, 8);

    nearby.forEach((rest) => {
      const isAct = activeRest && rest.id === activeRest.id;
      const icon = L.divIcon({
        className: 'leaflet-div-pin',
        html: createPinSvg(isAct),
        iconSize: isAct ? [34, 34] : [27, 27],
        iconAnchor: isAct ? [17, 32] : [13, 26]
      });
      const marker = L.marker([rest.lat, rest.lng], { icon }).addTo(miniPinsLayer);
      marker.on('click', () => {
        activeMapRestId = rest.id;
        renderMiniMap();
      });
    });

    if (activeRest) {
      L.polyline(
        [
          [state.userLocation.lat, state.userLocation.lng],
          [activeRest.lat, activeRest.lng]
        ],
        { color: '#2D8EFF', weight: 3.5, dashArray: '6 6', opacity: 0.9 }
      ).addTo(miniRouteLayer);

      const bounds = L.latLngBounds([
        [state.userLocation.lat, state.userLocation.lng],
        [activeRest.lat, activeRest.lng]
      ]);
      if (calcDistanceKm(activeRest) < 30) {
        miniMap.fitBounds(bounds.pad(0.45), { maxZoom: 14, animate: false });
      } else {
        miniMap.setView([state.userLocation.lat, state.userLocation.lng], 12);
      }
    }
  }

  // ===== Search View =====
  function renderSearchView() {
    const pillsHost = document.getElementById('searchFilterPills');
    const grid = document.getElementById('searchResultsGrid');
    const sortBy = document.getElementById('searchSortSelect').value;
    const summaryTitle = document.getElementById('searchSummaryTitle');

    const filterChoices = ['ทั้งหมด', ...DATA.categories.map((c) => c.id), 'รายการโปรด'];
    pillsHost.innerHTML = '';
    filterChoices.forEach((choice) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-pill ${activeCategoryFilter === choice ? 'active' : ''}`;
      btn.textContent = choice === 'รายการโปรด' ? '❤️ รายการโปรด' : choice;
      btn.addEventListener('click', () => {
        activeCategoryFilter = choice;
        renderSearchView();
      });
      pillsHost.appendChild(btn);
    });

    let list = [...state.restaurants];
    if (activeCategoryFilter === 'รายการโปรด') {
      list = list.filter((r) => state.favorites.includes(r.id));
    } else if (activeCategoryFilter !== 'ทั้งหมด') {
      list = list.filter((r) => r.category === activeCategoryFilter || (r.tags && r.tags.includes(activeCategoryFilter)));
    }

    if (activeSearchQuery.trim()) {
      const q = activeSearchQuery.trim().toLowerCase();
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q) ||
          (r.province && r.province.toLowerCase().includes(q)) ||
          (r.region && r.region.toLowerCase().includes(q)) ||
          (r.address && r.address.toLowerCase().includes(q)) ||
          (r.description && r.description.toLowerCase().includes(q))
      );
    }

    if (activeRadiusKm !== 'all') {
      const maxKm = Number(activeRadiusKm);
      list = list.filter((r) => calcDistanceKm(r) <= maxKm);
    }

    if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'distance') list.sort((a, b) => calcDistanceKm(a) - calcDistanceKm(b));
    else if (sortBy === 'reviews') list.sort((a, b) => b.reviewCount - a.reviewCount);

    summaryTitle.textContent = activeSearchQuery.trim()
      ? `ผลการค้นหา "${activeSearchQuery.trim()}" (${list.length} ร้านทั่วไทย)`
      : `${activeCategoryFilter === 'ทั้งหมด' ? 'ร้านอาหารแนะนำทั่วประเทศไทย' : activeCategoryFilter} (${list.length} ร้าน)`;

    grid.innerHTML = '';
    if (!list.length) {
      grid.innerHTML = `
        <div class="panel-card" style="grid-column:1/-1;text-align:center;padding:38px 20px">
          <div style="font-size:36px;margin-bottom:8px">🍽️</div>
          <h4 style="margin-bottom:6px">ไม่พบร้านอาหารที่ตรงกับเงื่อนไข</h4>
          <p style="font-size:13px;color:var(--muted);margin-bottom:14px">ลองเปลี่ยนคำค้นหา ชื่อจังหวัด หมวดหมู่ หรือเพิ่มร้านใหม่เข้าสู่ระบบ</p>
          <button type="button" class="btn-submit-gold" id="emptyClearBtn">แสดงร้านทั้งหมด</button>
        </div>
      `;
      grid.querySelector('#emptyClearBtn').addEventListener('click', () => {
        activeCategoryFilter = 'ทั้งหมด';
        activeSearchQuery = '';
        activeRadiusKm = 'all';
        document.getElementById('searchRadiusSelect').value = 'all';
        document.getElementById('globalSearchInput').value = '';
        document.getElementById('clearSearchBtn').classList.remove('visible');
        renderSearchView();
      });
      return;
    }

    list.forEach((rest) => grid.appendChild(createRestaurantCard(rest, true)));
  }

  // ===== OSRM Turn-by-Turn GPS Navigation =====
  function translateManeuverToThai(step) {
    const m = step.maneuver || {};
    const type = m.type || '';
    const mod = m.modifier || '';
    const road = step.name ? `เข้าสู่ ${step.name}` : '';
    const distM = Math.round(step.distance || 0);
    const distLabel = distM >= 1000 ? `${(distM / 1000).toFixed(1)} กม.` : `${distM} ม.`;

    if (type === 'depart') return { icon: '🚩', text: `ออกเดินทาง${road ? ' ' + road : ''}`, dist: distLabel };
    if (type === 'arrive') return { icon: '🏁', text: 'ถึงจุดหมายร้านอาหารแล้ว!', dist: '' };
    if (type === 'roundabout' || type === 'rotary') return { icon: '🔄', text: `เข้าสู่วงเวียน${road ? ' ' + road : ''}`, dist: distLabel };

    const dirMap = {
      'left': { icon: '⬅️', label: 'เลี้ยวซ้าย' },
      'slight left': { icon: '↖️', label: 'เบี่ยงซ้าย' },
      'sharp left': { icon: '↙️', label: 'เลี้ยวซ้ายหักศอก' },
      'right': { icon: '➡️', label: 'เลี้ยวขวา' },
      'slight right': { icon: '↗️', label: 'เบี่ยงขวา' },
      'sharp right': { icon: '↘️', label: 'เลี้ยวขวาหักศอก' },
      'uturn': { icon: '↩️', label: 'กลับรถ' },
      'straight': { icon: '⬆️', label: 'ตรงไปตามเส้นทาง' }
    };
    const d = dirMap[mod] || { icon: '⬆️', label: 'ตรงไป' };
    return { icon: d.icon, text: `${d.label}${road ? ' ' + road : ''}`, dist: distLabel };
  }

  function stopDriveSimulation() {
    if (simTimer) {
      clearInterval(simTimer);
      simTimer = null;
    }
    if (simMarker && fullMap) {
      fullMap.removeLayer(simMarker);
      simMarker = null;
    }
  }

  function startDriveSimulation(destName) {
    if (!fullMap || lastRouteCoords.length < 2) {
      showToast('ไม่พบเส้นทางสำหรับจำลองการขับรถ');
      return;
    }
    stopDriveSimulation();

    const carIcon = L.divIcon({
      className: 'leaflet-div-pin',
      html: '<div class="gps-car-marker" title="กำลังนำทาง">🚗</div>',
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    });

    let idx = 0;
    const stepStride = Math.max(1, Math.floor(lastRouteCoords.length / 45));
    simMarker = L.marker(lastRouteCoords[0], { icon: carIcon, zIndexOffset: 900 }).addTo(fullMap);
    showToast(`🚗 เริ่มจำลองการนำทาง GPS ไปยัง "${destName}"`);

    simTimer = setInterval(() => {
      idx += stepStride;
      if (idx >= lastRouteCoords.length - 1) {
        simMarker.setLatLng(lastRouteCoords[lastRouteCoords.length - 1]);
        clearInterval(simTimer);
        simTimer = null;
        showToast(`🏁 เดินทางถึง "${destName}" เรียบร้อยแล้ว!`);
        return;
      }
      const pt = lastRouteCoords[idx];
      simMarker.setLatLng(pt);
      fullMap.panTo(pt, { animate: true, duration: 0.25 });
    }, 180);
  }

  function renderGpsStepsCard(restName, steps) {
    const card = document.getElementById('gpsStepsCard');
    const listEl = document.getElementById('gpsStepsList');
    document.getElementById('gpsStepsTitle').textContent = `🧭 นำทางไป ${restName}`;

    if (!steps || !steps.length) {
      card.style.display = 'none';
      return;
    }

    listEl.innerHTML = '';
    steps.forEach((st, idx) => {
      const row = document.createElement('div');
      row.className = `gps-step-row ${idx === 0 ? 'active-step' : ''}`;
      row.innerHTML = `
        <span style="font-size:15px">${st.icon}</span>
        <div style="flex:1">${escapeHtml(st.text)}</div>
        ${st.dist ? `<span style="color:var(--muted);white-space:nowrap">${escapeHtml(st.dist)}</span>` : ''}
      `;
      listEl.appendChild(row);
    });
    card.style.display = 'flex';
  }

  async function drawRouteAndBanner(selected) {
    const banner = document.getElementById('mapRouteBanner');
    if (!selected) return;

    const seq = ++routeRequestSeq;
    const straightKm = calcDistanceKm(selected);
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${state.userLocation.lat},${state.userLocation.lng}&destination=${selected.lat},${selected.lng}&travelmode=driving`;

    function setBannerHtml(distKm, etaMin, isRoadRoute) {
      banner.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px">
          <img src="${escapeHtml(selected.image)}" alt="${escapeHtml(selected.name)}" style="width:52px;height:52px;border-radius:11px;object-fit:cover" />
          <div>
            <div style="font-size:14.5px;font-weight:700">${escapeHtml(selected.name)} <span class="province-chip" style="margin-left:4px">${escapeHtml(selected.province || 'ไทย')}</span></div>
            <div style="font-size:12px;color:var(--muted)">
              ${isRoadRoute ? '🛣️ เส้นทางถนนจริง' : '📍 ระยะทางเส้นตรง'} จาก <strong>${escapeHtml(state.userLocation.name)}</strong> •
              <strong style="color:var(--blue-gps)">${distKm} กม.</strong> (~${etaMin} นาที)
            </div>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn-submit-gold" id="bannerSimNavBtn">🚗 จำลองนำทาง GPS</button>
          <button type="button" class="btn-cancel" id="bannerDetailBtn">ดูรีวิวและรายละเอียด</button>
          <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-nav-brown" style="text-decoration:none">นำทาง Google Maps ↗</a>
        </div>
      `;
      const bImg = banner.querySelector('img');
      bImg.addEventListener('error', () => handleImgError(bImg, selected.category));
      banner.querySelector('#bannerDetailBtn').addEventListener('click', () => openDetailModal(selected.id));
      banner.querySelector('#bannerSimNavBtn').addEventListener('click', () => startDriveSimulation(selected.name));
    }

    setBannerHtml(straightKm, Math.max(3, Math.round(straightKm * 1.6)), false);

    if (!fullMap) return;
    fullRouteLayer.clearLayers();
    stopDriveSimulation();

    try {
      const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${state.userLocation.lng},${state.userLocation.lat};${selected.lng},${selected.lat}?overview=full&geometries=geojson&steps=true`;
      const res = await fetch(osrmUrl);
      if (!res.ok) throw new Error('OSRM failed');
      const data = await res.json();
      if (seq !== routeRequestSeq || !data.routes || !data.routes.length) return;

      const route = data.routes[0];
      lastRouteCoords = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
      const roadKm = Number((route.distance / 1000).toFixed(1));
      const etaMin = Math.max(2, Math.round(route.duration / 60));

      // Draw outer halo + inner GPS blue route line
      L.polyline(lastRouteCoords, { color: '#FFFFFF', weight: 8, opacity: 0.9 }).addTo(fullRouteLayer);
      const line = L.polyline(lastRouteCoords, { color: '#2D8EFF', weight: 5, opacity: 0.95 }).addTo(fullRouteLayer);

      if (activeMapRegion === 'ทั่วประเทศ' && roadKm > 120) {
        fullMap.fitBounds(line.getBounds().pad(0.18));
      } else {
        fullMap.fitBounds(line.getBounds().pad(0.25), { maxZoom: 15 });
      }

      const rawSteps = (route.legs && route.legs[0] && route.legs[0].steps) || [];
      lastRouteSteps = rawSteps.map(translateManeuverToThai);
      renderGpsStepsCard(selected.name, lastRouteSteps);
      setBannerHtml(roadKm, etaMin, true);
    } catch {
      // Graceful fallback if OSRM is offline
      lastRouteCoords = [
        [state.userLocation.lat, state.userLocation.lng],
        [selected.lat, selected.lng]
      ];
      L.polyline(lastRouteCoords, { color: '#2D8EFF', weight: 4, dashArray: '8 8' }).addTo(fullRouteLayer);
      renderGpsStepsCard(selected.name, [
        { icon: '🚩', text: `ออกจาก ${state.userLocation.name}`, dist: `${straightKm} กม.` },
        { icon: '🏁', text: `มุ่งหน้าไปยัง ${selected.name} (${selected.province || 'ไทย'})`, dist: '' }
      ]);
    }
  }

  function ensureFullMap() {
    if (typeof L === 'undefined') return false;
    if (!fullMap) {
      fullMap = L.map('fullLeafletMap', { zoomControl: true }).setView([state.userLocation.lat, state.userLocation.lng], 12);

      const googleStreet = L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
        attribution: '&copy; Google Maps',
        maxZoom: 20
      });
      const googleHybrid = L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
        attribution: '&copy; Google Maps Satellite',
        maxZoom: 20
      });
      const cartoVoyager = L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        maxZoom: 19
      });

      googleStreet.addTo(fullMap);
      L.control.layers({
        'Google Maps (ถนน)': googleStreet,
        'Google Maps (ดาวเทียม)': googleHybrid,
        'แผนที่สว่าง (CARTO)': cartoVoyager
      }, null, { position: 'topleft' }).addTo(fullMap);

      fullRouteLayer = L.layerGroup().addTo(fullMap);
      fullPinsLayer = L.layerGroup().addTo(fullMap);
      fullUserLayer = L.layerGroup().addTo(fullMap);

      fullMap.on('click', (e) => {
        if (!isMapPickMode) return;
        const lat = Number(e.latlng.lat.toFixed(5));
        const lng = Number(e.latlng.lng.toFixed(5));
        pickedCoordsForHome = { lat, lng };
        isMapPickMode = false;
        switchView('home');
        const addrInput = document.getElementById('homeRestAddress');
        if (!addrInput.value.trim()) {
          addrInput.value = `พิกัด GPS: ${lat}, ${lng}`;
        }
        document.getElementById('homeAddPanel').classList.remove('collapsed');
        document.getElementById('homeRestName').focus();
        showToast(`ปักหมุดพิกัด (${lat}, ${lng}) สำเร็จ!`);
      });
    }
    return true;
  }

  function renderFullMapView() {
    const regionHost = document.getElementById('mapRegionPills');
    const pillsHost = document.getElementById('mapFilterPills');
    const listHost = document.getElementById('fullMapList');
    const stage = document.getElementById('fullMapStage');
    const pickHint = document.getElementById('mapPickHint');

    stage.classList.toggle('picking-mode', isMapPickMode);
    pickHint.style.display = isMapPickMode ? 'block' : 'none';

    regionHost.innerHTML = '';
    DATA.regions.forEach((reg) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-pill ${activeMapRegion === reg ? 'active' : ''}`;
      btn.textContent = reg;
      btn.addEventListener('click', () => {
        activeMapRegion = reg;
        renderFullMapView();
        if (fullMap && fullPinsLayer.getLayers().length > 0) {
          const group = L.featureGroup(fullPinsLayer.getLayers());
          fullMap.fitBounds(group.getBounds().pad(0.25), { maxZoom: 13 });
        }
      });
      regionHost.appendChild(btn);
    });

    const choices = ['ทั้งหมด', ...DATA.categories.map((c) => c.id)];
    pillsHost.innerHTML = '';
    choices.forEach((choice) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-pill ${activeMapFilter === choice ? 'active' : ''}`;
      btn.textContent = choice;
      btn.addEventListener('click', () => {
        activeMapFilter = choice;
        renderFullMapView();
      });
      pillsHost.appendChild(btn);
    });

    let list = [...state.restaurants];
    if (activeMapRegion !== 'ทั่วประเทศ') {
      list = list.filter((r) => r.region === activeMapRegion);
    }
    if (activeMapFilter !== 'ทั้งหมด') {
      list = list.filter((r) => r.category === activeMapFilter || (r.tags && r.tags.includes(activeMapFilter)));
    }
    list.sort((a, b) => calcDistanceKm(a) - calcDistanceKm(b));

    const selected = list.find((r) => r.id === activeMapRestId) || list[0] || state.restaurants[0];
    if (selected) activeMapRestId = selected.id;

    listHost.innerHTML = `<div style="font-size:13.5px;font-weight:700;padding:2px 4px">ร้านอาหารบนแผนที่ (${list.length} ร้าน)</div>`;

    const hasLeaflet = ensureFullMap();
    if (hasLeaflet) {
      fullPinsLayer.clearLayers();
      fullUserLayer.clearLayers();

      const userIcon = L.divIcon({
        className: 'leaflet-div-pin',
        html: '<div class="gps-user-pulse"></div>',
        iconSize: [16, 16],
        iconAnchor: [8, 8]
      });
      L.marker([state.userLocation.lat, state.userLocation.lng], { icon: userIcon })
        .bindTooltip(`ตำแหน่งของคุณ: ${state.userLocation.name}`)
        .addTo(fullUserLayer);

      if (nearbyFocusMode) {
        L.circle([state.userLocation.lat, state.userLocation.lng], {
          radius: 15000,
          color: '#2D8EFF',
          weight: 1.5,
          fillColor: '#2D8EFF',
          fillOpacity: 0.08
        }).addTo(fullUserLayer);
      }
    }

    list.forEach((rest) => {
      const isAct = selected && rest.id === selected.id;
      const dist = calcDistanceKm(rest);

      const item = document.createElement('button');
      item.type = 'button';
      item.className = `map-list-item ${isAct ? 'active' : ''}`;
      item.innerHTML = `
        <img src="${escapeHtml(rest.image)}" alt="${escapeHtml(rest.name)}" />
        <div style="min-width:0;flex:1">
          <div style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(rest.name)}</div>
          <div style="font-size:11px;color:var(--muted);margin:2px 0">${escapeHtml(rest.province || 'ไทย')} • ${escapeHtml(rest.category)} • ★ ${Number(rest.rating).toFixed(1)}</div>
          <div style="font-size:11.5px;color:var(--brown-mid);font-weight:600">📍 ${dist} กม.</div>
        </div>
      `;
      const img = item.querySelector('img');
      img.addEventListener('error', () => handleImgError(img, rest.category));
      item.addEventListener('click', () => {
        activeMapRestId = rest.id;
        renderFullMapView();
      });
      listHost.appendChild(item);

      if (hasLeaflet) {
        const icon = L.divIcon({
          className: 'leaflet-div-pin',
          html: createPinSvg(isAct),
          iconSize: isAct ? [34, 34] : [27, 27],
          iconAnchor: isAct ? [17, 32] : [13, 26]
        });
        const marker = L.marker([rest.lat, rest.lng], { icon }).addTo(fullPinsLayer);
        marker.bindTooltip(`${rest.name} (${rest.province || 'ไทย'}) ★ ${rest.rating}`);
        marker.on('click', () => {
          activeMapRestId = rest.id;
          renderFullMapView();
        });
      }
    });

    if (selected) {
      drawRouteAndBanner(selected);
    }
  }

  // ===== My Reviews & Settings Views =====
  function renderMyReviewsView() {
    const revList = document.getElementById('myReviewsList');
    const favList = document.getElementById('myFavoritesList');
    document.getElementById('myReviewsCount').textContent = state.myReviews.length;

    revList.innerHTML = '';
    if (!state.myReviews.length) {
      revList.innerHTML = '<p style="font-size:13px;color:var(--muted)">คุณยังไม่ได้เขียนรีวิว ลองกด "ดูรายละเอียด" ของร้านที่ชอบเพื่อเริ่มรีวิวเลย!</p>';
    } else {
      state.myReviews.forEach((rev) => {
        const entry = document.createElement('div');
        entry.className = 'review-entry';
        entry.innerHTML = `
          <div class="review-entry-head">
            <strong style="font-size:13.5px;cursor:pointer;color:var(--brown-mid)" data-open="${escapeHtml(rev.restaurantId)}">${escapeHtml(rev.restaurantName)}</strong>
            <span style="color:#F4B428;font-size:13px">${'★'.repeat(rev.rating)}${'☆'.repeat(5 - rev.rating)}</span>
          </div>
          <p style="font-size:12.5px;color:var(--brown-text);line-height:1.45">${escapeHtml(rev.text)}</p>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px">
            <span style="font-size:11px;color:var(--muted)">${escapeHtml(rev.date)}</span>
            <button type="button" style="font-size:11px;color:var(--coral)" data-del-rev="${escapeHtml(rev.id)}">ลบรีวิว</button>
          </div>
        `;
        entry.querySelector('[data-open]').addEventListener('click', () => openDetailModal(rev.restaurantId));
        entry.querySelector('[data-del-rev]').addEventListener('click', () => {
          state.myReviews = state.myReviews.filter((r) => r.id !== rev.id);
          saveState();
          updateReviewBadge();
          renderMyReviewsView();
          showToast('ลบรีวิวเรียบร้อยแล้ว');
        });
        revList.appendChild(entry);
      });
    }

    const favAndAdded = state.restaurants.filter((r) => state.favorites.includes(r.id) || r.isUserAdded);
    favList.innerHTML = '';
    if (!favAndAdded.length) {
      favList.innerHTML = '<p style="font-size:13px;color:var(--muted)">ยังไม่มีร้านโปรด กดปุ่มหัวใจบนการ์ดร้านอาหารเพื่อบันทึกไว้</p>';
    } else {
      favAndAdded.forEach((rest) => {
        const row = document.createElement('div');
        row.className = 'review-entry';
        row.style.display = 'flex';
        row.style.alignItems = 'center';
        row.style.gap = '12px';
        row.innerHTML = `
          <img src="${escapeHtml(rest.image)}" alt="${escapeHtml(rest.name)}" style="width:56px;height:56px;border-radius:10px;object-fit:cover;flex-shrink:0" />
          <div style="flex:1;min-width:0">
            <div style="font-size:13.5px;font-weight:700">${escapeHtml(rest.name)} ${rest.isUserAdded ? '<span class="tag-pill" style="margin-left:4px;font-size:10px">ร้านที่คุณเพิ่ม</span>' : ''}</div>
            <div style="font-size:11.5px;color:var(--muted)">${escapeHtml(rest.province || 'ไทย')} • ${escapeHtml(rest.category)} • ★ ${Number(rest.rating).toFixed(1)} • ${calcDistanceKm(rest)} กม.</div>
          </div>
          <button type="button" class="btn-detail">ดูร้าน</button>
        `;
        const img = row.querySelector('img');
        img.addEventListener('error', () => handleImgError(img, rest.category));
        row.querySelector('.btn-detail').addEventListener('click', () => openDetailModal(rest.id));
        favList.appendChild(row);
      });
    }
  }

  function renderSettingsView() {
    document.getElementById('settingUserName').value = state.settings.userName;
    document.getElementById('settingFavCat').value = state.settings.favCategory;
    document.getElementById('settingNotifToggle').checked = state.settings.notifications;
    document.getElementById('settingAutoDistToggle').checked = state.settings.autoDistance;
  }

  function updateReviewBadge() {
    document.getElementById('myReviewsBadge').textContent = state.myReviews.length;
    document.getElementById('profilePopoverName').textContent = state.settings.userName;
  }

  // ===== Detail Modal =====
  function openDetailModal(restId) {
    const rest = state.restaurants.find((r) => r.id === restId);
    if (!rest) return;
    detailOpenRestId = restId;

    const modal = document.getElementById('detailModal');
    const heroImg = document.getElementById('detailImg');
    heroImg.dataset.fallbackApplied = '';
    heroImg.src = rest.image;
    heroImg.alt = rest.name;
    heroImg.onerror = () => handleImgError(heroImg, rest.category);

    const isFav = state.favorites.includes(rest.id);
    const dist = calcDistanceKm(rest);

    document.getElementById('detailBadges').innerHTML = `
      <span class="tag-pill">${escapeHtml(rest.category)}</span>
      <span class="tag-pill" style="background:var(--gold-soft)">📍 ${escapeHtml(rest.province || 'ไทย')}</span>
      <span class="tag-pill" style="background:var(--gold-soft)">★ ${Number(rest.rating).toFixed(1)} (${formatReviewCount(rest.reviewCount)})</span>
      <span class="tag-pill" style="background:var(--bg-cream)">🚗 ${dist} กม.</span>
      <span class="tag-pill" style="background:var(--bg-cream)">🕒 ${escapeHtml(rest.hours || '10:00 - 21:00 น.')}</span>
    `;
    document.getElementById('detailModalTitle').textContent = rest.name;
    document.getElementById('detailAddress').textContent = `ที่ตั้ง: ${rest.address || 'ประเทศไทย'} • ราคาเฉลี่ย ${rest.priceRange || '฿฿'}`;
    document.getElementById('detailDesc').textContent = rest.description || 'ร้านอาหารบรรยากาศดี รสชาติอร่อยถูกปาก พร้อมให้บริการทุกวัน';

    const favBtn = document.getElementById('detailFavBtn');
    favBtn.textContent = isFav ? '💔 นำออกจากร้านโปรด' : '❤️ บันทึกร้านโปรด';

    document.getElementById('detailGoogleMapsLink').href =
      `https://www.google.com/maps/dir/?api=1&origin=${state.userLocation.lat},${state.userLocation.lng}&destination=${rest.lat},${rest.lng}&travelmode=driving`;

    renderDetailReviews(rest);
    detailRatingValue = 5;
    updateStarPickerUI('detailStarPicker', 5);
    document.getElementById('detailReviewText').value = '';

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function renderDetailReviews(rest) {
    const reviews = rest.reviews || [];
    document.getElementById('detailReviewCountLabel').textContent = reviews.length;
    const host = document.getElementById('detailReviewsList');
    host.innerHTML = '';

    if (!reviews.length) {
      host.innerHTML = '<p style="font-size:13px;color:var(--muted)">ยังไม่มีข้อความรีวิว เป็นคนแรกที่รีวิวร้านนี้เลย!</p>';
      return;
    }

    reviews.forEach((rev) => {
      const div = document.createElement('div');
      div.className = 'review-entry';
      div.innerHTML = `
        <div class="review-entry-head">
          <strong style="font-size:13px">${escapeHtml(rev.author)}</strong>
          <span style="color:#F4B428;font-size:12.5px">${'★'.repeat(rev.rating)}${'☆'.repeat(5 - rev.rating)}</span>
        </div>
        <p style="font-size:12.5px;color:var(--brown-text);line-height:1.45">${escapeHtml(rev.text)}</p>
        <div style="font-size:11px;color:var(--muted);margin-top:4px">${escapeHtml(rev.date)}</div>
      `;
      host.appendChild(div);
    });
  }

  function closeDetailModal() {
    const modal = document.getElementById('detailModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  // ===== Star Picker & Image Dropzone =====
  function updateStarPickerUI(containerId, val) {
    document.querySelectorAll(`#${containerId} .star-pick-btn`).forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.val) <= val);
    });
  }

  function bindStarPicker(containerId, onSelect) {
    document.querySelectorAll(`#${containerId} .star-pick-btn`).forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = Number(btn.dataset.val);
        updateStarPickerUI(containerId, val);
        onSelect(val);
      });
    });
  }

  function compressImageFile(file, callback) {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxW = 720;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        callback(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function setupDropzone(dropzoneId, inputId, previewId, removeBtnId, onChange) {
    const dropzone = document.getElementById(dropzoneId);
    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);
    const removeBtn = document.getElementById(removeBtnId);

    function applyFile(file) {
      if (!file || !file.type.startsWith('image/')) {
        showToast('กรุณาเลือกไฟล์รูปภาพ (.jpg, .png)');
        return;
      }
      compressImageFile(file, (dataUrl) => {
        preview.src = dataUrl;
        preview.style.display = 'block';
        dropzone.classList.add('has-image');
        onChange(dataUrl);
      });
    }

    input.addEventListener('change', () => {
      if (input.files && input.files[0]) applyFile(input.files[0]);
    });
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) applyFile(e.dataTransfer.files[0]);
    });
    removeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      input.value = '';
      preview.src = '';
      preview.style.display = 'none';
      dropzone.classList.remove('has-image');
      onChange('');
    });
  }

  // ===== Add Restaurant =====
  function addNewRestaurant({ name, category, address, rating, imageUrl, coords }) {
    const cleanName = name.trim();
    const cleanCat = category || 'อาหารไทย';
    const cleanAddress = address.trim() || 'ประเทศไทย';
    const finalRating = rating > 0 ? rating : 5;

    const lat = coords ? coords.lat : Number((state.userLocation.lat + (Math.random() - 0.5) * 0.025).toFixed(5));
    const lng = coords ? coords.lng : Number((state.userLocation.lng + (Math.random() - 0.5) * 0.025).toFixed(5));

    const newId = `rest-user-${Date.now()}`;
    const newRest = {
      id: newId,
      name: cleanName,
      category: cleanCat,
      tags: [cleanCat],
      province: state.userLocation.name.split(' ')[0] || 'ไทย',
      region: 'กรุงเทพฯ',
      rating: finalRating,
      reviewCount: 1,
      image: imageUrl || getImageFallbackForCategory(cleanCat),
      address: cleanAddress,
      hours: '10:00 - 21:00 น.',
      priceRange: '฿฿ (100 - 300 บาท)',
      description: `ร้านอาหารแนะนำโดย ${state.settings.userName} • หมวด${cleanCat}`,
      lat,
      lng,
      featuredWeekly: true,
      isUserAdded: true,
      reviews: [
        {
          author: state.settings.userName,
          rating: finalRating,
          date: 'เมื่อสักครู่',
          text: `แนะนำร้าน ${cleanName} (${cleanCat}) • ${cleanAddress}`
        }
      ]
    };

    state.restaurants.unshift(newRest);
    state.myReviews.unshift({
      id: `myrev-${Date.now()}`,
      restaurantId: newId,
      restaurantName: cleanName,
      rating: finalRating,
      date: 'เมื่อสักครู่',
      text: `เพิ่มร้านและให้คะแนน ${finalRating} ดาว • ${cleanAddress}`
    });

    activeMapRestId = newId;
    saveState();
    renderAll();
    showToast(`เพิ่มร้าน "${cleanName}" บนแผนที่ GPS แล้ว!`);
  }

  // ===== Live GPS Tracking =====
  function updateLocationDisplay() {
    document.getElementById('currentLocationText').textContent = state.userLocation.name;
  }

  function stopLiveGpsWatch() {
    if (gpsWatchId !== null && navigator.geolocation) {
      navigator.geolocation.clearWatch(gpsWatchId);
      gpsWatchId = null;
    }
    const gpsBtn = document.getElementById('mapUseRealGpsBtn');
    if (gpsBtn) gpsBtn.textContent = '📍 เปิด GPS เรียลไทม์';
  }

  function triggerRealGps(toggleWatch = false) {
    if (!navigator.geolocation) {
      showToast('เบราว์เซอร์นี้ไม่รองรับ GPS — กรุณาเลือกจังหวัดจากตำแหน่งของคุณ');
      return;
    }
    if (toggleWatch && gpsWatchId !== null) {
      stopLiveGpsWatch();
      showToast('ปิดการติดตาม GPS เรียลไทม์แล้ว');
      return;
    }

    showToast('🛰️ กำลังค้นหาพิกัด GPS จริงของคุณ...');
    const onPos = (pos) => {
      const lat = Number(pos.coords.latitude.toFixed(5));
      const lng = Number(pos.coords.longitude.toFixed(5));
      state.userLocation = {
        name: `GPS จริง (${lat.toFixed(3)}, ${lng.toFixed(3)})`,
        lat,
        lng,
        isDefault: false
      };
      saveState();
      renderAll();
      if (miniMap) miniMap.setView([lat, lng], 14);
      if (fullMap) fullMap.setView([lat, lng], 14);
    };

    const onErr = () => {
      stopLiveGpsWatch();
      showToast('ไม่สามารถเข้าถึง GPS จริงได้ (กรุณาอนุญาตสิทธิ์ Location หรือเลือกจังหวัด)');
    };

    if (toggleWatch) {
      gpsWatchId = navigator.geolocation.watchPosition(onPos, onErr, {
        enableHighAccuracy: true,
        maximumAge: 5000,
        timeout: 8000
      });
      document.getElementById('mapUseRealGpsBtn').textContent = '🟢 กำลังติดตาม GPS (คลิกเพื่อหยุด)';
    } else {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          onPos(pos);
          showToast('อัปเดตพิกัด GPS จริงเรียบร้อยแล้ว!');
        },
        onErr,
        { enableHighAccuracy: true, timeout: 7000 }
      );
    }
  }

  function findRestaurantsNearMe(targetView) {
    const applyNearMe = () => {
      const sorted = [...state.restaurants].sort((a, b) => calcDistanceKm(a) - calcDistanceKm(b));
      const nearest = sorted[0];
      if (nearest) activeMapRestId = nearest.id;

      if (targetView === 'search') {
        activeCategoryFilter = 'ทั้งหมด';
        activeSearchQuery = '';
        activeRadiusKm = 'all';
        document.getElementById('searchRadiusSelect').value = 'all';
        document.getElementById('searchSortSelect').value = 'distance';
        document.getElementById('globalSearchInput').value = '';
        document.getElementById('clearSearchBtn').classList.remove('visible');
        switchView('search');
      } else {
        nearbyFocusMode = true;
        activeMapRegion = 'ทั่วประเทศ';
        activeMapFilter = 'ทั้งหมด';
        switchView('map');
      }
      if (nearest) {
        showToast(`พบร้านใกล้คุณที่สุด: ${nearest.name} (${calcDistanceKm(nearest)} กม.)`);
      }
    };

    if (!navigator.geolocation) {
      applyNearMe();
      return;
    }

    showToast('กำลังค้นหาตำแหน่ง GPS ปัจจุบันของคุณ...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(5));
        const lng = Number(pos.coords.longitude.toFixed(5));
        state.userLocation = {
          name: `GPS ของฉัน (${lat.toFixed(3)}, ${lng.toFixed(3)})`,
          lat,
          lng,
          isDefault: false
        };
        saveState();
        renderAll();
        applyNearMe();
      },
      () => {
        applyNearMe();
        showToast('ใช้ตำแหน่งปัจจุบันบนแผนที่ในการหาร้านใกล้คุณ');
      },
      { enableHighAccuracy: true, timeout: 6000 }
    );
  }

  function renderAll() {
    updateLocationDisplay();
    updateReviewBadge();
    renderRecommended();
    renderCategories();
    renderMiniMap();
    if (currentView === 'search') renderSearchView();
    if (currentView === 'map') renderFullMapView();
    if (currentView === 'reviews') renderMyReviewsView();
  }

  // ===== Event Bindings =====
  function bindEvents() {
    renderPresetLocations();

    document.querySelectorAll('.nav-item[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    document.getElementById('brandHomeLink').addEventListener('click', (e) => {
      e.preventDefault();
      switchView('home');
    });

    document.getElementById('navAddRestaurant').addEventListener('click', () => {
      document.getElementById('sidebar').classList.remove('open');
      if (currentView === 'home') {
        const panel = document.getElementById('homeAddPanel');
        panel.classList.remove('collapsed');
        panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
        document.getElementById('homeRestName').focus();
      } else {
        openAddModal();
      }
    });

    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('open');
    });

    const globalSearch = document.getElementById('globalSearchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    const guideSearch = document.getElementById('guideSearchInput');

    function applySearchQuery(val, jumpToSearch) {
      activeSearchQuery = val;
      globalSearch.value = val;
      guideSearch.value = val;
      clearSearchBtn.classList.toggle('visible', val.length > 0);
      if (jumpToSearch) switchView('search');
      else if (currentView === 'search') renderSearchView();
    }

    globalSearch.addEventListener('input', (e) => applySearchQuery(e.target.value, false));
    globalSearch.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applySearchQuery(globalSearch.value, true);
      }
    });
    clearSearchBtn.addEventListener('click', () => applySearchQuery('', currentView === 'search'));

    guideSearch.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applySearchQuery(guideSearch.value, true);
      }
    });
    guideSearch.addEventListener('input', (e) => {
      globalSearch.value = e.target.value;
      activeSearchQuery = e.target.value;
      clearSearchBtn.classList.toggle('visible', e.target.value.length > 0);
    });

    const popovers = {
      locationPillBtn: 'locationPopover',
      notifBtn: 'notifPopover',
      profileBtn: 'profilePopover'
    };

    function closeAllPopovers() {
      Object.values(popovers).forEach((id) => document.getElementById(id).classList.remove('open'));
    }

    Object.entries(popovers).forEach(([btnId, popId]) => {
      document.getElementById(btnId).addEventListener('click', (e) => {
        e.stopPropagation();
        const pop = document.getElementById(popId);
        const wasOpen = pop.classList.contains('open');
        closeAllPopovers();
        if (!wasOpen) pop.classList.add('open');
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.header-actions')) closeAllPopovers();
    });

    document.getElementById('detectGpsBtn').addEventListener('click', () => {
      closeAllPopovers();
      triggerRealGps(false);
    });

    document.getElementById('markReadBtn').addEventListener('click', () => {
      document.getElementById('notifDot').style.display = 'none';
      closeAllPopovers();
      showToast('อ่านการแจ้งเตือนทั้งหมดแล้ว');
    });

    document.querySelectorAll('#notifPopover [data-open-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeAllPopovers();
        openDetailModal(btn.dataset.openId);
      });
    });

    document.querySelectorAll('#profilePopover [data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeAllPopovers();
        const target = btn.dataset.jump;
        if (target === 'add') {
          if (currentView === 'home') document.getElementById('homeRestName').focus();
          else openAddModal();
        } else {
          switchView(target);
        }
      });
    });

    document.getElementById('heroMapBtn').addEventListener('click', () => {
      nearbyFocusMode = false;
      activeMapRegion = 'ทั่วประเทศ';
      switchView('map');
      setTimeout(() => {
        if (fullMap) fullMap.fitBounds([[5.8, 97.4], [20.4, 105.5]]);
      }, 150);
    });
    document.getElementById('heroNearbyBtn').addEventListener('click', () => findRestaurantsNearMe('search'));
    document.getElementById('openFullMapBtn').addEventListener('click', () => switchView('map'));
    document.getElementById('seeAllRecommendedBtn').addEventListener('click', () => {
      activeCategoryFilter = 'ทั้งหมด';
      switchView('search');
    });
    document.getElementById('seeAllCategoriesBtn').addEventListener('click', () => {
      activeCategoryFilter = 'ทั้งหมด';
      switchView('search');
    });
    document.getElementById('miniMapPopup').addEventListener('click', () => openDetailModal(activeMapRestId));
    document.getElementById('miniRecenterBtn').addEventListener('click', () => triggerRealGps(false));

    document.getElementById('guideSampleDetailBtn').addEventListener('click', () => openDetailModal('rest-1'));
    document.getElementById('guideNavigateBtn').addEventListener('click', () => {
      switchView('map');
      showToast('เปิดระบบ GPS นำทางไปยังร้านใกล้คุณแล้ว');
    });
    document.getElementById('guideGpsPingBtn').addEventListener('click', () => switchView('map'));
    document.getElementById('guideAddStoreBtn').addEventListener('click', () => {
      const panel = document.getElementById('homeAddPanel');
      panel.classList.remove('collapsed');
      panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
      document.getElementById('homeRestName').focus();
    });

    const homePanel = document.getElementById('homeAddPanel');
    document.getElementById('toggleHomeAddPanel').addEventListener('click', () => homePanel.classList.toggle('collapsed'));
    document.getElementById('expandHomeAddBtn').addEventListener('click', () => {
      homePanel.classList.remove('collapsed');
      document.getElementById('homeRestName').focus();
    });

    bindStarPicker('homeStarPicker', (val) => { homeFormRating = val; });
    bindStarPicker('modalStarPicker', (val) => { modalFormRating = val; });
    bindStarPicker('detailStarPicker', (val) => { detailRatingValue = val; });

    setupDropzone('homeDropzone', 'homePhotoInput', 'homePhotoPreview', 'homePhotoRemoveBtn', (url) => { homeUploadedDataUrl = url; });
    setupDropzone('modalDropzone', 'modalPhotoInput', 'modalPhotoPreview', 'modalPhotoRemoveBtn', (url) => { modalUploadedDataUrl = url; });

    function resetHomeForm() {
      document.getElementById('homeAddForm').reset();
      homeFormRating = 0;
      homeUploadedDataUrl = '';
      pickedCoordsForHome = null;
      updateStarPickerUI('homeStarPicker', 0);
      document.getElementById('homePhotoPreview').style.display = 'none';
      document.getElementById('homeDropzone').classList.remove('has-image');
    }

    document.getElementById('homeFormCancelBtn').addEventListener('click', () => {
      resetHomeForm();
      showToast('ล้างข้อมูลฟอร์มแล้ว');
    });

    document.getElementById('homeAddForm').addEventListener('submit', (e) => {
      e.preventDefault();
      addNewRestaurant({
        name: document.getElementById('homeRestName').value,
        category: document.getElementById('homeRestCategory').value,
        address: document.getElementById('homeRestAddress').value,
        rating: homeFormRating || 5,
        imageUrl: homeUploadedDataUrl,
        coords: pickedCoordsForHome
      });
      resetHomeForm();
    });

    document.getElementById('pickOnMapBtn').addEventListener('click', () => {
      isMapPickMode = true;
      switchView('map');
      showToast('คลิกจุดบนแผนที่เพื่อปักหมุดตำแหน่งร้านใหม่');
    });

    document.getElementById('mapTogglePickModeBtn').addEventListener('click', () => {
      isMapPickMode = !isMapPickMode;
      renderFullMapView();
      if (isMapPickMode) showToast('คลิกจุดบนแผนที่เพื่อปักหมุดตำแหน่งร้านใหม่');
    });

    document.getElementById('mapNearMeBtn').addEventListener('click', () => findRestaurantsNearMe('map'));
    document.getElementById('mapUseRealGpsBtn').addEventListener('click', () => triggerRealGps(true));
    document.getElementById('mapShowThailandBtn').addEventListener('click', () => {
      nearbyFocusMode = false;
      activeMapRegion = 'ทั่วประเทศ';
      activeMapFilter = 'ทั้งหมด';
      renderFullMapView();
      if (fullMap) fullMap.fitBounds([[5.8, 97.4], [20.4, 105.5]]);
      showToast('แสดงร้านอาหารทั่วประเทศไทยบนแผนที่');
    });
    document.getElementById('closeGpsStepsBtn').addEventListener('click', () => {
      document.getElementById('gpsStepsCard').style.display = 'none';
    });

    document.getElementById('searchNearMeBtn').addEventListener('click', () => findRestaurantsNearMe('search'));
    document.getElementById('searchRadiusSelect').addEventListener('change', (e) => {
      activeRadiusKm = e.target.value;
      renderSearchView();
    });
    document.getElementById('searchSortSelect').addEventListener('change', renderSearchView);
    document.getElementById('searchViewAddBtn').addEventListener('click', openAddModal);

    const addModal = document.getElementById('addModal');
    function openAddModal() {
      modalFormRating = 5;
      updateStarPickerUI('modalStarPicker', 5);
      addModal.classList.add('open');
      addModal.setAttribute('aria-hidden', 'false');
    }
    function closeAddModal() {
      addModal.classList.remove('open');
      addModal.setAttribute('aria-hidden', 'true');
    }
    document.getElementById('closeAddModal').addEventListener('click', closeAddModal);
    document.getElementById('cancelAddModal').addEventListener('click', closeAddModal);
    addModal.addEventListener('click', (e) => { if (e.target === addModal) closeAddModal(); });

    document.getElementById('modalAddForm').addEventListener('submit', (e) => {
      e.preventDefault();
      addNewRestaurant({
        name: document.getElementById('modalRestName').value,
        category: document.getElementById('modalRestCategory').value,
        address: document.getElementById('modalRestAddress').value,
        rating: modalFormRating || 5,
        imageUrl: modalUploadedDataUrl
      });
      e.target.reset();
      modalUploadedDataUrl = '';
      document.getElementById('modalPhotoPreview').style.display = 'none';
      document.getElementById('modalDropzone').classList.remove('has-image');
      closeAddModal();
    });

    const detailModal = document.getElementById('detailModal');
    document.getElementById('closeDetailModal').addEventListener('click', closeDetailModal);
    detailModal.addEventListener('click', (e) => { if (e.target === detailModal) closeDetailModal(); });

    document.getElementById('detailFavBtn').addEventListener('click', () => {
      if (!detailOpenRestId) return;
      toggleFavorite(detailOpenRestId);
      const isFav = state.favorites.includes(detailOpenRestId);
      document.getElementById('detailFavBtn').textContent = isFav ? '💔 นำออกจากร้านโปรด' : '❤️ บันทึกร้านโปรด';
    });

    document.getElementById('detailNavigateBtn').addEventListener('click', () => {
      if (!detailOpenRestId) return;
      activeMapRestId = detailOpenRestId;
      activeMapRegion = 'ทั่วประเทศ';
      activeMapFilter = 'ทั้งหมด';
      closeDetailModal();
      switchView('map');
      showToast('กำลังคำนวณเส้นทาง GPS...');
    });

    document.getElementById('detailReviewForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!detailOpenRestId) return;
      const text = document.getElementById('detailReviewText').value.trim();
      if (!text) return;

      const rest = state.restaurants.find((r) => r.id === detailOpenRestId);
      if (!rest) return;

      rest.reviews = rest.reviews || [];
      rest.reviews.unshift({
        author: state.settings.userName,
        rating: detailRatingValue,
        date: 'เมื่อสักครู่',
        text
      });
      const prevTotal = rest.rating * rest.reviewCount;
      rest.reviewCount += 1;
      rest.rating = Number(((prevTotal + detailRatingValue) / rest.reviewCount).toFixed(1));

      state.myReviews.unshift({
        id: `myrev-${Date.now()}`,
        restaurantId: rest.id,
        restaurantName: rest.name,
        rating: detailRatingValue,
        date: 'เมื่อสักครู่',
        text
      });

      saveState();
      renderAll();
      openDetailModal(rest.id);
      showToast('ขอบคุณสำหรับรีวิว! บันทึกคะแนนของคุณแล้ว');
    });

    document.getElementById('saveSettingsBtn').addEventListener('click', () => {
      state.settings.userName = document.getElementById('settingUserName').value.trim() || 'คุณนักชิม (Foodie)';
      state.settings.favCategory = document.getElementById('settingFavCat').value;
      state.settings.notifications = document.getElementById('settingNotifToggle').checked;
      state.settings.autoDistance = document.getElementById('settingAutoDistToggle').checked;
      saveState();
      renderAll();
      showToast('บันทึกการตั้งค่าเรียบร้อยแล้ว');
    });

    document.getElementById('resetDemoBtn').addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      stopLiveGpsWatch();
      stopDriveSimulation();
      state = getDefaultState();
      activeMapRestId = 'rest-4';
      renderAll();
      renderSettingsView();
      showToast('รีเซ็ตข้อมูลเริ่มต้นทั้งหมดเรียบร้อยแล้ว');
    });
  }

  bindEvents();
  renderAll();
})();
