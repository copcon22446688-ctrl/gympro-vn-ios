// GymPro VN — Core Application Logic
(function () {
  'use strict';

  const STORAGE_KEYS = {
    theme: 'gympro_theme',
    profile: 'gympro_profile_v1',
    diary: 'gympro_diary_v1',
    customFoods: 'gympro_custom_foods_v1'
  };

  const DEFAULT_PROFILE = {
    gender: 'male',
    age: 25,
    height: 170,
    weight: 65,
    activity: 1.55,
    goal: 'maintain',
    waist: '',
    neck: '',
    hip: ''
  };

  const GOAL_CONFIG = {
    cut_fast: { delta: -500, label: 'Giảm ~0.5 kg/tuần (Giảm mỡ nhanh)', pRatio: 0.35, cRatio: 0.40, fRatio: 0.25 },
    cut: { delta: -350, label: 'Giảm ~0.35 kg/tuần (An toàn, giữ cơ)', pRatio: 0.33, cRatio: 0.42, fRatio: 0.25 },
    maintain: { delta: 0, label: 'Duy trì cân nặng & cải thiện vóc dáng', pRatio: 0.30, cRatio: 0.45, fRatio: 0.25 },
    lean_bulk: { delta: 250, label: 'Tăng cơ nạc hạn chế tích mỡ', pRatio: 0.28, cRatio: 0.50, fRatio: 0.22 },
    bulk: { delta: 450, label: 'Tăng cân & phát triển cơ mạnh mẽ', pRatio: 0.25, cRatio: 0.53, fRatio: 0.22 }
  };

  const LEVEL_LABELS = {
    beginner: 'Cơ bản',
    intermediate: 'Trung cấp',
    advanced: 'Nâng cao'
  };

  const MEAL_LABELS = {
    breakfast: 'Bữa sáng',
    lunch: 'Bữa trưa',
    dinner: 'Bữa tối',
    snack: 'Bữa phụ'
  };

  // App State
  const state = {
    activeTab: 'workouts',
    env: 'home',
    level: 'all',
    muscle: 'all',
    foodCategory: 'all',
    foodSearch: '',
    foodSort: 'default',
    profile: loadJSON(STORAGE_KEYS.profile, DEFAULT_PROFILE),
    diary: loadJSON(STORAGE_KEYS.diary, {}),
    customFoods: loadJSON(STORAGE_KEYS.customFoods, []),
    metrics: null,
    timerInterval: null,
    timerRemaining: 0,
    currentExerciseId: null
  };

  // Helpers
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? Object.assign(Array.isArray(fallback) ? [] : {}, fallback, JSON.parse(raw)) : JSON.parse(JSON.stringify(fallback));
    } catch (_) {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function getTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getTodayDiary() {
    const key = getTodayKey();
    if (!state.diary[key]) {
      state.diary[key] = { meals: [], workouts: [], waterCups: 0 };
    }
    return state.diary[key];
  }

  function saveDiary() {
    saveJSON(STORAGE_KEYS.diary, state.diary);
  }

  function normalizeVi(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();
  }

  function fmtNum(n) {
    return Math.round(n).toLocaleString('vi-VN');
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const el = document.getElementById('toastEl');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2300);
  }

  function postIosMessage(payload) {
    try {
      if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iosBridge) {
        window.webkit.messageHandlers.iosBridge.postMessage(payload);
        return true;
      }
    } catch (_) {}
    return false;
  }

  function openExternalUrl(url) {
    if (window.AndroidBridge && typeof window.AndroidBridge.openExternalUrl === 'function') {
      window.AndroidBridge.openExternalUrl(url);
    } else if (postIosMessage({ action: 'openExternalUrl', url })) {
      return;
    } else {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }

  function triggerVibrate(ms) {
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.vibrate === 'function') {
        window.AndroidBridge.vibrate(ms);
      } else if (postIosMessage({ action: 'vibrate', ms })) {
        return;
      } else if (navigator.vibrate) {
        navigator.vibrate(ms);
      }
    } catch (_) {}
  }

  function playBeep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 880;
      gain.gain.value = 0.12;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(() => { osc.stop(); ctx.close(); }, 220);
    } catch (_) {}
  }

  function fallbackThumbDataUri(label) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180" viewBox="0 0 320 180"><rect width="320" height="180" fill="#1E293B"/><text x="160" y="96" fill="#94A3B8" font-family="sans-serif" font-size="14" font-weight="700" text-anchor="middle">${escapeHtml(label)}</text></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  // ================= THEME =================
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme) || 'light';
    applyTheme(saved);
    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem(STORAGE_KEYS.theme, next);
    });
  }

  function applyTheme(mode) {
    if (mode === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.getElementById('themeIcon').innerHTML = '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>';
    } else {
      document.documentElement.removeAttribute('data-theme');
      document.getElementById('themeIcon').innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }
    postIosMessage({ action: 'themeChanged', theme: mode });
  }

  // ================= NAVIGATION =================
  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    const panel = document.getElementById('tab-' + tabName);
    const navBtn = document.querySelector(`.nav-item[data-tab="${tabName}"]`);
    if (panel) panel.classList.add('active');
    if (navBtn) navBtn.classList.add('active');

    const subtitles = {
      workouts: 'Giáo trình Tại nhà & Phòng Gym',
      health: 'Tính Calo, BMI, BMR & TDEE',
      foods: 'Bảng phân loại Calo thực phẩm',
      diary: 'Theo dõi Calo & Tập luyện hàng ngày'
    };
    document.getElementById('headerSubtitle').textContent = subtitles[tabName] || 'GymPro VN';

    if (tabName === 'diary') renderDiary();
    if (tabName === 'workouts') renderExercises();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ================= WORKOUTS & PROGRAMS =================
  function renderPrograms() {
    const programs = window.GYM_PROGRAMS.filter(p => p.env === state.env);
    document.getElementById('programCountLabel').textContent = `${programs.length} giáo trình`;
    const strip = document.getElementById('programStrip');
    strip.innerHTML = programs.map(p => `
      <article class="program-card" data-program-id="${p.id}">
        <div class="program-top">
          <span class="badge badge-${p.level}">${p.levelLabel}</span>
          <span class="badge badge-env">${p.env === 'home' ? 'Tại nhà' : 'Phòng Gym'}</span>
        </div>
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.goal)}</p>
        <div class="program-meta">
          <span>📅 ${escapeHtml(p.daysPerWeek)}</span>
          <span>⏱ ${escapeHtml(p.duration)}</span>
        </div>
      </article>
    `).join('');

    strip.querySelectorAll('.program-card').forEach(card => {
      card.addEventListener('click', () => openProgramModal(card.dataset.programId));
    });
  }

  let activeGymGuideTab = 'intermediate';
  let gymGuideExpanded = false;

  function renderGymGuide() {
    const wrap = document.getElementById('gymGuideSection');
    if (!wrap || !window.GYM_LEVEL_GUIDES) return;
    if (state.env !== 'gym') {
      wrap.style.display = 'none';
      return;
    }
    wrap.style.display = 'block';

    // Sync active guide tab when user explicitly filters Trung cấp or Nâng cao
    if (state.level === 'intermediate' || state.level === 'advanced') {
      activeGymGuideTab = state.level;
    }

    const guide = window.GYM_LEVEL_GUIDES[activeGymGuideTab];
    const shownPillars = gymGuideExpanded ? guide.pillars : guide.pillars.slice(0, 2);

    wrap.innerHTML = `
      <div class="section-head">
        <h2 class="section-title">Cẩm nang Phòng Gym (Trung cấp &amp; Nâng cao)</h2>
        <span class="section-meta">${escapeHtml(guide.badge)}</span>
      </div>
      <div class="guide-card">
        <div class="guide-tabs" role="tablist">
          <button class="guide-tab-btn ${activeGymGuideTab === 'intermediate' ? 'active-intermediate' : ''}" data-guide="intermediate" id="guideTabInt">Hướng dẫn Trung cấp</button>
          <button class="guide-tab-btn ${activeGymGuideTab === 'advanced' ? 'active-advanced' : ''}" data-guide="advanced" id="guideTabAdv">Hướng dẫn Nâng cao</button>
        </div>
        <div class="guide-head">
          <h3>${escapeHtml(guide.title)}</h3>
        </div>
        <p class="guide-summary">${escapeHtml(guide.summary)}</p>
        <div class="guide-pillars">
          ${shownPillars.map(p => `
            <div class="guide-pillar">
              <strong>${escapeHtml(p.heading)}</strong>
              <p>${escapeHtml(p.detail)}</p>
            </div>
          `).join('')}
        </div>
        <button class="guide-toggle-btn" id="toggleGuideExpandBtn">
          ${gymGuideExpanded ? 'Thu gọn hướng dẫn ▲' : 'Xem đủ 4 nguyên tắc kỹ thuật (' + (guide.pillars.length - 2) + ' mục nữa) ▼'}
        </button>
      </div>
    `;

    wrap.querySelectorAll('.guide-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeGymGuideTab = btn.dataset.guide;
        gymGuideExpanded = true;
        renderGymGuide();
      });
    });

    const toggleBtn = document.getElementById('toggleGuideExpandBtn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        gymGuideExpanded = !gymGuideExpanded;
        renderGymGuide();
      });
    }
  }

  function renderExercises() {
    const todayDone = new Set(getTodayDiary().workouts.map(w => w.id));
    const filtered = window.GYM_EXERCISES.filter(ex => {
      if (ex.env !== state.env) return false;
      if (state.level !== 'all' && ex.level !== state.level) return false;
      if (state.muscle !== 'all' && ex.muscle !== state.muscle) return false;
      return true;
    });

    document.getElementById('exerciseCountLabel').textContent = `${filtered.length} bài tập`;
    const list = document.getElementById('exerciseList');

    if (filtered.length === 0) {
      list.innerHTML = '<div class="empty-state">Chưa có bài tập khớp bộ lọc này. Hãy chọn "Mọi nhóm cơ" hoặc đổi cấp độ.</div>';
      return;
    }

    list.innerHTML = filtered.map(ex => {
      const done = todayDone.has(ex.id);
      const thumbUrl = `https://img.youtube.com/vi/${ex.videoId}/hqdefault.jpg`;
      const primaryShort = ex.muscleBreakdown && ex.muscleBreakdown.primary
        ? ex.muscleBreakdown.primary.map(m => m.replace(/\s*\([^)]*\)/g, '')).join(', ')
        : ex.muscleLabel;
      return `
        <article class="exercise-card" data-ex-id="${ex.id}">
          <div class="ex-thumb">
            <img src="${thumbUrl}" alt="${escapeHtml(ex.name)}" loading="lazy"
                 onerror="this.onerror=null;this.src='${fallbackThumbDataUri(ex.muscleLabel)}';" />
            <div class="play-pill">
              <div class="play-circle">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
              </div>
            </div>
            ${done ? '<div class="ex-done-dot" title="Đã tập hôm nay">✓</div>' : ''}
          </div>
          <div class="ex-info">
            <h3 class="ex-title">${escapeHtml(ex.name)}</h3>
            <div class="ex-target-line">Cơ chính: ${escapeHtml(primaryShort)}</div>
            <div class="ex-sub">${escapeHtml(ex.equipment)}</div>
            <div class="ex-tags">
              <span class="badge badge-${ex.level}">${LEVEL_LABELS[ex.level]}</span>
              <span class="ex-stat">${ex.sets} hiệp × ${escapeHtml(ex.reps)}</span>
              <span class="ex-stat">~${ex.calories} kcal</span>
            </div>
          </div>
        </article>
      `;
    }).join('');

    list.querySelectorAll('.exercise-card').forEach(card => {
      card.addEventListener('click', () => openExerciseModal(card.dataset.exId));
    });
  }

  function openProgramModal(programId) {
    const prog = window.GYM_PROGRAMS.find(p => p.id === programId);
    if (!prog) return;
    document.getElementById('mProgTitle').textContent = prog.title;
    document.getElementById('mProgSub').textContent = `${prog.levelLabel} · ${prog.daysPerWeek} · ${prog.duration}`;
    const body = document.getElementById('programModalBody');
    const levelGuide = prog.env === 'gym' && window.GYM_LEVEL_GUIDES ? window.GYM_LEVEL_GUIDES[prog.level] : null;

    body.innerHTML = `
      <p style="margin:0 0 12px; font-size:13.5px; color:var(--ink-secondary);">${escapeHtml(prog.goal)}</p>
      ${levelGuide ? `
        <div class="tip-box" style="margin:0 0 14px;">
          <strong>Nguyên tắc áp dụng (${escapeHtml(prog.levelLabel)}):</strong> ${escapeHtml(levelGuide.pillars[0].detail)} ${escapeHtml(levelGuide.pillars[1].detail)}
        </div>
      ` : ''}
      ${prog.schedule.map(s => `
        <div class="schedule-day">
          <div class="schedule-day-head">
            <strong>${escapeHtml(s.day)}</strong>
            <span>${escapeHtml(s.focus)}</span>
          </div>
          ${s.exerciseIds.map(id => {
            const ex = window.GYM_EXERCISES.find(e => e.id === id);
            if (!ex) return '';
            return `
              <button class="mini-ex-btn" data-open-ex="${ex.id}">
                <span>${escapeHtml(ex.name)}</span>
                <span style="font-size:11.5px; color:var(--accent);">${ex.sets}×${escapeHtml(ex.reps)} ▶</span>
              </button>
            `;
          }).join('')}
        </div>
      `).join('')}
    `;

    body.querySelectorAll('[data-open-ex]').forEach(btn => {
      btn.addEventListener('click', () => {
        closeModal('programModal');
        openExerciseModal(btn.dataset.openEx);
      });
    });

    openModal('programModal');
  }

  function openExerciseModal(exId) {
    const ex = window.GYM_EXERCISES.find(e => e.id === exId);
    if (!ex) return;
    stopRestTimer();
    state.currentExerciseId = ex.id;

    document.getElementById('mExTitle').textContent = ex.name;
    document.getElementById('mExEn').textContent = `${ex.enName} · ${LEVEL_LABELS[ex.level]} · ${ex.env === 'home' ? 'Tại nhà' : 'Phòng Gym'}`;

    const todayDone = getTodayDiary().workouts.some(w => w.id === ex.id);
    const ytUrl = `https://www.youtube.com/watch?v=${ex.videoId}`;
    const thumbUrl = `https://img.youtube.com/vi/${ex.videoId}/hqdefault.jpg`;
    const mb = ex.muscleBreakdown;

    const body = document.getElementById('exerciseModalBody');
    body.innerHTML = `
      <div class="video-box" id="videoBoxContainer">
        <div class="video-cover" id="videoCoverBtn" role="button" tabindex="0" aria-label="Phát video hướng dẫn">
          <img src="${thumbUrl}" alt="${escapeHtml(ex.name)}" onerror="this.onerror=null;this.src='${fallbackThumbDataUri(ex.name)}';" />
          <div class="video-cover-btn">
            <div class="video-cover-circle">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 21 12 7 20 7 4"/></svg>
            </div>
            <span>Nhấn để xem video hướng dẫn</span>
          </div>
        </div>
      </div>

      <div class="video-bar">
        <span>Nguồn online: <strong>${escapeHtml(ex.videoSource)} (YouTube)</strong></span>
        <button class="btn btn-secondary btn-sm" id="openYoutubeExternalBtn">Mở YouTube ↗</button>
      </div>

      <div class="ex-tags" style="margin-bottom:14px;">
        <span class="badge badge-${ex.level}">${LEVEL_LABELS[ex.level]}</span>
        <span class="ex-stat">🔁 ${ex.sets} hiệp × ${escapeHtml(ex.reps)}</span>
        <span class="ex-stat">🔥 ~${ex.calories} kcal</span>
        ${ex.tempo ? `<span class="ex-stat">⏱ Tempo ${escapeHtml(ex.tempo)}</span>` : ''}
        ${ex.rpe ? `<span class="ex-stat">⚡ ${escapeHtml(ex.rpe)}</span>` : ''}
      </div>

      ${mb ? `
        <div class="muscle-card" id="muscleBreakdownBox">
          <div class="muscle-card-title">🎯 Phân tích nhóm cơ tác động</div>
          <div class="muscle-group-row">
            <span class="muscle-group-label">Nhóm cơ chính (Vào lực nhiều nhất)</span>
            <div class="muscle-pills">
              ${mb.primary.map(m => `<span class="m-pill-primary">${escapeHtml(m)}</span>`).join('')}
            </div>
          </div>
          <div class="muscle-group-row" style="margin-bottom:0;">
            <span class="muscle-group-label">Nhóm cơ phụ &amp; ổn định (Hỗ trợ)</span>
            <div class="muscle-pills">
              ${mb.secondary.map(m => `<span class="m-pill-secondary">${escapeHtml(m)}</span>`).join('')}
            </div>
          </div>
          <p class="muscle-role"><strong>Cơ chế tác động:</strong> ${escapeHtml(mb.role)}</p>
        </div>
      ` : ''}

      <h3 style="margin:0 0 10px; font-size:14.5px;">Hướng dẫn kỹ thuật từng bước</h3>
      <ol class="step-list">
        ${ex.steps.map((step, i) => `<li><span class="step-num">${i + 1}</span><span>${escapeHtml(step)}</span></li>`).join('')}
      </ol>

      <div class="tip-box">
        <strong>Lưu ý an toàn &amp; tối ưu:</strong> ${escapeHtml(ex.tips)}
      </div>

      <div class="set-tracker">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong style="font-size:14px;">Theo dõi hiệp tập &amp; Nghỉ giữa hiệp</strong>
          <span style="font-size:12px; color:var(--ink-muted);">Nghỉ chuẩn: ${ex.restSec}s</span>
        </div>
        <div class="set-pills" id="setPillsWrap">
          ${Array.from({ length: ex.sets }, (_, idx) => `<button class="set-pill" data-set="${idx + 1}">Hiệp ${idx + 1}</button>`).join('')}
        </div>
        <div class="timer-row">
          <div>
            <div style="font-size:11.5px; color:var(--ink-muted); font-weight:600;">Đồng hồ nghỉ giữa hiệp</div>
            <div class="timer-display" id="restTimerText">${formatSec(ex.restSec)}</div>
          </div>
          <div style="display:flex; gap:6px;">
            <button class="btn btn-secondary btn-sm" id="startTimerBtn">Bắt đầu nghỉ</button>
            <button class="btn btn-secondary btn-sm" id="resetTimerBtn">Đặt lại</button>
          </div>
        </div>
      </div>

      <div style="margin-top:14px;">
        <button class="btn ${todayDone ? 'btn-health' : 'btn-primary'}" id="completeExerciseBtn" style="width:100%;">
          ${todayDone ? '✓ Đã hoàn thành hôm nay (+' + ex.calories + ' kcal)' : 'Hoàn thành bài tập (+' + ex.calories + ' kcal đốt cháy)'}
        </button>
      </div>
    `;

    // On iOS native app, open built-in SFSafariViewController for 100% reliable YouTube playback (no WKWebView Error 153);
    // on Android/Web, lazy embed YouTube iframe inline.
    document.getElementById('videoCoverBtn').addEventListener('click', () => {
      if (postIosMessage({ action: 'playVideo', videoId: ex.videoId, url: ytUrl, title: ex.name })) {
        return;
      }
      const box = document.getElementById('videoBoxContainer');
      const embedUrl = `https://www.youtube.com/embed/${ex.videoId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;
      box.innerHTML = `<iframe src="${embedUrl}" title="${escapeHtml(ex.name)}" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    });

    document.getElementById('openYoutubeExternalBtn').addEventListener('click', () => openExternalUrl(ytUrl));

    // Set check pills
    document.querySelectorAll('#setPillsWrap .set-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        pill.classList.toggle('done');
        if (pill.classList.contains('done')) {
          startRestTimer(ex.restSec);
        }
      });
    });

    document.getElementById('startTimerBtn').addEventListener('click', () => startRestTimer(ex.restSec));
    document.getElementById('resetTimerBtn').addEventListener('click', () => {
      stopRestTimer();
      document.getElementById('restTimerText').textContent = formatSec(ex.restSec);
    });

    document.getElementById('completeExerciseBtn').addEventListener('click', () => {
      const today = getTodayDiary();
      const idx = today.workouts.findIndex(w => w.id === ex.id);
      if (idx === -1) {
        today.workouts.push({
          id: ex.id,
          name: ex.name,
          calories: ex.calories,
          time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
        });
        saveDiary();
        triggerVibrate(80);
        showToast(`Đã ghi nhận ${ex.name} (-${ex.calories} kcal)`);
      } else {
        today.workouts.splice(idx, 1);
        saveDiary();
        showToast('Đã bỏ đánh dấu bài tập hôm nay');
      }
      renderExercises();
      renderDiary();
      openExerciseModal(ex.id);
    });

    openModal('exerciseModal');
  }

  function formatSec(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function startRestTimer(seconds) {
    stopRestTimer();
    state.timerRemaining = seconds;
    const display = document.getElementById('restTimerText');
    if (display) display.textContent = formatSec(state.timerRemaining);
    state.timerInterval = setInterval(() => {
      state.timerRemaining--;
      const el = document.getElementById('restTimerText');
      if (!el) { stopRestTimer(); return; }
      if (state.timerRemaining <= 0) {
        stopRestTimer();
        el.textContent = 'Hết giờ!';
        playBeep();
        triggerVibrate(280);
        showToast('Hết giờ nghỉ — Tiếp tục hiệp tiếp theo!');
      } else {
        el.textContent = formatSec(state.timerRemaining);
      }
    }, 1000);
  }

  function stopRestTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  // ================= HEALTH & CALORIE CALCULATOR =================
  function initHealthForm() {
    const p = state.profile;
    document.getElementById('hGender').value = p.gender;
    document.getElementById('hAge').value = p.age;
    document.getElementById('hHeight').value = p.height;
    document.getElementById('hWeight').value = p.weight;
    document.getElementById('hActivity').value = String(p.activity);
    document.getElementById('hGoal').value = p.goal;
    document.getElementById('hWaist').value = p.waist || '';
    document.getElementById('hNeck').value = p.neck || '';
    document.getElementById('hHip').value = p.hip || '';

    const ids = ['hGender', 'hAge', 'hHeight', 'hWeight', 'hActivity', 'hGoal', 'hWaist', 'hNeck', 'hHip'];
    ids.forEach(id => {
      document.getElementById(id).addEventListener('input', onHealthChange);
      document.getElementById(id).addEventListener('change', onHealthChange);
    });

    calculateAndRenderHealth();
  }

  function onHealthChange() {
    state.profile = {
      gender: document.getElementById('hGender').value,
      age: clamp(parseFloat(document.getElementById('hAge').value) || 25, 12, 95),
      height: clamp(parseFloat(document.getElementById('hHeight').value) || 170, 120, 230),
      weight: clamp(parseFloat(document.getElementById('hWeight').value) || 65, 30, 220),
      activity: parseFloat(document.getElementById('hActivity').value) || 1.55,
      goal: document.getElementById('hGoal').value,
      waist: document.getElementById('hWaist').value,
      neck: document.getElementById('hNeck').value,
      hip: document.getElementById('hHip').value
    };
    saveJSON(STORAGE_KEYS.profile, state.profile);
    calculateAndRenderHealth();
    if (state.activeTab === 'diary') renderDiary();
  }

  function clamp(v, min, max) {
    return Math.min(Math.max(v, min), max);
  }

  function calculateAndRenderHealth() {
    const p = state.profile;
    document.getElementById('hipFieldWrap').style.display = p.gender === 'female' ? 'flex' : 'none';

    const hMeters = p.height / 100;
    const bmi = p.weight / (hMeters * hMeters);

    // Asian WHO BMI Classification (IDI & WPRO)
    let bmiStatus = 'Bình thường', bmiClass = 'badge-beginner';
    if (bmi < 18.5) { bmiStatus = 'Thiếu cân (Gầy)'; bmiClass = 'badge-env'; }
    else if (bmi < 23.0) { bmiStatus = 'Cân đối (Chuẩn)'; bmiClass = 'badge-beginner'; }
    else if (bmi < 25.0) { bmiStatus = 'Thừa cân (Tiền béo phì)'; bmiClass = 'badge-intermediate'; }
    else if (bmi < 30.0) { bmiStatus = 'Béo phì độ I'; bmiClass = 'badge-advanced'; }
    else { bmiStatus = 'Béo phì độ II'; bmiClass = 'badge-advanced'; }

    // Mifflin-St Jeor BMR
    const bmr = p.gender === 'male'
      ? (10 * p.weight) + (6.25 * p.height) - (5 * p.age) + 5
      : (10 * p.weight) + (6.25 * p.height) - (5 * p.age) - 161;

    const tdee = bmr * p.activity;
    const goalCfg = GOAL_CONFIG[p.goal] || GOAL_CONFIG.maintain;
    const minSafe = p.gender === 'male' ? 1500 : 1200;
    const targetCal = Math.max(minSafe, Math.round(tdee + goalCfg.delta));

    // Macros
    const protG = Math.round((targetCal * goalCfg.pRatio) / 4);
    const carbG = Math.round((targetCal * goalCfg.cRatio) / 4);
    const fatG = Math.round((targetCal * goalCfg.fRatio) / 9);

    // Ideal Body Weight (Devine) & Healthy Range (Asian BMI 18.5 - 22.9)
    const heightInches = p.height / 2.54;
    const ibw = p.gender === 'male'
      ? 50 + 2.3 * Math.max(0, heightInches - 60)
      : 45.5 + 2.3 * Math.max(0, heightInches - 60);
    const minHealthy = (18.5 * hMeters * hMeters).toFixed(1);
    const maxHealthy = (22.9 * hMeters * hMeters).toFixed(1);

    // Water Recommendation (Liters)
    const activityBonus = p.activity >= 1.55 ? 0.45 : (p.activity >= 1.375 ? 0.25 : 0);
    const waterLiters = Math.max(1.8, (p.weight * 0.035) + activityBonus);
    const waterCups = Math.round(waterLiters / 0.25);

    // US Navy Body Fat % (optional)
    const waist = parseFloat(p.waist);
    const neck = parseFloat(p.neck);
    const hip = parseFloat(p.hip);
    let bodyFat = null;
    if (p.gender === 'male' && waist > neck && waist > 40 && neck > 20) {
      bodyFat = 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(p.height)) - 450;
    } else if (p.gender === 'female' && waist > 40 && neck > 20 && hip > 50 && (waist + hip - neck) > 0) {
      bodyFat = 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.22100 * Math.log10(p.height)) - 450;
    }
    if (bodyFat !== null && (bodyFat < 3 || bodyFat > 65 || isNaN(bodyFat))) bodyFat = null;

    // Heart Rate Zones
    const maxHr = 220 - p.age;
    const fatBurnLow = Math.round(maxHr * 0.6);
    const fatBurnHigh = Math.round(maxHr * 0.7);
    const cardioHigh = Math.round(maxHr * 0.85);

    state.metrics = { bmi, bmr, tdee, targetCal, protG, carbG, fatG, waterLiters, waterCups };

    // Render DOM
    document.getElementById('resBmi').textContent = bmi.toFixed(1);
    const badgeEl = document.getElementById('resBmiBadge');
    badgeEl.textContent = bmiStatus;
    badgeEl.className = `badge ${bmiClass}`;

    // Map BMI (14 -> 34) linearly to match 4.5 / 4.5 / 2 / 5 / 4 segments
    const pointerPct = clamp(((bmi - 14) / 20) * 100, 2, 98);
    document.getElementById('bmiPointer').style.left = `${pointerPct}%`;

    document.getElementById('resBmr').innerHTML = `${fmtNum(bmr)} <small>kcal</small>`;
    document.getElementById('resTdee').innerHTML = `${fmtNum(tdee)} <small>kcal</small>`;
    document.getElementById('resTargetCal').innerHTML = `${fmtNum(targetCal)} <small>kcal</small>`;
    document.getElementById('resGoalDesc').textContent = goalCfg.label;
    document.getElementById('resIbw').innerHTML = `${ibw.toFixed(1)} <small>kg</small>`;
    document.getElementById('resHealthyRange').textContent = `Khoảng chuẩn: ${minHealthy} - ${maxHealthy} kg`;
    document.getElementById('resWater').innerHTML = `${waterLiters.toFixed(1)} <small>lít</small>`;
    document.getElementById('resWaterCups').textContent = `Khoảng ${waterCups} ly (250ml)`;

    if (bodyFat !== null) {
      document.getElementById('resBodyFat').innerHTML = `${bodyFat.toFixed(1)} <small>%</small>`;
      let bfCat = 'Bình thường';
      if (p.gender === 'male') {
        bfCat = bodyFat < 14 ? 'Săn chắc (Vận động viên)' : bodyFat < 18 ? 'Thể hình đẹp (Fit)' : bodyFat < 25 ? 'Trung bình' : 'Mỡ cao — nên giảm mỡ';
      } else {
        bfCat = bodyFat < 21 ? 'Săn chắc (Vận động viên)' : bodyFat < 25 ? 'Thể hình đẹp (Fit)' : bodyFat < 32 ? 'Trung bình' : 'Mỡ cao — nên giảm mỡ';
      }
      document.getElementById('resBodyFatDesc').textContent = bfCat;
    } else {
      document.getElementById('resBodyFat').innerHTML = `— <small>%</small>`;
      document.getElementById('resBodyFatDesc').textContent = p.gender === 'female' ? 'Nhập eo, cổ & mông để tính' : 'Nhập vòng eo & cổ để tính';
    }

    document.getElementById('macroRatioLabel').textContent = `${Math.round(goalCfg.pRatio * 100)}% P · ${Math.round(goalCfg.cRatio * 100)}% C · ${Math.round(goalCfg.fRatio * 100)}% F`;
    document.getElementById('macroBar').innerHTML = `
      <div class="macro-p" style="width:${goalCfg.pRatio * 100}%"></div>
      <div class="macro-c" style="width:${goalCfg.cRatio * 100}%"></div>
      <div class="macro-f" style="width:${goalCfg.fRatio * 100}%"></div>
    `;
    document.getElementById('resProt').textContent = `${protG}g`;
    document.getElementById('resProtKcal').textContent = `${fmtNum(protG * 4)} kcal`;
    document.getElementById('resCarb').textContent = `${carbG}g`;
    document.getElementById('resCarbKcal').textContent = `${fmtNum(carbG * 4)} kcal`;
    document.getElementById('resFat').textContent = `${fatG}g`;
    document.getElementById('resFatKcal').textContent = `${fmtNum(fatG * 9)} kcal`;

    document.getElementById('resMaxHr').textContent = `Tối đa: ${maxHr} bpm`;
    document.getElementById('resFatBurnHr').textContent = `${fatBurnLow} - ${fatBurnHigh} bpm`;
    document.getElementById('resCardioHr').textContent = `${fatBurnHigh} - ${cardioHigh} bpm`;
  }

  // ================= FOODS DATABASE =================
  function getAllFoods() {
    return [...state.customFoods, ...window.GYM_FOODS];
  }

  function initFoodTab() {
    const row = document.getElementById('foodCategoryRow');
    row.innerHTML = window.FOOD_CATEGORIES.map(c => `
      <button class="chip ${c.id === 'all' ? 'active' : ''}" data-cat="${c.id}">${escapeHtml(c.label)}</button>
    `).join('');

    row.querySelectorAll('.chip').forEach(btn => {
      btn.addEventListener('click', () => {
        row.querySelectorAll('.chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.foodCategory = btn.dataset.cat;
        renderFoods();
      });
    });

    document.getElementById('foodSearchInput').addEventListener('input', e => {
      state.foodSearch = e.target.value;
      renderFoods();
    });

    document.getElementById('foodSortSelect').addEventListener('change', e => {
      state.foodSort = e.target.value;
      renderFoods();
    });

    document.getElementById('openCustomFoodBtn').addEventListener('click', () => openModal('customFoodModal'));
    document.getElementById('customFoodForm').addEventListener('submit', e => {
      e.preventDefault();
      const item = {
        id: 'cf-' + Date.now(),
        name: document.getElementById('cfName').value.trim(),
        category: document.getElementById('cfCategory').value,
        unit: document.getElementById('cfUnit').value.trim() || '1 phần',
        kcal: parseFloat(document.getElementById('cfKcal').value) || 0,
        p: parseFloat(document.getElementById('cfProt').value) || 0,
        c: parseFloat(document.getElementById('cfCarb').value) || 0,
        f: parseFloat(document.getElementById('cfFat').value) || 0,
        note: 'Thực phẩm do bạn tự thêm'
      };
      state.customFoods.unshift(item);
      saveJSON(STORAGE_KEYS.customFoods, state.customFoods);
      e.target.reset();
      document.getElementById('cfUnit').value = '1 phần';
      closeModal('customFoodModal');
      renderFoods();
      showToast(`Đã thêm "${item.name}" vào danh sách`);
    });

    renderFoods();
  }

  function renderFoods() {
    const q = normalizeVi(state.foodSearch);
    let list = getAllFoods().filter(f => {
      if (state.foodCategory !== 'all' && f.category !== state.foodCategory) return false;
      if (q && !normalizeVi(f.name + ' ' + f.note).includes(q)) return false;
      return true;
    });

    if (state.foodSort === 'kcal_asc') list.sort((a, b) => a.kcal - b.kcal);
    else if (state.foodSort === 'kcal_desc') list.sort((a, b) => b.kcal - a.kcal);
    else if (state.foodSort === 'prot_desc') list.sort((a, b) => b.p - a.p);

    document.getElementById('foodCountLabel').textContent = `${list.length} thực phẩm`;
    const container = document.getElementById('foodList');

    if (list.length === 0) {
      container.innerHTML = '<div class="empty-state">Không tìm thấy thực phẩm phù hợp. Bạn có thể bấm "+ Tự thêm" để lưu món riêng.</div>';
      return;
    }

    const catMap = Object.fromEntries(window.FOOD_CATEGORIES.map(c => [c.id, c.label]));
    container.innerHTML = list.map(f => `
      <div class="food-card">
        <div class="food-main">
          <div class="food-name">${escapeHtml(f.name)}</div>
          <div class="food-unit">${escapeHtml(f.unit)} · ${escapeHtml(catMap[f.category] || '')}</div>
          <div class="food-macros">
            <span class="mp">Đạm ${f.p}g</span>
            <span class="mc">Carb ${f.c}g</span>
            <span class="mf">Béo ${f.f}g</span>
          </div>
          ${f.note ? `<div class="food-note">${escapeHtml(f.note)}</div>` : ''}
        </div>
        <div class="food-right">
          <div class="kcal-badge">${Math.round(f.kcal)} <small>kcal</small></div>
          <button class="add-btn" data-log-food="${f.id}" title="Thêm vào nhật ký hôm nay" aria-label="Thêm ${escapeHtml(f.name)}">+</button>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('[data-log-food]').forEach(btn => {
      btn.addEventListener('click', () => openFoodLogModal(btn.dataset.logFood));
    });
  }

  function openFoodLogModal(foodId) {
    const food = getAllFoods().find(f => f.id === foodId);
    if (!food) return;

    document.getElementById('mFoodTitle').textContent = food.name;
    const body = document.getElementById('foodLogModalBody');
    body.innerHTML = `
      <div style="font-size:13px; color:var(--ink-muted); margin-bottom:14px;">
        Khẩu phần chuẩn: <strong>${escapeHtml(food.unit)}</strong> (${food.kcal} kcal)
      </div>
      <div class="form-grid" style="margin-bottom:14px;">
        <div class="form-field">
          <label for="logQty">Số lượng khẩu phần</label>
          <input id="logQty" class="input" type="number" step="0.25" min="0.25" max="20" value="1" />
        </div>
        <div class="form-field">
          <label for="logMealSlot">Bữa ăn</label>
          <select id="logMealSlot" class="select">
            <option value="breakfast">Bữa sáng</option>
            <option value="lunch" selected>Bữa trưa</option>
            <option value="dinner">Bữa tối</option>
            <option value="snack">Bữa phụ</option>
          </select>
        </div>
      </div>
      <div class="macro-legend" style="margin-bottom:16px;">
        <div class="macro-item"><span>Tổng Calo</span><strong id="previewKcal" style="color:var(--accent);">${Math.round(food.kcal)}</strong><span>kcal</span></div>
        <div class="macro-item"><span>Đạm / Carb</span><strong id="previewPC">${food.p}g / ${food.c}g</strong><span>P / C</span></div>
        <div class="macro-item"><span>Chất béo</span><strong id="previewF">${food.f}g</strong><span>Fat</span></div>
      </div>
      <button class="btn btn-primary" id="confirmLogFoodBtn">Thêm vào nhật ký hôm nay</button>
    `;

    const qtyInput = document.getElementById('logQty');
    qtyInput.addEventListener('input', () => {
      const q = Math.max(0.1, parseFloat(qtyInput.value) || 0);
      document.getElementById('previewKcal').textContent = Math.round(food.kcal * q);
      document.getElementById('previewPC').textContent = `${(food.p * q).toFixed(1)}g / ${(food.c * q).toFixed(1)}g`;
      document.getElementById('previewF').textContent = `${(food.f * q).toFixed(1)}g`;
    });

    document.getElementById('confirmLogFoodBtn').addEventListener('click', () => {
      const qty = Math.max(0.1, parseFloat(qtyInput.value) || 1);
      const meal = document.getElementById('logMealSlot').value;
      const today = getTodayDiary();
      today.meals.push({
        logId: 'm-' + Date.now(),
        foodId: food.id,
        name: food.name,
        unit: food.unit,
        qty,
        meal,
        kcal: Math.round(food.kcal * qty),
        p: +(food.p * qty).toFixed(1),
        c: +(food.c * qty).toFixed(1),
        f: +(food.f * qty).toFixed(1)
      });
      saveDiary();
      closeModal('foodLogModal');
      showToast(`Đã thêm ${food.name} (+${Math.round(food.kcal * qty)} kcal)`);
      renderDiary();
    });

    openModal('foodLogModal');
  }

  // ================= DAILY DIARY =================
  function renderDiary() {
    if (!state.metrics) calculateAndRenderHealth();
    const today = getTodayDiary();
    const m = state.metrics;

    const dateObj = new Date();
    document.getElementById('todayDateLabel').textContent = dateObj.toLocaleDateString('vi-VN', { weekday: 'short', day: '2-digit', month: '2-digit' });

    const eaten = today.meals.reduce((s, item) => s + item.kcal, 0);
    const burned = today.workouts.reduce((s, w) => s + w.calories, 0);
    const totalP = today.meals.reduce((s, i) => s + i.p, 0);
    const totalC = today.meals.reduce((s, i) => s + i.c, 0);
    const totalF = today.meals.reduce((s, i) => s + i.f, 0);

    const netCal = eaten - burned;
    const remaining = m.targetCal - netCal;

    document.getElementById('diaryTarget').textContent = `${fmtNum(m.targetCal)} kcal`;
    document.getElementById('diaryEaten').textContent = `${fmtNum(eaten)} kcal`;
    document.getElementById('diaryBurned').textContent = `-${fmtNum(burned)} kcal`;

    const remEl = document.getElementById('diaryRemaining');
    const remLabel = document.getElementById('diaryRemainingLabel');
    const ring = document.getElementById('calRingCircle');
    const circumference = 2 * Math.PI * 50; // 314.16

    if (remaining >= 0) {
      remEl.textContent = fmtNum(remaining);
      remEl.style.color = 'var(--ink)';
      remLabel.textContent = 'kcal còn lại';
      ring.style.stroke = 'var(--accent)';
    } else {
      remEl.textContent = `+${fmtNum(Math.abs(remaining))}`;
      remEl.style.color = 'var(--danger)';
      remLabel.textContent = 'kcal vượt mục tiêu';
      ring.style.stroke = 'var(--danger)';
    }

    const ratio = clamp(Math.max(0, netCal) / Math.max(1, m.targetCal), 0, 1);
    ring.style.strokeDashoffset = (circumference * (1 - ratio)).toFixed(2);

    // Macro Progress
    document.getElementById('dProtText').textContent = `${Math.round(totalP)}/${m.protG}g`;
    document.getElementById('dCarbText').textContent = `${Math.round(totalC)}/${m.carbG}g`;
    document.getElementById('dFatText').textContent = `${Math.round(totalF)}/${m.fatG}g`;
    document.getElementById('dProtFill').style.width = `${clamp((totalP / Math.max(1, m.protG)) * 100, 0, 100)}%`;
    document.getElementById('dCarbFill').style.width = `${clamp((totalC / Math.max(1, m.carbG)) * 100, 0, 100)}%`;
    document.getElementById('dFatFill').style.width = `${clamp((totalF / Math.max(1, m.fatG)) * 100, 0, 100)}%`;

    // Water Tracker
    const targetCups = Math.max(8, m.waterCups);
    const currentCups = today.waterCups || 0;
    document.getElementById('waterStatusLabel').textContent = `${(currentCups * 0.25).toFixed(2)} / ${m.waterLiters.toFixed(1)} lít (${currentCups} ly 250ml)`;
    const cupsWrap = document.getElementById('waterCups');
    cupsWrap.innerHTML = Array.from({ length: Math.max(targetCups, currentCups) }, (_, idx) =>
      `<button class="cup ${idx < currentCups ? 'filled' : ''}" data-cup="${idx + 1}" aria-label="Ly nước ${idx + 1}"></button>`
    ).join('');
    cupsWrap.querySelectorAll('.cup').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = parseInt(btn.dataset.cup, 10);
        today.waterCups = (today.waterCups === val) ? val - 1 : val;
        saveDiary();
        renderDiary();
      });
    });

    // Meals Breakdown
    const mealsWrap = document.getElementById('diaryMealsContainer');
    if (today.meals.length === 0) {
      mealsWrap.innerHTML = '<div class="empty-state card">Chưa có món ăn nào hôm nay. Hãy chọn thực phẩm từ mục <strong>Thực phẩm</strong> để tính calo nạp vào.</div>';
    } else {
      mealsWrap.innerHTML = Object.keys(MEAL_LABELS).map(slot => {
        const items = today.meals.filter(i => i.meal === slot);
        if (!items.length) return '';
        const slotSum = items.reduce((s, i) => s + i.kcal, 0);
        return `
          <div class="meal-group">
            <div class="meal-head">
              <span>${MEAL_LABELS[slot]}</span>
              <span>${fmtNum(slotSum)} kcal</span>
            </div>
            ${items.map(item => `
              <div class="log-item">
                <div class="log-item-info">
                  <strong>${escapeHtml(item.name)}</strong>
                  <span>${item.qty} × ${escapeHtml(item.unit)} · P ${item.p}g · C ${item.c}g · F ${item.f}g</span>
                </div>
                <div style="display:flex; align-items:center; gap:6px;">
                  <strong style="color:var(--accent); font-size:13.5px;">${item.kcal} kcal</strong>
                  <button class="del-btn" data-del-meal="${item.logId}" aria-label="Xóa món">×</button>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      }).join('');

      mealsWrap.querySelectorAll('[data-del-meal]').forEach(btn => {
        btn.addEventListener('click', () => {
          today.meals = today.meals.filter(i => i.logId !== btn.dataset.delMeal);
          saveDiary();
          renderDiary();
          showToast('Đã xóa khỏi nhật ký');
        });
      });
    }

    // Completed Workouts Today
    document.getElementById('doneWorkoutCount').textContent = `${today.workouts.length} bài`;
    const wWrap = document.getElementById('diaryWorkoutsContainer');
    if (today.workouts.length === 0) {
      wWrap.innerHTML = '<div class="empty-state card">Chưa hoàn thành bài tập nào hôm nay. Mở mục <strong>Giáo trình</strong> và bắt đầu tập nhé!</div>';
    } else {
      wWrap.innerHTML = today.workouts.map(w => `
        <div class="log-item">
          <div class="log-item-info">
            <strong>✓ ${escapeHtml(w.name)}</strong>
            <span>Hoàn thành lúc ${escapeHtml(w.time || '')}</span>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <strong style="color:var(--health); font-size:13.5px;">-${w.calories} kcal</strong>
            <button class="del-btn" data-del-workout="${w.id}" aria-label="Xóa bài tập">×</button>
          </div>
        </div>
      `).join('');

      wWrap.querySelectorAll('[data-del-workout]').forEach(btn => {
        btn.addEventListener('click', () => {
          today.workouts = today.workouts.filter(w => w.id !== btn.dataset.delWorkout);
          saveDiary();
          renderDiary();
          renderExercises();
        });
      });
    }
  }

  // ================= MODALS & ANDROID BACK =================
  function openModal(id) {
    document.getElementById(id).classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('open');
    if (id === 'exerciseModal') {
      stopRestTimer();
      // Destroy iframe so video audio stops immediately on close
      const box = document.getElementById('videoBoxContainer');
      if (box) box.innerHTML = '';
    }
    const anyOpen = document.querySelector('.modal-backdrop.open');
    if (!anyOpen) document.body.style.overflow = '';
  }

  // Called by Android MainActivity on back button press
  window.handleAndroidBack = function () {
    const openBackdrop = document.querySelector('.modal-backdrop.open');
    if (openBackdrop) {
      closeModal(openBackdrop.id);
      return true;
    }
    if (state.activeTab !== 'workouts') {
      switchTab('workouts');
      return true;
    }
    return false;
  };

  // ================= BOOTSTRAP =================
  function init() {
    initTheme();

    // Bottom nav
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Environment toggle (Home vs Gym)
    document.querySelectorAll('.seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.env = btn.dataset.env;
        renderPrograms();
        renderGymGuide();
        renderExercises();
      });
    });

    // Level chips
    document.querySelectorAll('#levelFilterRow .chip').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#levelFilterRow .chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.level = btn.dataset.level;
        renderGymGuide();
        renderExercises();
      });
    });

    // Muscle chips
    document.querySelectorAll('#muscleFilterRow .chip').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#muscleFilterRow .chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.muscle = btn.dataset.muscle;
        renderExercises();
      });
    });

    // Water buttons
    document.getElementById('waterPlusBtn').addEventListener('click', () => {
      const t = getTodayDiary();
      t.waterCups = (t.waterCups || 0) + 1;
      saveDiary();
      renderDiary();
    });
    document.getElementById('waterMinusBtn').addEventListener('click', () => {
      const t = getTodayDiary();
      t.waterCups = Math.max(0, (t.waterCups || 0) - 1);
      saveDiary();
      renderDiary();
    });
    document.getElementById('quickAddFoodBtn').addEventListener('click', () => switchTab('foods'));

    // Modal close buttons & backdrop clicks
    ['exerciseModal', 'programModal', 'foodLogModal', 'customFoodModal'].forEach(id => {
      const modal = document.getElementById(id);
      modal.addEventListener('click', e => {
        if (e.target === modal) closeModal(id);
      });
    });
    document.getElementById('closeExerciseModal').addEventListener('click', () => closeModal('exerciseModal'));
    document.getElementById('closeProgramModal').addEventListener('click', () => closeModal('programModal'));
    document.getElementById('closeFoodLogModal').addEventListener('click', () => closeModal('foodLogModal'));
    document.getElementById('closeCustomFoodModal').addEventListener('click', () => closeModal('customFoodModal'));

    renderPrograms();
    renderGymGuide();
    renderExercises();
    initHealthForm();
    initFoodTab();
    renderDiary();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
