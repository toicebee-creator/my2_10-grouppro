(() => {
  const STORAGE_KEY = 'foodreview_state_v1';
  const DATA = window.FOODREVIEW_DATA;

  // Fallback SVG data-URI food cards for categories without photo files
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
    'อาหารไทย': 'assets/thai-stirfry.jpg',
    'อาหารญี่ปุ่น': 'assets/sushi-set.svg',
    'อาหารอีสาน': 'assets/somtum-esan.jpg',
    'อาหารทะเล': 'assets/thai-kruabanna.jpg',
    'ของหวาน': 'assets/strawberry-bingsu.jpg',
    'ฟาสต์ฟู้ด': 'assets/hero-steak.jpg',
    'คาเฟ่': 'assets/cafe-mnp.jpg'
  };

  function getDefaultState() {
    return {
      restaurants: JSON.parse(JSON.stringify(DATA.restaurants)),
      favorites: [...DATA.initialFavorites],
      myReviews: JSON.parse(JSON.stringify(DATA.initialMyReviews)),
      userLocation: { name: 'สยาม / ปทุมวัน', x: 36, y: 63 },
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
      return {
        restaurants: Array.isArray(parsed.restaurants) && parsed.restaurants.length ? parsed.restaurants : getDefaultState().restaurants,
        favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [...DATA.initialFavorites],
        myReviews: Array.isArray(parsed.myReviews) ? parsed.myReviews : getDefaultState().myReviews,
        userLocation: parsed.userLocation || { name: 'สยาม / ปทุมวัน', x: 36, y: 63 },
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
  let activeMapFilter = 'ทั้งหมด';
  let activeMapRestId = 'rest-4'; // ร้านครัวบ้านนา highlighted initially on mini map
  let detailOpenRestId = null;
  let detailRatingValue = 5;
  let homeFormRating = 0;
  let modalFormRating = 5;
  let homeUploadedDataUrl = '';
  let modalUploadedDataUrl = '';
  let pickedCoordsForHome = null;
  let isMapPickMode = false;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors cleanly
    }
  }

  // ===== Helpers =====
  function formatReviewCount(num) {
    if (num >= 1000) {
      const k = (num / 1000).toFixed(1).replace(/\.0$/, '');
      return `${k}k รีวิว`;
    }
    return `${num} รีวิว`;
  }

  function calcDistanceKm(rest) {
    if (!state.settings.autoDistance) return rest.distanceKm;
    // Keep original distance at default Siam/Pathumwan location so numbers match mockup accurately
    if (state.userLocation.x === 36 && state.userLocation.y === 63 && typeof rest.distanceKm === 'number') {
      return rest.distanceKm;
    }
    const dx = (rest.mapX - state.userLocation.x) * 0.065;
    const dy = (rest.mapY - state.userLocation.y) * 0.055;
    const dist = Math.max(0.3, Math.sqrt(dx * dx + dy * dy));
    return Number(dist.toFixed(1));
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
    }, 3000);
  }

  function getImageFallbackForCategory(category) {
    const fallback = CATEGORY_FALLBACKS[category];
    if (fallback) return fallback;
    return createSvgFoodFallback(category || 'ร้านอาหาร', '#F4A836', '#C86D2D', '🍽️');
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

    if (viewName === 'search') renderSearchView();
    if (viewName === 'map') renderFullMapView();
    if (viewName === 'reviews') renderMyReviewsView();
    if (viewName === 'settings') renderSettingsView();
  }

  // ===== Restaurant Card Builder =====
  function createRestaurantCard(rest) {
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

    // Show user-added restaurants first if any, plus weekly featured up to 3 cards matching mockup
    const userAdded = state.restaurants.filter((r) => r.isUserAdded);
    const weekly = state.restaurants.filter((r) => r.featuredWeekly && !r.isUserAdded);
    const toDisplay = [...userAdded, ...weekly].slice(0, 3);

    toDisplay.forEach((rest) => {
      grid.appendChild(createRestaurantCard(rest));
    });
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

  function createPinSvg(isActive) {
    const fill = isActive ? '#D94330' : '#E85D4A';
    const size = isActive ? 32 : 26;
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" style="filter: drop-shadow(0 3px 5px rgba(45,20,10,0.28));">
        <path d="M16 2C9.9 2 5 6.9 5 13c0 8.2 11 17 11 17s11-8.8 11-17c0-6.1-4.9-11-11-11z" fill="${fill}" stroke="#FFFFFF" stroke-width="2"/>
        <circle cx="16" cy="12.5" r="4" fill="#FFFFFF"/>
      </svg>
    `;
  }

  function updateRouteSvg(pathEl, svgW, svgH, ux, uy, tx, ty) {
    const x1 = (ux / 100) * svgW;
    const y1 = (uy / 100) * svgH;
    const x2 = (tx / 100) * svgW;
    const y2 = (ty / 100) * svgH;
    const cx = (x1 + x2) / 2 + (y2 - y1) * 0.25;
    const cy = (y1 + y2) / 2 - (x2 - x1) * 0.18;
    pathEl.setAttribute('d', `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`);
  }

  function renderMiniMap() {
    const pinsHost = document.getElementById('miniMapPins');
    const userDot = document.getElementById('miniUserDot');
    const routePath = document.getElementById('miniRoutePath');
    pinsHost.innerHTML = '';

    userDot.style.left = `${state.userLocation.x}%`;
    userDot.style.top = `${state.userLocation.y}%`;

    const visiblePins = state.restaurants.slice(0, 6);
    let activeRest = state.restaurants.find((r) => r.id === activeMapRestId) || state.restaurants[0];

    visiblePins.forEach((rest) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isAct = rest.id === activeRest.id;
      btn.className = `map-pin ${isAct ? 'active' : ''}`;
      btn.style.left = `${rest.mapX}%`;
      btn.style.top = `${rest.mapY}%`;
      btn.title = `${rest.name} (${rest.rating} ★)`;
      btn.innerHTML = createPinSvg(isAct);
      btn.addEventListener('click', () => {
        activeMapRestId = rest.id;
        renderMiniMap();
      });
      pinsHost.appendChild(btn);
    });

    if (activeRest) {
      updateRouteSvg(routePath, 400, 220, state.userLocation.x, state.userLocation.y, activeRest.mapX, activeRest.mapY);
      const popupImg = document.getElementById('miniPopupImg');
      popupImg.dataset.fallbackApplied = '';
      popupImg.src = activeRest.image;
      popupImg.onerror = () => handleImgError(popupImg, activeRest.category);
      document.getElementById('miniPopupName').textContent = activeRest.name;
      document.getElementById('miniPopupRating').textContent = Number(activeRest.rating).toFixed(1);
      document.getElementById('miniPopupCount').textContent = `(${formatReviewCount(activeRest.reviewCount)})`;
      document.getElementById('miniPopupDist').textContent = `${calcDistanceKm(activeRest)} กม.`;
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
          (r.address && r.address.toLowerCase().includes(q)) ||
          (r.description && r.description.toLowerCase().includes(q))
      );
    }

    if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'distance') list.sort((a, b) => calcDistanceKm(a) - calcDistanceKm(b));
    else if (sortBy === 'reviews') list.sort((a, b) => b.reviewCount - a.reviewCount);

    summaryTitle.textContent = activeSearchQuery.trim()
      ? `ผลการค้นหา "${activeSearchQuery.trim()}" (${list.length} ร้าน)`
      : `${activeCategoryFilter === 'ทั้งหมด' ? 'ร้านอาหารทั้งหมด' : activeCategoryFilter} (${list.length} ร้าน)`;

    grid.innerHTML = '';
    if (!list.length) {
      grid.innerHTML = `
        <div class="panel-card" style="grid-column:1/-1;text-align:center;padding:38px 20px">
          <div style="font-size:36px;margin-bottom:8px">🍽️</div>
          <h4 style="margin-bottom:6px">ไม่พบร้านอาหารที่ตรงกับเงื่อนไข</h4>
          <p style="font-size:13px;color:var(--muted);margin-bottom:14px">ลองเปลี่ยนคำค้นหา หมวดหมู่ หรือเพิ่มร้านอาหารนี้เข้าสู่ระบบได้เลย</p>
          <button type="button" class="btn-submit-gold" id="emptyClearBtn">แสดงร้านทั้งหมด</button>
        </div>
      `;
      grid.querySelector('#emptyClearBtn').addEventListener('click', () => {
        activeCategoryFilter = 'ทั้งหมด';
        activeSearchQuery = '';
        document.getElementById('globalSearchInput').value = '';
        document.getElementById('clearSearchBtn').classList.remove('visible');
        renderSearchView();
      });
      return;
    }

    list.forEach((rest) => grid.appendChild(createRestaurantCard(rest)));
  }

  // ===== Full GPS Map View =====
  function renderFullMapView() {
    const pillsHost = document.getElementById('mapFilterPills');
    const listHost = document.getElementById('fullMapList');
    const pinsHost = document.getElementById('fullMapPins');
    const userDot = document.getElementById('fullUserDot');
    const routePath = document.getElementById('fullRoutePath');
    const banner = document.getElementById('mapRouteBanner');
    const stage = document.getElementById('fullMapStage');
    const pickHint = document.getElementById('mapPickHint');

    stage.classList.toggle('picking-mode', isMapPickMode);
    pickHint.style.display = isMapPickMode ? 'block' : 'none';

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
    if (activeMapFilter !== 'ทั้งหมด') {
      list = list.filter((r) => r.category === activeMapFilter || (r.tags && r.tags.includes(activeMapFilter)));
    }
    list.sort((a, b) => calcDistanceKm(a) - calcDistanceKm(b));

    const selected = list.find((r) => r.id === activeMapRestId) || list[0] || state.restaurants[0];
    if (selected) activeMapRestId = selected.id;

    userDot.style.left = `${state.userLocation.x}%`;
    userDot.style.top = `${state.userLocation.y}%`;

    listHost.innerHTML = `<div style="font-size:13.5px;font-weight:700;padding:2px 4px">ร้านใกล้คุณ (${list.length})</div>`;
    pinsHost.innerHTML = '';

    list.forEach((rest) => {
      const isAct = selected && rest.id === selected.id;
      const dist = calcDistanceKm(rest);

      const item = document.createElement('button');
      item.type = 'button';
      item.className = `map-list-item ${isAct ? 'active' : ''}`;
      item.innerHTML = `
        <img src="${escapeHtml(rest.image)}" alt="${escapeHtml(rest.name)}" />
        <div style="min-width:0;flex:1">
          <div style="font-size:13.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(rest.name)}</div>
          <div style="font-size:11.5px;color:var(--muted);margin:2px 0">${escapeHtml(rest.category)} • ★ ${Number(rest.rating).toFixed(1)}</div>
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

      const pin = document.createElement('button');
      pin.type = 'button';
      pin.className = `map-pin ${isAct ? 'active' : ''}`;
      pin.style.left = `${rest.mapX}%`;
      pin.style.top = `${rest.mapY}%`;
      pin.innerHTML = `
        ${createPinSvg(isAct)}
        <span style="position:absolute;left:50%;top:-22px;transform:translateX(-50%);background:rgba(58,37,22,0.9);color:#fff;font-size:10.5px;font-weight:600;padding:2px 7px;border-radius:999px;white-space:nowrap;display:${isAct ? 'block' : 'none'}">
          ${escapeHtml(rest.name)}
        </span>
      `;
      pin.addEventListener('click', (e) => {
        e.stopPropagation();
        activeMapRestId = rest.id;
        renderFullMapView();
      });
      pinsHost.appendChild(pin);
    });

    if (selected) {
      updateRouteSvg(routePath, 800, 560, state.userLocation.x, state.userLocation.y, selected.mapX, selected.mapY);
      const dist = calcDistanceKm(selected);
      const driveMin = Math.max(3, Math.round(dist * 4.5));
      const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selected.name + ' ' + (selected.address || 'กรุงเทพฯ'))}`;

      banner.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px">
          <img src="${escapeHtml(selected.image)}" alt="${escapeHtml(selected.name)}" style="width:52px;height:52px;border-radius:11px;object-fit:cover" />
          <div>
            <div style="font-size:14.5px;font-weight:700">${escapeHtml(selected.name)}</div>
            <div style="font-size:12px;color:var(--muted)">
              เส้นทาง GPS จาก <strong>${escapeHtml(state.userLocation.name)}</strong> •
              <strong style="color:var(--blue-gps)">${dist} กม.</strong> (ประมาณ ${driveMin} นาที)
            </div>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn-cancel" id="bannerDetailBtn">ดูรีวิวและรายละเอียด</button>
          <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-nav-brown" style="text-decoration:none">นำทาง Google Maps ↗</a>
        </div>
      `;
      const bImg = banner.querySelector('img');
      bImg.addEventListener('error', () => handleImgError(bImg, selected.category));
      banner.querySelector('#bannerDetailBtn').addEventListener('click', () => openDetailModal(selected.id));
    }
  }

  // ===== My Reviews View =====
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
            <div style="font-size:11.5px;color:var(--muted)">${escapeHtml(rest.category)} • ★ ${Number(rest.rating).toFixed(1)} • ${calcDistanceKm(rest)} กม.</div>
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

  // ===== Settings View =====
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
      <span class="tag-pill" style="background:var(--gold-soft)">★ ${Number(rest.rating).toFixed(1)} (${formatReviewCount(rest.reviewCount)})</span>
      <span class="tag-pill" style="background:var(--bg-cream)">📍 ${dist} กม.</span>
      <span class="tag-pill" style="background:var(--bg-cream)">🕒 ${escapeHtml(rest.hours || '10:00 - 21:00 น.')}</span>
    `;
    document.getElementById('detailModalTitle').textContent = rest.name;
    document.getElementById('detailAddress').textContent = `ที่ตั้ง: ${rest.address || 'กรุงเทพมหานคร'} • ราคาเฉลี่ย ${rest.priceRange || '฿฿'}`;
    document.getElementById('detailDesc').textContent = rest.description || 'ร้านอาหารบรรยากาศดี รสชาติอร่อยถูกปาก พร้อมให้บริการทุกวัน';

    const favBtn = document.getElementById('detailFavBtn');
    favBtn.textContent = isFav ? '💔 นำออกจากร้านโปรด' : '❤️ บันทึกร้านโปรด';

    document.getElementById('detailGoogleMapsLink').href =
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(rest.name + ' ' + (rest.address || 'กรุงเทพฯ'))}`;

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

  // ===== Star Picker Helper =====
  function updateStarPickerUI(containerId, val) {
    const buttons = document.querySelectorAll(`#${containerId} .star-pick-btn`);
    buttons.forEach((btn) => {
      const btnVal = Number(btn.dataset.val);
      btn.classList.toggle('active', btnVal <= val);
    });
  }

  function bindStarPicker(containerId, onSelect) {
    const container = document.getElementById(containerId);
    container.querySelectorAll('.star-pick-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = Number(btn.dataset.val);
        updateStarPickerUI(containerId, val);
        onSelect(val);
      });
    });
  }

  // ===== Image Upload Dropzone Helper =====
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
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        applyFile(e.dataTransfer.files[0]);
      }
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

  // ===== Add Restaurant Logic =====
  function addNewRestaurant({ name, category, address, rating, imageUrl, coords }) {
    const cleanName = name.trim();
    const cleanCat = category || 'อาหารไทย';
    const cleanAddress = address.trim() || 'กรุงเทพมหานคร';
    const finalRating = rating > 0 ? rating : 5;

    const mapX = coords ? coords.x : Math.round(20 + Math.random() * 62);
    const mapY = coords ? coords.y : Math.round(20 + Math.random() * 60);

    const newId = `rest-user-${Date.now()}`;
    const newRest = {
      id: newId,
      name: cleanName,
      category: cleanCat,
      tags: [cleanCat],
      rating: finalRating,
      reviewCount: 1,
      distanceKm: 0.9,
      image: imageUrl || getImageFallbackForCategory(cleanCat),
      address: cleanAddress,
      hours: '10:00 - 21:00 น.',
      priceRange: '฿฿ (100 - 300 บาท)',
      description: `ร้านอาหารแนะนำโดย ${state.settings.userName} • หมวด${cleanCat}`,
      mapX,
      mapY,
      featuredWeekly: true,
      isUserAdded: true,
      reviews: [
        {
          author: state.settings.userName,
          rating: finalRating,
          date: 'เมื่อสักครู่',
          text: `แนะนำร้าน ${cleanName} (${cleanCat}) ย่าน ${cleanAddress}`
        }
      ]
    };

    newRest.distanceKm = calcDistanceKm(newRest);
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
    updateReviewBadge();
    renderAll();
    showToast(`เพิ่มร้าน "${cleanName}" สำเร็จแล้ว!`);
  }

  // ===== Location & GPS =====
  function updateLocationDisplay() {
    document.getElementById('currentLocationText').textContent = state.userLocation.name;
  }

  function triggerRealGps() {
    if (!navigator.geolocation) {
      showToast('เบราว์เซอร์ไม่รองรับ GPS — ใช้ตำแหน่งจำลองกรุงเทพฯ แทน');
      return;
    }
    showToast('กำลังค้นหาตำแหน่ง GPS ปัจจุบัน...');
    navigator.geolocation.getCurrentPosition(
      () => {
        state.userLocation = { name: 'GPS ปัจจุบันของคุณ', x: 44, y: 55 };
        saveState();
        updateLocationDisplay();
        renderAll();
        showToast('อัปเดตตำแหน่ง GPS เรียบร้อยแล้ว');
      },
      () => {
        state.userLocation = { name: 'สยาม / ปทุมวัน (GPS)', x: 36, y: 63 };
        saveState();
        updateLocationDisplay();
        renderAll();
        showToast('ใช้ตำแหน่งย่านสยาม / ปทุมวัน (ไม่สามารถเข้าถึง GPS จริงได้)');
      },
      { timeout: 5000 }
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
    // Sidebar nav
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

    // Top search & Step 1 search
    const globalSearch = document.getElementById('globalSearchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    const guideSearch = document.getElementById('guideSearchInput');

    function applySearchQuery(val, jumpToSearch) {
      activeSearchQuery = val;
      globalSearch.value = val;
      guideSearch.value = val;
      clearSearchBtn.classList.toggle('visible', val.length > 0);
      if (jumpToSearch) {
        switchView('search');
      } else if (currentView === 'search') {
        renderSearchView();
      }
    }

    globalSearch.addEventListener('input', (e) => {
      applySearchQuery(e.target.value, false);
    });
    globalSearch.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applySearchQuery(globalSearch.value, true);
      }
    });

    clearSearchBtn.addEventListener('click', () => {
      applySearchQuery('', currentView === 'search');
    });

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

    // Popovers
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

    document.querySelectorAll('#districtOptions .popover-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.userLocation = {
          name: btn.dataset.district,
          x: Number(btn.dataset.x),
          y: Number(btn.dataset.y)
        };
        saveState();
        closeAllPopovers();
        renderAll();
        showToast(`เปลี่ยนตำแหน่งเป็น "${state.userLocation.name}"`);
      });
    });

    document.getElementById('detectGpsBtn').addEventListener('click', () => {
      closeAllPopovers();
      triggerRealGps();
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

    // Home CTA buttons
    document.getElementById('heroMapBtn').addEventListener('click', () => switchView('map'));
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
    document.getElementById('miniRecenterBtn').addEventListener('click', triggerRealGps);

    // Guide steps actions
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

    // Home Add Restaurant Panel
    const homePanel = document.getElementById('homeAddPanel');
    document.getElementById('toggleHomeAddPanel').addEventListener('click', () => {
      homePanel.classList.toggle('collapsed');
    });
    document.getElementById('expandHomeAddBtn').addEventListener('click', () => {
      homePanel.classList.remove('collapsed');
      document.getElementById('homeRestName').focus();
    });

    bindStarPicker('homeStarPicker', (val) => {
      homeFormRating = val;
    });
    bindStarPicker('modalStarPicker', (val) => {
      modalFormRating = val;
    });
    bindStarPicker('detailStarPicker', (val) => {
      detailRatingValue = val;
    });

    setupDropzone('homeDropzone', 'homePhotoInput', 'homePhotoPreview', 'homePhotoRemoveBtn', (url) => {
      homeUploadedDataUrl = url;
    });
    setupDropzone('modalDropzone', 'modalPhotoInput', 'modalPhotoPreview', 'modalPhotoRemoveBtn', (url) => {
      modalUploadedDataUrl = url;
    });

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

    // Pick location on Full Map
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

    document.getElementById('fullMapStage').addEventListener('click', (e) => {
      if (!isMapPickMode || e.target.closest('.map-pin') || e.target.closest('.map-route-banner')) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = Math.max(8, Math.min(92, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
      const y = Math.max(10, Math.min(82, Math.round(((e.clientY - rect.top) / rect.height) * 100)));
      pickedCoordsForHome = { x, y };
      isMapPickMode = false;
      switchView('home');
      const addrInput = document.getElementById('homeRestAddress');
      if (!addrInput.value.trim()) {
        addrInput.value = `ปักหมุดพิกัดแผนที่ (${x}%, ${y}%) ย่าน${state.userLocation.name}`;
      }
      document.getElementById('homeAddPanel').classList.remove('collapsed');
      document.getElementById('homeRestName').focus();
      showToast('บันทึกหมุดพิกัดจากแผนที่แล้ว กรอกข้อมูลร้านต่อได้เลย');
    });

    document.getElementById('mapUseRealGpsBtn').addEventListener('click', triggerRealGps);

    // Search view controls
    document.getElementById('searchSortSelect').addEventListener('change', renderSearchView);
    document.getElementById('searchViewAddBtn').addEventListener('click', openAddModal);

    // Modal Add Restaurant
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
    addModal.addEventListener('click', (e) => {
      if (e.target === addModal) closeAddModal();
    });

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

    // Detail Modal controls
    const detailModal = document.getElementById('detailModal');
    document.getElementById('closeDetailModal').addEventListener('click', closeDetailModal);
    detailModal.addEventListener('click', (e) => {
      if (e.target === detailModal) closeDetailModal();
    });

    document.getElementById('detailFavBtn').addEventListener('click', () => {
      if (!detailOpenRestId) return;
      toggleFavorite(detailOpenRestId);
      const isFav = state.favorites.includes(detailOpenRestId);
      document.getElementById('detailFavBtn').textContent = isFav ? '💔 นำออกจากร้านโปรด' : '❤️ บันทึกร้านโปรด';
    });

    document.getElementById('detailNavigateBtn').addEventListener('click', () => {
      if (!detailOpenRestId) return;
      activeMapRestId = detailOpenRestId;
      closeDetailModal();
      switchView('map');
      showToast('เริ่มนำทาง GPS ไปยังร้านที่คุณเลือกแล้ว');
    });

    document.getElementById('detailReviewForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!detailOpenRestId) return;
      const text = document.getElementById('detailReviewText').value.trim();
      if (!text) return;

      const rest = state.restaurants.find((r) => r.id === detailOpenRestId);
      if (!rest) return;

      const newRev = {
        author: state.settings.userName,
        rating: detailRatingValue,
        date: 'เมื่อสักครู่',
        text
      };

      rest.reviews = rest.reviews || [];
      rest.reviews.unshift(newRev);
      // Update weighted rating smoothly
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

    // Settings controls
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
      state = getDefaultState();
      activeMapRestId = 'rest-4';
      renderAll();
      renderSettingsView();
      showToast('รีเซ็ตข้อมูลเริ่มต้นทั้งหมดเรียบร้อยแล้ว');
    });
  }

  // Initialize
  bindEvents();
  renderAll();
})();
