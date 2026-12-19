/* ==========================================================================
   Melody Kids — Core Application Logic
   - Collapsible (Extend / Minimize) Age Picker (collapsed by default)
   - Automatic Age Calculation from Child's Birthdate (1–36m, then 4–10y)
   - Cloudflare Pages Functions + D1 Database Sync (/api/sync) with offline fallback
   - Anti-Repetition Daily 3-Game Engine, 320-Game Library, Timer & Journal
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'cung_be_kham_pha_v4';
  const DEFAULT_FAMILY_KEY = 'MELODY-FAMILY';
  const CHILD_AVATARS = ['👶', '🐯', '🐻', '🐰', '🦊', '🐱', '🐼', '🌸'];

  const SKILL_META = {
    'Giác quan':         { color: '#0EA5E9', bg: '#E0F2FE', text: '#0369A1', icon: '✨' },
    'Vận động thô':      { color: '#F97316', bg: '#FFEDD5', text: '#C2410C', icon: '🏃' },
    'Vận động tinh':     { color: '#EC4899', bg: '#FCE7F3', text: '#BE185D', icon: '🖐️' },
    'Ngôn ngữ':          { color: '#8B5CF6', bg: '#EDE9FE', text: '#6D28D9', icon: '💬' },
    'Tư duy':            { color: '#2563EB', bg: '#DBEAFE', text: '#1D4ED8', icon: '🧠' },
    'Sáng tạo':          { color: '#EAB308', bg: '#FEF9C3', text: '#A16207', icon: '🎨' },
    'Khoa học & STEM':   { color: '#10B981', bg: '#D1FAE5', text: '#047857', icon: '🔬' },
    'Cảm xúc & Dân gian':{ color: '#E86A4A', bg: '#FFE8E0', text: '#B94326', icon: '💛' }
  };

  const PREP_META = {
    '0-prep': { label: 'Chơi ngay (0 đạo cụ)', short: '⚡ Chơi ngay', bg: '#DCFCE7', text: '#166534' },
    'home':   { label: 'Đồ sẵn trong nhà',     short: '🏠 Đồ sẵn có',  bg: '#FEF3C7', text: '#92400E' },
    'craft':  { label: 'Chuẩn bị nhẹ 2–5p',    short: '✂️ Chuẩn bị nhẹ', bg: '#E0E7FF', text: '#3730A3' }
  };

  const SLOT_META = [
    { label: 'Buổi Sáng', sub: 'Khởi động năng lượng', badgeBg: '#FEF3C7', badgeText: '#B45309', icon: '☀️', prefTime: 'Sáng' },
    { label: 'Buổi Chiều', sub: 'Khám phá & sáng tạo', badgeBg: '#E0F2FE', badgeText: '#0369A1', icon: '🌤️', prefTime: 'Chiều' },
    { label: 'Buổi Tối', sub: 'Gắn kết & êm dịu',      badgeBg: '#EDE9FE', badgeText: '#6D28D9', icon: '🌙', prefTime: 'Tối' }
  ];

  const MONTH_STAGES = [
    { label: '1–3m Sơ sinh',     from: 1,  to: 3,  milestone: 'Tập trung thị giác tương phản, ngóc đầu khi nằm sấp, phản xạ mỉm cười và làm quen giọng nói ba mẹ.' },
    { label: '4–6m Tập lật',     from: 4,  to: 6,  milestone: 'Lật nghiêng, với cầm nắm đồ vật, cười thành tiếng và thích thú với trò chơi ú òa.' },
    { label: '7–9m Tập ngồi',    from: 7,  to: 9,  milestone: 'Ngồi vững, bò trườn khám phá, hiểu vật vẫn tồn tại khi bị che khuất và nhón đồ bằng ngón tay.' },
    { label: '10–12m Tập đứng',  from: 10, to: 12, milestone: 'Đi men quanh ghế, bắt chước cử chỉ vẫy tay, thả đồ vào hộp và bật âm đầu tiên.' },
    { label: '13–18m Tập đi',    from: 13, to: 18, milestone: 'Bước đi độc lập, thích đóng mở nắp, rót xúc Montessori và chỉ tay gọi tên đồ vật quen.' },
    { label: '19–24m Bùng nổ từ',from: 19, to: 24, milestone: 'Ghép cụm 2 từ, phân loại màu sắc, chơi đóng vai chăm sóc thú bông và nhảy bật tại chỗ.' },
    { label: '25–30m Khám phá',  from: 25, to: 30, milestone: 'Đếm 1–5, nhận diện hình học, gọi tên cảm xúc vui buồn và hào hứng với thí nghiệm nhỏ.' },
    { label: '31–36m Tiền mẫu giáo', from: 31, to: 36, milestone: 'Kể chuyện nối câu, cắt dán an toàn, chơi luật đơn giản và rèn kỹ năng tự lập.' }
  ];

  const YEAR_MILESTONES = {
    4:  '4 tuổi: Giàu trí tưởng tượng, thích nhập vai, đặt câu hỏi "tại sao", làm quen quy luật và trò chơi dân gian.',
    5:  '5 tuổi: Sẵn sàng tiền tiểu học — lập trình không màn hình, bản đồ kho báu, thí nghiệm khoa học và phối hợp nhóm.',
    6:  '6 tuổi: Tư duy logic rõ nét — mật mã hình vẽ, cờ chiến thuật, nối chữ tiếng Việt và sáng tác truyện tranh mini.',
    7:  '7 tuổi: Khám phá STEM sâu hơn — cầu giấy chịu lực, la bàn nổi, quản lý ngân sách nhỏ và diễn đạt thuyết trình.',
    8:  '8 tuổi: Tư duy phản biện và thiết kế — chế tạo dù/thuyền, bản đồ tư duy Mindmap, mã nhị phân và cờ tư duy.',
    9:  '9 tuổi: Giải quyết vấn đề đa bước — Escape Room toán học, tranh biện 2 phút, đánh tàu chiến tọa độ và làm việc nhóm.',
    10: '10 tuổi: Tự chủ sáng tạo — thiết kế thương hiệu cá nhân, thí nghiệm vật lý quang/âm học và các thử thách đồng đội.'
  };

  const WEEK_DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

  const ALL_GAMES = Array.isArray(window.GAMES_DB) ? window.GAMES_DB : [];
  const GAME_BY_ID = {};
  ALL_GAMES.forEach(function (g) { GAME_BY_ID[g.id] = g; });

  function getTodayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function defaultBirthDateMonthsAgo(monthsAgo) {
    const d = new Date();
    d.setMonth(d.getMonth() - monthsAgo);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function computeAgeFromBirthDate(birthDateStr) {
    if (!birthDateStr || !/^\d{4}-\d{2}-\d{2}$/.test(birthDateStr)) return null;
    const parts = birthDateStr.split('-').map(Number);
    const dob = new Date(parts[0], parts[1] - 1, parts[2]);
    if (isNaN(dob.getTime())) return null;
    const now = new Date();
    let totalMonths = (now.getFullYear() - dob.getFullYear()) * 12 + (now.getMonth() - dob.getMonth());
    if (now.getDate() < dob.getDate()) totalMonths--;
    if (totalMonths < 1) totalMonths = 1;
    if (totalMonths <= 36) {
      return { ageMode: 'month', ageValue: totalMonths, exactMonths: totalMonths };
    }
    const years = Math.min(10, Math.max(4, Math.ceil(totalMonths / 12)));
    return { ageMode: 'year', ageValue: years, exactMonths: totalMonths };
  }

  function formatDateVN(isoDate) {
    if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return '';
    const p = isoDate.split('-');
    return p[2] + '/' + p[1] + '/' + p[0];
  }

  function createDefaultChild(name, birthDate) {
    const dob = birthDate || defaultBirthDateMonthsAgo(14);
    const calc = computeAgeFromBirthDate(dob) || { ageMode: 'month', ageValue: 14 };
    return {
      id: 'kid_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
      avatar: '👶',
      name: name || 'Bé nhà mình',
      birthDate: dob,
      autoAge: true,
      ageMode: calc.ageMode,
      ageValue: calc.ageValue,
      playedIds: [],
      favoriteIds: [],
      dailyDate: '',
      dailySlots: [],
      dailyCompleted: [],
      journal: []
    };
  }

  function loadState() {
    const fallbackChild = createDefaultChild('Bé nhà mình', defaultBirthDateMonthsAgo(14));
    const base = {
      children: [fallbackChild],
      activeChildId: fallbackChild.id,
      activeTab: 'daily',
      soundEnabled: true,
      instantOnlyDaily: false,
      agePickerExpanded: false, // MINIMIZED by default!
      familyKey: DEFAULT_FAMILY_KEY,
      lastSyncedAt: '',
      selectedWeekDay: (new Date().getDay() + 6) % 7,
      libSearch: '',
      libMatchAge: true,
      libSkill: 'ALL',
      libPrep: 'ALL',
      libSpace: 'ALL',
      libStatus: 'ALL',
      libLimit: 24
    };
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.children) || parsed.children.length === 0) return base;
      const merged = Object.assign({}, base, parsed);
      merged.agePickerExpanded = false; // Always open clean & minimized
      if (!merged.familyKey || normalizeFamilyKey(merged.familyKey).length < 4) {
        merged.familyKey = DEFAULT_FAMILY_KEY;
      }
      if (!merged.children.some(function (c) { return c.id === merged.activeChildId; })) {
        merged.activeChildId = merged.children[0].id;
      }
      return merged;
    } catch (e) {
      return base;
    }
  }

  let state = loadState();
  let syncDebounceTimer = null;
  let deleteConfirmArmed = false;
  let userMutatedLocally = false;
  let cloudState = { mode: 'local', message: 'Đang kết nối Cloudflare D1...' };

  function hasLocalCustomData() {
    if (!Array.isArray(state.children) || state.children.length === 0) return false;
    if (state.children.length > 1) return true;
    const c = state.children[0];
    if (!c) return false;
    if (c.name && c.name !== 'Bé nhà mình') return true;
    if (c.avatar && c.avatar !== '👶') return true;
    if (Array.isArray(c.playedIds) && c.playedIds.length > 0) return true;
    if (Array.isArray(c.favoriteIds) && c.favoriteIds.length > 0) return true;
    if (Array.isArray(c.journal) && c.journal.length > 0) return true;
    return false;
  }

  function isCloudEndpointAvailable() {
    try {
      const proto = window.location && window.location.protocol;
      const host = window.location && window.location.hostname;
      if (proto !== 'https:') return false;
      if (!host || host === 'localhost' || host === '127.0.0.1') return false;
      return true;
    } catch (e) {
      return false;
    }
  }

  function saveState(skipCloudPush, immediateCloudPush) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
    if (!skipCloudPush) {
      userMutatedLocally = true;
      if (state.familyKey && state.familyKey.length >= 4 && isCloudEndpointAvailable()) {
        clearTimeout(syncDebounceTimer);
        if (immediateCloudPush) {
          pushToCloudflareD1(true);
        } else {
          syncDebounceTimer = setTimeout(function () {
            pushToCloudflareD1(true);
          }, 400);
        }
      }
    }
  }

  function refreshAllAutoAges() {
    let changed = false;
    state.children.forEach(function (c) {
      if (c.autoAge !== false && c.birthDate) {
        const calc = computeAgeFromBirthDate(c.birthDate);
        if (calc && (c.ageMode !== calc.ageMode || c.ageValue !== calc.ageValue)) {
          c.ageMode = calc.ageMode;
          c.ageValue = calc.ageValue;
          changed = true;
        }
      }
    });
    if (changed) saveState(true);
  }

  // ==================== CLOUDFLARE D1 SYNC ====================
  function updateCloudStatusUI() {
    const dot = document.getElementById('cloud-status-dot');
    const label = document.getElementById('cloud-status-label');
    const box = document.getElementById('cloud-sync-status-box');
    const keyIn = document.getElementById('cloud-family-key-input');

    if (keyIn && document.activeElement !== keyIn) {
      keyIn.value = state.familyKey || '';
    }

    if (dot && label) {
      if (cloudState.mode === 'synced') {
        dot.className = 'w-2 h-2 rounded-full bg-emerald-500';
        label.textContent = 'D1 Đã đồng bộ';
      } else if (cloudState.mode === 'syncing') {
        dot.className = 'w-2 h-2 rounded-full bg-sky-500 animate-pulse';
        label.textContent = 'Đang đồng bộ...';
      } else if (cloudState.mode === 'error') {
        dot.className = 'w-2 h-2 rounded-full bg-rose-500';
        label.textContent = 'D1 Cục bộ';
      } else {
        dot.className = 'w-2 h-2 rounded-full bg-amber-400';
        label.textContent = state.familyKey ? 'D1 Sẵn sàng' : 'Cloudflare D1';
      }
    }
    if (box) {
      box.textContent = 'Trạng thái: ' + cloudState.message + (state.lastSyncedAt ? ' (Lần cuối: ' + state.lastSyncedAt + ')' : '');
    }
  }

  function normalizeFamilyKey(raw) {
    return String(raw || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 48);
  }

  async function pushToCloudflareD1(silent) {
    const key = normalizeFamilyKey(state.familyKey);
    if (!key || key.length < 4) {
      if (!silent) showToast('Vui lòng nhập Mã gia đình (tối thiểu 4 ký tự).', 'warn');
      return;
    }
    if (!isCloudEndpointAvailable()) {
      cloudState = {
        mode: 'local',
        message: 'Đã lưu Mã gia đình "' + key + '" cục bộ. Khi triển khai lên Cloudflare Pages + D1, dữ liệu sẽ tự động đồng bộ qua /api/sync.'
      };
      updateCloudStatusUI();
      if (!silent) showToast('💾 Đã lưu mã "' + key + '" cục bộ (kết nối D1 kích hoạt khi deploy Cloudflare Pages).', 'info');
      return;
    }

    cloudState = { mode: 'syncing', message: 'Đang đẩy dữ liệu lên Cloudflare D1...' };
    updateCloudStatusUI();
    try {
      const bodyStr = JSON.stringify({
        familyKey: key,
        state: {
          children: state.children,
          activeChildId: state.activeChildId,
          instantOnlyDaily: state.instantOnlyDaily
        }
      });
      const res = await fetch('/api/sync', {
        method: 'POST',
        keepalive: bodyStr.length < 60000,
        headers: { 'Content-Type': 'application/json' },
        body: bodyStr
      });
      const ctype = (res.headers.get('content-type') || '').toLowerCase();
      if (!ctype.includes('application/json')) throw new Error('Phản hồi không phải JSON từ /api/sync');
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'Lỗi máy chủ D1');
      state.lastSyncedAt = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      saveState(true);
      cloudState = { mode: 'synced', message: 'Đã đồng bộ an toàn với Cloudflare D1 (Mã: ' + key + ').' };
      updateCloudStatusUI();
      if (!silent) showToast('☁️ Đã lưu và đồng bộ lên Cloudflare D1!', 'success');
    } catch (err) {
      cloudState = { mode: 'error', message: 'Không kết nối được /api/sync (' + err.message + '). Dữ liệu vẫn được bảo lưu cục bộ.' };
      updateCloudStatusUI();
      if (!silent) showToast('Chưa kết nối được Cloudflare D1, dữ liệu đã lưu cục bộ.', 'warn');
    }
  }

  async function pullFromCloudflareD1(silent, isInitialBoot) {
    const key = normalizeFamilyKey(state.familyKey);
    if (!key || key.length < 4) {
      if (!silent) showToast('Vui lòng nhập Mã gia đình để tải từ D1.', 'warn');
      return;
    }
    if (!isCloudEndpointAvailable()) {
      cloudState = {
        mode: 'local',
        message: 'Bản xem trước đang chạy cục bộ (không kết nối máy chủ D1 riêng). Hãy dùng nút Xuất/Nhập JSON hoặc deploy lên Cloudflare Pages.'
      };
      updateCloudStatusUI();
      if (!silent) showToast('Bản xem trước dùng dữ liệu cục bộ; đồng bộ D1 hoạt động khi chạy trên Cloudflare Pages.', 'info');
      return;
    }

    const mutatedBefore = userMutatedLocally;
    cloudState = { mode: 'syncing', message: 'Đang tải dữ liệu từ Cloudflare D1...' };
    updateCloudStatusUI();
    try {
      const res = await fetch('/api/sync?familyKey=' + encodeURIComponent(key));
      const ctype = (res.headers.get('content-type') || '').toLowerCase();
      if (!ctype.includes('application/json')) throw new Error('Phản hồi không phải JSON từ /api/sync');
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'Lỗi đọc D1');
      if (isInitialBoot && userMutatedLocally && !mutatedBefore) {
        return;
      }
      if (data.found && data.state && Array.isArray(data.state.children) && data.state.children.length > 0) {
        state.children = data.state.children;
        state.activeChildId = data.state.activeChildId || state.children[0].id;
        if (typeof data.state.instantOnlyDaily === 'boolean') {
          state.instantOnlyDaily = data.state.instantOnlyDaily;
        }
        refreshAllAutoAges();
        ensureDailyDeck(getActiveChild(), false, true);
        state.lastSyncedAt = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
        saveState(true);
        cloudState = { mode: 'synced', message: 'Đã tải dữ liệu mới nhất từ Cloudflare D1 (Mã: ' + key + ').' };
        renderAll();
        if (!silent) showToast('☁️ Đã đồng bộ hồ sơ & lịch sử chơi từ Cloudflare D1!', 'success');
      } else if (isInitialBoot && hasLocalCustomData()) {
        await pushToCloudflareD1(true);
      } else {
        cloudState = { mode: 'local', message: 'Kết nối D1 sẵn sàng (Mã: ' + key + '). Mọi chỉnh sửa sẽ tự động đồng bộ lên D1.' };
        updateCloudStatusUI();
        if (!silent) showToast('Mã "' + key + '" chưa có dữ liệu trên D1 — mọi chỉnh sửa sẽ tự lưu lên D1.', 'info');
      }
    } catch (err) {
      cloudState = { mode: 'error', message: 'Không thể tải từ D1 (' + err.message + ').' };
      updateCloudStatusUI();
      if (!silent) showToast('Không thể kết nối /api/sync trên máy chủ hiện tại.', 'warn');
    }
  }

  // ==================== CORE HELPERS ====================
  function getActiveChild() {
    return state.children.find(function (c) { return c.id === state.activeChildId; }) || state.children[0];
  }

  function getAgeLabel(child) {
    if (child.ageMode === 'month') return child.ageValue + ' tháng tuổi';
    return child.ageValue + ' tuổi';
  }

  function getMilestoneText(child) {
    if (child.ageMode === 'month') {
      const st = MONTH_STAGES.find(function (s) { return child.ageValue >= s.from && child.ageValue <= s.to; });
      return st ? st.milestone : '';
    }
    return YEAR_MILESTONES[child.ageValue] || '';
  }

  function isGameEligible(game, ageMode, ageValue) {
    if (ageMode === 'month') {
      return game.minMonth <= ageValue && game.maxMonth >= ageValue;
    }
    const startM = (ageValue - 1) * 12 + 1;
    const endM = ageValue * 12;
    return game.minMonth <= endM && game.maxMonth >= startM;
  }

  function getEligibleGames(child, instantOnly) {
    let pool = ALL_GAMES.filter(function (g) {
      return isGameEligible(g, child.ageMode, child.ageValue);
    });
    if (instantOnly) {
      const fast = pool.filter(function (g) { return g.prep === '0-prep' || g.prep === 'home'; });
      if (fast.length >= 3) pool = fast;
    }
    return pool;
  }

  function seededShuffle(arr, seed) {
    const copy = arr.slice();
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    for (let i = copy.length - 1; i > 0; i--) {
      s = (s * 16807) % 2147483647;
      const j = s % (i + 1);
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function randomShuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function pickNonRepeatingGames(child, count, excludeIds, preferInstant) {
    const pool = getEligibleGames(child, preferInstant);
    const excludeSet = new Set(excludeIds || []);
    const playedSet = new Set(child.playedIds || []);

    const unplayed = randomShuffle(pool.filter(function (g) {
      return !excludeSet.has(g.id) && !playedSet.has(g.id);
    }));
    const playedFallback = randomShuffle(pool.filter(function (g) {
      return !excludeSet.has(g.id) && playedSet.has(g.id);
    }));
    const ordered = unplayed.concat(playedFallback);

    const chosen = [];
    const usedSkills = new Set();

    for (let slotIdx = 0; slotIdx < count; slotIdx++) {
      const prefTime = SLOT_META[slotIdx] ? SLOT_META[slotIdx].prefTime : 'Bất kỳ';
      let idx = ordered.findIndex(function (g) {
        return !usedSkills.has(g.skill) && (g.timeOfDay === prefTime || g.timeOfDay === 'Bất kỳ');
      });
      if (idx === -1) {
        idx = ordered.findIndex(function (g) { return !usedSkills.has(g.skill); });
      }
      if (idx === -1 && ordered.length > 0) idx = 0;
      if (idx !== -1) {
        const picked = ordered.splice(idx, 1)[0];
        chosen.push(picked.id);
        usedSkills.add(picked.skill);
      }
    }
    return chosen;
  }

  function ensureDailyDeck(child, forceRefresh, skipCloudPush) {
    const today = getTodayKey();
    const eligibleSet = new Set(getEligibleGames(child, state.instantOnlyDaily).map(function (g) { return g.id; }));
    const validExisting = (child.dailySlots || []).filter(function (id) { return eligibleSet.has(id); });

    if (forceRefresh || child.dailyDate !== today || validExisting.length < 3) {
      const prevIds = forceRefresh ? child.dailySlots : [];
      let picked = pickNonRepeatingGames(child, 3, prevIds, state.instantOnlyDaily);
      if (picked.length < 3) {
        picked = pickNonRepeatingGames(child, 3, [], state.instantOnlyDaily);
      }
      if (child.dailyDate !== today) {
        child.dailyCompleted = [];
      }
      child.dailyDate = today;
      child.dailySlots = picked;
      saveState(Boolean(skipCloudPush));
    }
  }

  let audioCtx = null;
  function playChime(type) {
    if (!state.soundEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const notes = type === 'success' ? [523.25, 659.25, 783.99]
        : type === 'celebrate' ? [523.25, 659.25, 783.99, 1046.5]
        : [587.33];
      notes.forEach(function (freq, i) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.09);
        gain.gain.setValueAtTime(0.001, now + i * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.11, now + i * 0.09 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.25);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + i * 0.09);
        osc.stop(now + i * 0.09 + 0.28);
      });
    } catch (e) {}
  }

  function fireConfetti() {
    if (typeof window.confetti === 'function') {
      try {
        window.confetti({ particleCount: 70, spread: 65, origin: { y: 0.7 } });
      } catch (e) {}
    }
  }

  function showToast(msg, tone) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    const bg = tone === 'success' ? 'bg-emerald-600' : tone === 'warn' ? 'bg-amber-600' : 'bg-slate-800';
    el.className = bg + ' text-white text-sm font-medium px-4 py-2.5 rounded-2xl shadow-lg animate-pop flex items-center gap-2 max-w-sm';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(function () {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(function () { el.remove(); }, 260);
    }, 2800);
  }

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ==================== RENDERING ====================
  function renderHeader() {
    const child = getActiveChild();
    const badge = document.getElementById('header-played-count');
    if (badge) badge.textContent = (child.playedIds || []).length;

    const soundBtn = document.getElementById('btn-toggle-sound');
    if (soundBtn) {
      soundBtn.textContent = state.soundEnabled ? '🔊' : '🔇';
      soundBtn.setAttribute('aria-pressed', state.soundEnabled ? 'true' : 'false');
    }

    document.querySelectorAll('[data-tab]').forEach(function (btn) {
      const isAct = btn.getAttribute('data-tab') === state.activeTab;
      btn.classList.toggle('nav-pill-active', isAct);
      btn.classList.toggle('text-slate-600', !isAct);
    });

    ['daily', 'library', 'journal'].forEach(function (tab) {
      const sec = document.getElementById('view-' + tab);
      if (sec) sec.classList.toggle('hidden', state.activeTab !== tab);
    });

    updateCloudStatusUI();
  }

  function renderProfileBar() {
    const container = document.getElementById('child-profiles-bar');
    if (!container) return;
    const html = state.children.map(function (c) {
      const active = c.id === state.activeChildId;
      return '<button type="button" data-select-child="' + escHtml(c.id) + '" class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-semibold border transition ' +
        (active ? 'bg-slate-900 text-white border-slate-900 shadow-sm' : 'bg-white text-slate-700 border-amber-200 hover:border-orange-300') + '">' +
        '<span>' + escHtml(c.avatar || '👶') + '</span><span>' + escHtml(c.name) + '</span>' +
        '<span class="text-xs opacity-80">(' + (c.ageMode === 'month' ? c.ageValue + 'm' : c.ageValue + 't') + ')</span>' +
        '</button>';
    }).join('') +
    '<button type="button" id="btn-open-edit-child" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold bg-white text-slate-700 border border-amber-200 hover:bg-amber-50 hover:border-orange-300 transition" title="Chỉnh sửa tên, ngày sinh hoặc xóa hồ sơ bé đang chọn">✏️ Sửa hồ sơ</button>' +
    '<button type="button" id="btn-open-add-child" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium bg-orange-50 text-orange-700 border border-orange-200 hover:bg-orange-100 transition">+ Thêm bé</button>';
    container.innerHTML = html;
  }

  function renderEditAvatarPicker(selectedAvatar) {
    const box = document.getElementById('edit-child-avatar-picker');
    const hidden = document.getElementById('edit-child-avatar');
    const current = selectedAvatar || '👶';
    if (hidden) hidden.value = current;
    if (!box) return;
    box.innerHTML = CHILD_AVATARS.map(function (emoji) {
      const active = emoji === current;
      return '<button type="button" data-pick-avatar="' + emoji + '" class="w-full h-11 rounded-2xl text-2xl flex items-center justify-center border transition ' +
        (active ? 'bg-orange-100 border-orange-400 ring-2 ring-orange-300 shadow-sm' : 'bg-amber-50/50 border-amber-200 hover:bg-amber-100') + '">' +
        emoji + '</button>';
    }).join('');
  }

  function updateEditAgePreview(dobVal) {
    const el = document.getElementById('edit-child-age-preview');
    if (!el) return;
    const calc = computeAgeFromBirthDate(dobVal);
    if (!calc) {
      el.textContent = '';
      return;
    }
    const label = calc.ageMode === 'month' ? (calc.ageValue + ' tháng tuổi') : (calc.ageValue + ' tuổi');
    el.textContent = '🎂 Tuổi tự tính theo ngày sinh: ' + label;
  }

  function resetDeleteChildButton() {
    deleteConfirmArmed = false;
    const delBtn = document.getElementById('btn-delete-child');
    const hint = document.getElementById('edit-child-delete-hint');
    const canDelete = state.children.length > 1;
    if (delBtn) {
      delBtn.classList.toggle('hidden', !canDelete);
      delBtn.textContent = '🗑️ Xóa';
      delBtn.className = (canDelete ? '' : 'hidden ') + 'px-4 py-3 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-sm transition';
    }
    if (hint) hint.classList.toggle('hidden', canDelete);
  }

  function openEditChildModal() {
    const child = getActiveChild();
    if (!child) return;
    const nameIn = document.getElementById('edit-child-name');
    const dobIn = document.getElementById('edit-child-birthdate');
    if (nameIn) nameIn.value = child.name || '';
    if (dobIn) dobIn.value = child.birthDate || defaultBirthDateMonthsAgo(14);
    renderEditAvatarPicker(child.avatar || '👶');
    updateEditAgePreview(dobIn ? dobIn.value : '');
    resetDeleteChildButton();
    const m = document.getElementById('edit-child-modal');
    if (m) m.classList.remove('hidden');
    if (nameIn) nameIn.focus();
  }

  function renderAgePicker() {
    const child = getActiveChild();
    const eligible = getEligibleGames(child, false);
    const instantCount = eligible.filter(function (g) { return g.prep === '0-prep' || g.prep === 'home'; }).length;

    const labelEl = document.getElementById('current-age-badge');
    if (labelEl) labelEl.textContent = getAgeLabel(child);

    const sourceEl = document.getElementById('age-source-pill');
    if (sourceEl) {
      if (child.autoAge !== false && child.birthDate) {
        sourceEl.textContent = '🎂 Tự tính từ ngày sinh ' + formatDateVN(child.birthDate);
        sourceEl.className = 'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold';
      } else {
        sourceEl.textContent = '🎛️ Đang chọn tuổi thủ công';
        sourceEl.className = 'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold';
      }
    }

    const countEl = document.getElementById('current-age-pool-stats');
    if (countEl) countEl.textContent = eligible.length + ' trò phù hợp • ' + instantCount + ' trò chơi ngay';

    const msEl = document.getElementById('current-milestone-text');
    if (msEl) msEl.textContent = getMilestoneText(child);

    // Drawer expand/minimize state
    const drawer = document.getElementById('age-picker-drawer');
    const toggleBtn = document.getElementById('btn-toggle-age-drawer');
    const toggleTxt = document.getElementById('toggle-age-drawer-text');
    if (drawer) drawer.classList.toggle('hidden', !state.agePickerExpanded);
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', state.agePickerExpanded ? 'true' : 'false');
    if (toggleTxt) toggleTxt.textContent = state.agePickerExpanded ? '▴ Thu gọn' : '▾ Đổi tuổi / Ngày sinh';

    if (!state.agePickerExpanded) return;

    const dobInput = document.getElementById('child-birthdate-input');
    if (dobInput && document.activeElement !== dobInput) {
      dobInput.value = child.birthDate || '';
    }

    const btnMonth = document.getElementById('btn-mode-month');
    const btnYear = document.getElementById('btn-mode-year');
    if (btnMonth && btnYear) {
      btnMonth.className = 'px-3.5 py-1.5 rounded-xl text-xs font-bold transition ' +
        (child.ageMode === 'month' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-600 hover:text-slate-900');
      btnYear.className = 'px-3.5 py-1.5 rounded-xl text-xs font-bold transition ' +
        (child.ageMode === 'year' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-600 hover:text-slate-900');
    }

    const monthWrap = document.getElementById('month-picker-wrap');
    const yearWrap = document.getElementById('year-picker-wrap');
    if (monthWrap) monthWrap.classList.toggle('hidden', child.ageMode !== 'month');
    if (yearWrap) yearWrap.classList.toggle('hidden', child.ageMode !== 'year');

    if (child.ageMode === 'month') {
      const stagesEl = document.getElementById('month-stage-pills');
      if (stagesEl) {
        stagesEl.innerHTML = MONTH_STAGES.map(function (st) {
          const inStage = child.ageValue >= st.from && child.ageValue <= st.to;
          return '<button type="button" data-jump-month="' + st.from + '" class="px-2.5 py-1 rounded-lg text-xs font-semibold border transition whitespace-nowrap ' +
            (inStage ? 'bg-orange-100 text-orange-800 border-orange-300' : 'bg-white text-slate-600 border-amber-200/80 hover:border-orange-300') + '">' +
            escHtml(st.label) + '</button>';
        }).join('');
      }
      const gridEl = document.getElementById('month-numbers-grid');
      if (gridEl) {
        let cells = '';
        for (let m = 1; m <= 36; m++) {
          const active = child.ageValue === m;
          cells += '<button type="button" data-pick-month="' + m + '" class="h-8 rounded-xl text-xs font-bold border transition ' +
            (active ? 'age-chip-active' : 'bg-white text-slate-700 border-amber-200/70 hover:border-orange-400 hover:bg-orange-50') + '">' +
            m + 'm</button>';
        }
        gridEl.innerHTML = cells;
      }
    } else {
      const yearGrid = document.getElementById('year-numbers-grid');
      if (yearGrid) {
        let cards = '';
        for (let y = 4; y <= 10; y++) {
          const active = child.ageValue === y;
          const cnt = ALL_GAMES.filter(function (g) { return isGameEligible(g, 'year', y); }).length;
          cards += '<button type="button" data-pick-year="' + y + '" class="p-2.5 rounded-2xl border text-left transition ' +
            (active ? 'age-chip-active' : 'bg-white text-slate-800 border-amber-200/80 hover:border-orange-400 hover:bg-orange-50') + '">' +
            '<div class="text-sm font-extrabold">' + y + ' tuổi</div>' +
            '<div class="text-[11px] ' + (active ? 'text-orange-50' : 'text-slate-500') + '">' + cnt + ' trò chơi</div>' +
            '</button>';
        }
        yearGrid.innerHTML = cards;
      }
    }
  }

  function renderDailyView() {
    const child = getActiveChild();
    ensureDailyDeck(child, false);

    const instantToggle = document.getElementById('toggle-instant-daily');
    if (instantToggle) instantToggle.checked = !!state.instantOnlyDaily;

    const completedToday = (child.dailyCompleted || []).filter(function (id) {
      return (child.dailySlots || []).includes(id);
    });
    const goal = Math.max(3, (child.dailySlots || []).length);
    const pct = Math.min(100, Math.round((completedToday.length / goal) * 100));

    const progText = document.getElementById('daily-progress-text');
    if (progText) progText.textContent = 'Đã chơi ' + completedToday.length + '/' + goal + ' trò hôm nay';
    const progBar = document.getElementById('daily-progress-bar');
    if (progBar) progBar.style.width = pct + '%';

    const eligible = getEligibleGames(child, state.instantOnlyDaily);
    const playedInPool = eligible.filter(function (g) { return (child.playedIds || []).includes(g.id); }).length;
    const poolInfo = document.getElementById('anti-repeat-status');
    if (poolInfo) {
      const remain = Math.max(0, eligible.length - playedInPool);
      poolInfo.textContent = 'Còn ' + remain + '/' + eligible.length + ' trò mới chưa lặp lại ở độ tuổi ' + getAgeLabel(child);
    }

    const grid = document.getElementById('daily-cards-grid');
    if (grid) {
      grid.innerHTML = (child.dailySlots || []).map(function (gid, idx) {
        const g = GAME_BY_ID[gid];
        if (!g) return '';
        const slot = SLOT_META[idx] || {
          label: 'Trò chơi thêm #' + (idx + 1),
          sub: 'Chơi thêm bất kỳ lúc nào',
          badgeBg: '#F1F5F9', badgeText: '#475569', icon: '🌟'
        };
        const sk = SKILL_META[g.skill] || { bg: '#F1F5F9', text: '#334155', icon: '🎯' };
        const pr = PREP_META[g.prep] || PREP_META['home'];
        const isDone = completedToday.includes(g.id);
        const isFav = (child.favoriteIds || []).includes(g.id);

        return '<article class="card-lift bg-white rounded-3xl border ' + (isDone ? 'border-emerald-300 ring-2 ring-emerald-100' : 'border-amber-200/80') + ' p-5 flex flex-col justify-between shadow-sm">' +
          '<div>' +
            '<div class="flex items-center justify-between gap-2 mb-3">' +
              '<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold" style="background:' + slot.badgeBg + ';color:' + slot.badgeText + '">' +
                slot.icon + ' ' + escHtml(slot.label) +
              '</span>' +
              '<div class="flex items-center gap-1">' +
                '<button type="button" data-toggle-fav="' + g.id + '" title="Lưu yêu thích" class="w-8 h-8 rounded-full flex items-center justify-center border border-slate-200 hover:bg-rose-50 transition">' + (isFav ? '❤️' : '🤍') + '</button>' +
                '<button type="button" data-swap-slot="' + idx + '" title="Đổi trò chơi khác" class="px-2.5 h-8 rounded-full text-xs font-semibold bg-slate-100 hover:bg-orange-100 text-slate-700 hover:text-orange-700 transition">↻ Đổi</button>' +
              '</div>' +
            '</div>' +
            '<div class="flex items-start gap-3 mb-3">' +
              '<div class="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0" style="background:' + sk.bg + '">' + g.emoji + '</div>' +
              '<div class="min-w-0">' +
                '<h3 class="text-base font-extrabold text-slate-900 leading-snug">' + escHtml(g.title) + '</h3>' +
                '<div class="flex flex-wrap gap-1.5 mt-1.5">' +
                  '<span class="px-2 py-0.5 rounded-md text-[11px] font-bold" style="background:' + sk.bg + ';color:' + sk.text + '">' + sk.icon + ' ' + escHtml(g.skill) + '</span>' +
                  '<span class="px-2 py-0.5 rounded-md text-[11px] font-bold" style="background:' + pr.bg + ';color:' + pr.text + '">' + pr.short + '</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<p class="text-sm text-slate-600 leading-relaxed mb-3">' + escHtml(g.summary) + '</p>' +
            '<div class="bg-amber-50/70 rounded-2xl p-3 mb-4 border border-amber-100">' +
              '<div class="text-[11px] font-bold uppercase tracking-wide text-amber-800 mb-1">Đạo cụ &amp; thời gian (' + g.duration + ' phút • ' + escHtml(g.space) + ')</div>' +
              '<div class="text-xs text-slate-700">' + escHtml(g.materials.join(' • ')) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="flex items-center gap-2 pt-1">' +
            '<button type="button" data-open-game="' + g.id + '" class="flex-1 py-2.5 px-4 rounded-2xl text-sm font-bold bg-orange-500 hover:bg-orange-600 text-white shadow-sm transition">▶ Chơi ngay</button>' +
            '<button type="button" data-complete-game="' + g.id + '" class="py-2.5 px-3.5 rounded-2xl text-sm font-bold border transition ' +
              (isDone ? 'bg-emerald-500 text-white border-emerald-500' : 'bg-white text-emerald-700 border-emerald-300 hover:bg-emerald-50') + '">' +
              (isDone ? '✓ Xong' : '✓ Đã chơi') +
            '</button>' +
          '</div>' +
        '</article>';
      }).join('');
    }

    renderWeekPreview(child);
  }

  function renderWeekPreview(child) {
    const strip = document.getElementById('week-preview-strip');
    const detail = document.getElementById('week-day-detail');
    if (!strip || !detail) return;

    const todayIdx = (new Date().getDay() + 6) % 7;
    const pool = getEligibleGames(child, state.instantOnlyDaily);
    const seedBase = (child.ageMode === 'month' ? child.ageValue : child.ageValue * 100) + new Date().getMonth() * 31;
    const shuffled = seededShuffle(pool, seedBase);

    strip.innerHTML = WEEK_DAYS.map(function (d, idx) {
      const isSelected = idx === state.selectedWeekDay;
      const isToday = idx === todayIdx;
      return '<button type="button" data-week-day="' + idx + '" class="flex-1 min-w-[68px] py-2.5 px-2 rounded-2xl border text-center transition ' +
        (isSelected ? 'bg-slate-900 text-white border-slate-900 shadow-sm' : 'bg-white text-slate-700 border-amber-200/80 hover:border-orange-300') + '">' +
        '<div class="text-xs font-extrabold">' + d + (isToday ? ' • Nay' : '') + '</div>' +
        '<div class="text-[11px] opacity-80 mt-0.5">3 trò chơi</div>' +
      '</button>';
    }).join('');

    const dayGames = [];
    if (state.selectedWeekDay === todayIdx) {
      (child.dailySlots || []).slice(0, 3).forEach(function (id) {
        if (GAME_BY_ID[id]) dayGames.push(GAME_BY_ID[id]);
      });
    } else if (shuffled.length > 0) {
      const start = (state.selectedWeekDay * 3) % shuffled.length;
      for (let i = 0; i < 3; i++) {
        dayGames.push(shuffled[(start + i) % shuffled.length]);
      }
    }

    detail.innerHTML = dayGames.map(function (g, i) {
      const slot = SLOT_META[i] || SLOT_META[0];
      return '<button type="button" data-open-game="' + g.id + '" class="text-left p-3 rounded-2xl bg-amber-50/50 hover:bg-orange-50 border border-amber-200/60 transition flex items-center gap-3">' +
        '<span class="text-2xl">' + g.emoji + '</span>' +
        '<div class="min-w-0 flex-1">' +
          '<div class="text-[11px] font-bold text-slate-500">' + slot.icon + ' ' + slot.label + ' • ' + g.duration + 'p</div>' +
          '<div class="text-sm font-bold text-slate-900 truncate">' + escHtml(g.title) + '</div>' +
        '</div>' +
        '<span class="text-xs font-bold text-orange-600">Xem →</span>' +
      '</button>';
    }).join('');
  }

  function getFilteredLibraryGames() {
    const child = getActiveChild();
    const q = (state.libSearch || '').trim().toLowerCase();
    const playedSet = new Set(child.playedIds || []);
    const favSet = new Set(child.favoriteIds || []);

    return ALL_GAMES.filter(function (g) {
      if (state.libMatchAge && !isGameEligible(g, child.ageMode, child.ageValue)) return false;
      if (state.libSkill !== 'ALL' && g.skill !== state.libSkill) return false;
      if (state.libPrep !== 'ALL' && g.prep !== state.libPrep) return false;
      if (state.libSpace !== 'ALL' && g.space !== state.libSpace && g.space !== 'Linh hoạt') return false;
      if (state.libStatus === 'unplayed' && playedSet.has(g.id)) return false;
      if (state.libStatus === 'fav' && !favSet.has(g.id)) return false;
      if (q) {
        const hay = (g.title + ' ' + g.summary + ' ' + g.skill + ' ' + g.materials.join(' ')).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderLibraryView() {
    const child = getActiveChild();
    const matchCheckbox = document.getElementById('lib-match-age');
    if (matchCheckbox) matchCheckbox.checked = !!state.libMatchAge;
    const matchLabel = document.getElementById('lib-match-age-label');
    if (matchLabel) matchLabel.textContent = 'Đúng tuổi ' + getAgeLabel(child);

    const skillBar = document.getElementById('lib-skill-pills');
    if (skillBar) {
      const skills = ['ALL'].concat(Object.keys(SKILL_META));
      skillBar.innerHTML = skills.map(function (sk) {
        const active = state.libSkill === sk;
        const meta = SKILL_META[sk];
        return '<button type="button" data-lib-skill="' + escHtml(sk) + '" class="px-3 py-1.5 rounded-full text-xs font-bold border transition whitespace-nowrap ' +
          (active ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-amber-200 hover:border-orange-300') + '">' +
          (sk === 'ALL' ? 'Tất cả kỹ năng' : (meta.icon + ' ' + sk)) +
        '</button>';
      }).join('');
    }

    const filtered = getFilteredLibraryGames();
    const countEl = document.getElementById('lib-result-count');
    if (countEl) countEl.textContent = 'Hiển thị ' + Math.min(filtered.length, state.libLimit) + ' / ' + filtered.length + ' trò chơi (tổng kho ' + ALL_GAMES.length + ' trò)';

    const grid = document.getElementById('library-games-grid');
    const loadMoreBtn = document.getElementById('btn-lib-load-more');
    if (!grid) return;

    if (filtered.length === 0) {
      grid.innerHTML = '<div class="col-span-full text-center py-12 bg-white rounded-3xl border border-amber-200/80">' +
        '<div class="text-4xl mb-2">🔎</div>' +
        '<div class="font-bold text-slate-800">Không tìm thấy trò chơi khớp bộ lọc</div>' +
        '<p class="text-sm text-slate-500 mt-1">Thử bỏ chọn một bộ lọc hoặc tắt lọc theo tuổi để xem toàn bộ 320 trò nhé.</p>' +
      '</div>';
      if (loadMoreBtn) loadMoreBtn.classList.add('hidden');
      return;
    }

    const slice = filtered.slice(0, state.libLimit);
    const playedSet = new Set(child.playedIds || []);
    const favSet = new Set(child.favoriteIds || []);

    grid.innerHTML = slice.map(function (g) {
      const sk = SKILL_META[g.skill] || { bg: '#F1F5F9', text: '#334155', icon: '🎯' };
      const pr = PREP_META[g.prep] || PREP_META['home'];
      const ageText = g.maxMonth <= 36 ? (g.minMonth + '–' + g.maxMonth + ' tháng')
        : (Math.max(4, Math.ceil(g.minMonth / 12)) + '–' + Math.ceil(g.maxMonth / 12) + ' tuổi');
      const isPlayed = playedSet.has(g.id);
      const isFav = favSet.has(g.id);

      return '<article class="card-lift bg-white rounded-3xl border border-amber-200/70 p-4 flex flex-col justify-between shadow-sm">' +
        '<div>' +
          '<div class="flex items-start justify-between gap-2 mb-2.5">' +
            '<div class="flex items-center gap-2.5 min-w-0">' +
              '<div class="w-11 h-11 rounded-2xl flex items-center justify-center text-2xl shrink-0" style="background:' + sk.bg + '">' + g.emoji + '</div>' +
              '<div class="min-w-0">' +
                '<h3 class="text-sm font-extrabold text-slate-900 leading-snug line-clamp-2">' + escHtml(g.title) + '</h3>' +
                '<div class="text-[11px] font-semibold text-slate-500 mt-0.5">' + ageText + ' • ' + g.duration + ' phút</div>' +
              '</div>' +
            '</div>' +
            '<button type="button" data-toggle-fav="' + g.id + '" class="text-base shrink-0 hover:scale-110 transition">' + (isFav ? '❤️' : '🤍') + '</button>' +
          '</div>' +
          '<p class="text-xs text-slate-600 leading-relaxed line-clamp-2 mb-3">' + escHtml(g.summary) + '</p>' +
          '<div class="flex flex-wrap gap-1.5 mb-3">' +
            '<span class="px-2 py-0.5 rounded-md text-[11px] font-bold" style="background:' + sk.bg + ';color:' + sk.text + '">' + escHtml(g.skill) + '</span>' +
            '<span class="px-2 py-0.5 rounded-md text-[11px] font-bold" style="background:' + pr.bg + ';color:' + pr.text + '">' + pr.short + '</span>' +
            (isPlayed ? '<span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-emerald-100 text-emerald-700">✓ Đã chơi</span>' : '') +
          '</div>' +
        '</div>' +
        '<button type="button" data-open-game="' + g.id + '" class="w-full py-2 rounded-xl text-xs font-bold bg-amber-50 hover:bg-orange-500 text-orange-700 hover:text-white border border-orange-200 hover:border-orange-500 transition">Xem hướng dẫn &amp; chơi →</button>' +
      '</article>';
    }).join('');

    if (loadMoreBtn) {
      if (filtered.length > state.libLimit) {
        loadMoreBtn.classList.remove('hidden');
        loadMoreBtn.textContent = 'Xem thêm (' + (filtered.length - state.libLimit) + ' trò còn lại)';
      } else {
        loadMoreBtn.classList.add('hidden');
      }
    }
  }

  function renderJournalView() {
    const child = getActiveChild();
    const playedIds = child.playedIds || [];
    const favIds = child.favoriteIds || [];
    const notes = child.journal || [];

    const setTxt = function (id, val) {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setTxt('stat-total-played', playedIds.length);
    setTxt('stat-total-fav', favIds.length);
    setTxt('stat-total-notes', notes.length);
    const eligibleCount = getEligibleGames(child, false).length;
    const playedInAge = playedIds.filter(function (id) {
      return GAME_BY_ID[id] && isGameEligible(GAME_BY_ID[id], child.ageMode, child.ageValue);
    }).length;
    setTxt('stat-age-coverage', Math.round((playedInAge / Math.max(1, eligibleCount)) * 100) + '%');

    const skillCounts = {};
    Object.keys(SKILL_META).forEach(function (k) { skillCounts[k] = 0; });
    playedIds.forEach(function (id) {
      const g = GAME_BY_ID[id];
      if (g && skillCounts[g.skill] !== undefined) skillCounts[g.skill]++;
    });
    const maxCnt = Math.max(1, Math.max.apply(null, Object.values(skillCounts)));
    let lowestSkill = Object.keys(SKILL_META)[0];
    Object.keys(skillCounts).forEach(function (k) {
      if (skillCounts[k] < skillCounts[lowestSkill]) lowestSkill = k;
    });

    const barsEl = document.getElementById('skill-balance-bars');
    if (barsEl) {
      barsEl.innerHTML = Object.keys(SKILL_META).map(function (sk) {
        const meta = SKILL_META[sk];
        const cnt = skillCounts[sk];
        const pct = Math.round((cnt / maxCnt) * 100);
        return '<div>' +
          '<div class="flex items-center justify-between text-xs font-bold mb-1">' +
            '<span class="text-slate-700">' + meta.icon + ' ' + escHtml(sk) + '</span>' +
            '<span class="text-slate-500">' + cnt + ' trò</span>' +
          '</div>' +
          '<div class="h-2.5 rounded-full bg-amber-100 overflow-hidden">' +
            '<div class="h-full rounded-full transition-all duration-500" style="width:' + Math.max(cnt > 0 ? 8 : 0, pct) + '%;background:' + meta.color + '"></div>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    const suggestBtn = document.getElementById('btn-balance-skill');
    if (suggestBtn) {
      suggestBtn.setAttribute('data-suggest-skill', lowestSkill);
      suggestBtn.textContent = '✨ Gợi ý trò ' + lowestSkill + ' để cân bằng';
    }

    const favEl = document.getElementById('favorites-list');
    if (favEl) {
      if (favIds.length === 0) {
        favEl.innerHTML = '<p class="text-sm text-slate-500">Chưa có trò chơi yêu thích nào. Nhấn 🤍 trên thẻ trò chơi để lưu nhanh!</p>';
      } else {
        favEl.innerHTML = favIds.map(function (id) {
          const g = GAME_BY_ID[id];
          if (!g) return '';
          return '<div class="flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-amber-50/70 border border-amber-100">' +
            '<button type="button" data-open-game="' + g.id + '" class="flex items-center gap-2.5 text-left min-w-0 flex-1">' +
              '<span class="text-xl">' + g.emoji + '</span>' +
              '<div class="min-w-0"><div class="text-sm font-bold text-slate-800 truncate">' + escHtml(g.title) + '</div>' +
              '<div class="text-xs text-slate-500">' + escHtml(g.skill) + ' • ' + g.duration + 'p</div></div>' +
            '</button>' +
            '<button type="button" data-toggle-fav="' + g.id + '" class="text-sm px-2 py-1 rounded-lg hover:bg-rose-100">✕</button>' +
          '</div>';
        }).join('');
      }
    }

    const notesEl = document.getElementById('journal-notes-list');
    if (notesEl) {
      if (notes.length === 0) {
        notesEl.innerHTML = '<p class="text-sm text-slate-500">Chưa có ghi chép nào. Hãy lưu lại một nụ cười hoặc cột mốc đáng nhớ hôm nay của bé nhé!</p>';
      } else {
        notesEl.innerHTML = notes.map(function (n) {
          return '<div class="p-3.5 rounded-2xl bg-white border border-amber-200/70 flex items-start justify-between gap-3">' +
            '<div>' +
              '<div class="text-[11px] font-bold text-orange-600 mb-0.5">' + escHtml(n.date) + (n.gameTitle ? ' • ' + escHtml(n.gameTitle) : '') + '</div>' +
              '<p class="text-sm text-slate-700 leading-relaxed">' + escHtml(n.text) + '</p>' +
            '</div>' +
            '<button type="button" data-delete-note="' + escHtml(n.id) + '" class="text-xs text-slate-400 hover:text-rose-600 px-1.5 py-0.5">✕</button>' +
          '</div>';
        }).join('');
      }
    }
  }

  // ==================== PLAY MODAL & TIMER ====================
  let modalGameId = null;
  let timerSeconds = 0;
  let timerInterval = null;
  let timerRunning = false;

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerRunning = false;
  }

  function updateTimerDisplay() {
    const disp = document.getElementById('modal-timer-display');
    const btn = document.getElementById('btn-timer-toggle');
    if (disp) {
      const mm = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
      const ss = String(timerSeconds % 60).padStart(2, '0');
      disp.textContent = mm + ':' + ss;
    }
    if (btn) btn.textContent = timerRunning ? '⏸ Tạm dừng' : '▶ Bắt đầu đếm';
  }

  function openGameModal(gameId) {
    const g = GAME_BY_ID[gameId];
    if (!g) return;
    stopTimer();
    modalGameId = g.id;
    timerSeconds = (g.duration || 10) * 60;

    const child = getActiveChild();
    const sk = SKILL_META[g.skill] || { bg: '#F1F5F9', text: '#334155', icon: '🎯' };
    const pr = PREP_META[g.prep] || PREP_META['home'];
    const isFav = (child.favoriteIds || []).includes(g.id);
    const isPlayed = (child.playedIds || []).includes(g.id);

    const ageStr = g.maxMonth <= 36 ? (g.minMonth + '–' + g.maxMonth + ' tháng tuổi')
      : (Math.max(4, Math.ceil(g.minMonth / 12)) + '–' + Math.ceil(g.maxMonth / 12) + ' tuổi');

    document.getElementById('modal-emoji').textContent = g.emoji;
    document.getElementById('modal-title').textContent = g.title;
    document.getElementById('modal-summary').textContent = g.summary;
    document.getElementById('modal-badges').innerHTML =
      '<span class="px-2.5 py-1 rounded-full text-xs font-bold" style="background:' + sk.bg + ';color:' + sk.text + '">' + sk.icon + ' ' + escHtml(g.skill) + '</span>' +
      '<span class="px-2.5 py-1 rounded-full text-xs font-bold" style="background:' + pr.bg + ';color:' + pr.text + '">' + escHtml(pr.label) + '</span>' +
      '<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">🎂 ' + ageStr + '</span>' +
      '<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">⏱️ ' + g.duration + ' phút • ' + escHtml(g.space) + '</span>';

    document.getElementById('modal-materials').innerHTML = g.materials.map(function (m, i) {
      return '<label class="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">' +
        '<input type="checkbox" class="w-4 h-4 rounded accent-orange-500" id="mat-chk-' + i + '">' +
        '<span>' + escHtml(m) + '</span>' +
      '</label>';
    }).join('');

    document.getElementById('modal-steps').innerHTML = g.steps.map(function (s, i) {
      return '<li class="flex items-start gap-3">' +
        '<span class="w-6 h-6 rounded-full bg-orange-500 text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">' + (i + 1) + '</span>' +
        '<span class="text-sm text-slate-700 leading-relaxed">' + escHtml(s) + '</span>' +
      '</li>';
    }).join('');

    document.getElementById('modal-script').textContent = '"' + g.parentScript + '"';
    document.getElementById('modal-variation').textContent = g.variation;
    document.getElementById('modal-safety').textContent = g.safety;

    const favBtn = document.getElementById('btn-modal-fav');
    if (favBtn) favBtn.textContent = isFav ? '❤️ Đã lưu' : '🤍 Yêu thích';

    const doneBtn = document.getElementById('btn-modal-complete');
    if (doneBtn) doneBtn.textContent = isPlayed ? '✓ Đã hoàn thành (Chơi lại)' : '✓ Hoàn thành trò này';

    updateTimerDisplay();
    const modal = document.getElementById('game-detail-modal');
    if (modal) modal.classList.remove('hidden');
  }

  function closeGameModal() {
    stopTimer();
    const modal = document.getElementById('game-detail-modal');
    if (modal) modal.classList.add('hidden');
  }

  function markGameCompleted(gameId) {
    const child = getActiveChild();
    if (!child.playedIds) child.playedIds = [];
    if (!child.dailyCompleted) child.dailyCompleted = [];

    if (!child.playedIds.includes(gameId)) child.playedIds.push(gameId);
    const wasDoneToday = child.dailyCompleted.includes(gameId);
    if (!wasDoneToday) child.dailyCompleted.push(gameId);
    saveState();

    const todayDoneCount = child.dailyCompleted.filter(function (id) {
      return (child.dailySlots || []).includes(id);
    }).length;
    if (!wasDoneToday && todayDoneCount >= 3) {
      playChime('celebrate');
      fireConfetti();
      showToast('🎉 Tuyệt vời! Cả nhà đã hoàn thành đủ 3 trò chơi hôm nay!', 'success');
    } else {
      playChime('success');
      showToast('✓ Đã ghi nhận hoàn thành! Trò này sẽ không lặp lại sớm.', 'success');
    }
    renderAll();
  }

  function toggleFavorite(gameId) {
    const child = getActiveChild();
    if (!child.favoriteIds) child.favoriteIds = [];
    const idx = child.favoriteIds.indexOf(gameId);
    if (idx === -1) {
      child.favoriteIds.push(gameId);
      showToast('❤️ Đã lưu vào danh sách yêu thích', 'info');
    } else {
      child.favoriteIds.splice(idx, 1);
      showToast('Đã bỏ khỏi danh sách yêu thích', 'info');
    }
    saveState();
    renderAll();
  }

  function renderAll() {
    renderHeader();
    renderProfileBar();
    renderAgePicker();
    if (state.activeTab === 'daily') renderDailyView();
    if (state.activeTab === 'library') renderLibraryView();
    if (state.activeTab === 'journal') renderJournalView();
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    document.addEventListener('click', function (e) {
      const t = e.target.closest('button, [data-open-game]');
      if (!t) return;

      if (t.hasAttribute('data-tab')) {
        state.activeTab = t.getAttribute('data-tab');
        saveState(true);
        renderAll();
        return;
      }

      if (t.hasAttribute('data-select-child')) {
        state.activeChildId = t.getAttribute('data-select-child');
        state.libLimit = 24;
        refreshAllAutoAges();
        ensureDailyDeck(getActiveChild(), false);
        saveState(true);
        renderAll();
        return;
      }

      // Expand / Minimize Age Drawer
      if (t.id === 'btn-toggle-age-drawer') {
        state.agePickerExpanded = !state.agePickerExpanded;
        renderAgePicker();
        return;
      }
      if (t.id === 'btn-minimize-age-drawer') {
        state.agePickerExpanded = false;
        renderAgePicker();
        return;
      }

      // Apply Birthdate Auto-Calculation
      if (t.id === 'btn-apply-birthdate') {
        const dobEl = document.getElementById('child-birthdate-input');
        const val = dobEl ? dobEl.value : '';
        const calc = computeAgeFromBirthDate(val);
        if (!calc) {
          showToast('Vui lòng chọn ngày sinh hợp lệ của bé.', 'warn');
          return;
        }
        const child = getActiveChild();
        child.birthDate = val;
        child.autoAge = true;
        child.ageMode = calc.ageMode;
        child.ageValue = calc.ageValue;
        state.agePickerExpanded = false; // Auto-minimize cleanly after applying!
        ensureDailyDeck(child, true, true);
        saveState(false, true);
        renderAll();
        showToast('🎂 Đã tự tính tuổi: ' + getAgeLabel(child) + ' & gợi ý 3 trò phù hợp!', 'success');
        return;
      }

      // Open / Close Modals
      if (t.id === 'btn-open-edit-child') {
        openEditChildModal();
        return;
      }
      if (t.id === 'btn-close-edit-child') {
        const m = document.getElementById('edit-child-modal');
        if (m) m.classList.add('hidden');
        deleteConfirmArmed = false;
        return;
      }
      if (t.hasAttribute('data-pick-avatar')) {
        renderEditAvatarPicker(t.getAttribute('data-pick-avatar'));
        return;
      }
      if (t.id === 'btn-delete-child') {
        if (state.children.length <= 1) {
          showToast('Cần giữ lại ít nhất 1 hồ sơ bé.', 'warn');
          return;
        }
        if (!deleteConfirmArmed) {
          deleteConfirmArmed = true;
          t.textContent = 'Xác nhận xóa?';
          t.className = 'px-4 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-sm shadow-sm transition';
          return;
        }
        const activeChild = getActiveChild();
        const removedName = activeChild ? activeChild.name : 'bé';
        state.children = state.children.filter(function (c) { return c.id !== activeChild.id; });
        state.activeChildId = state.children[0].id;
        deleteConfirmArmed = false;
        ensureDailyDeck(getActiveChild(), false, true);
        saveState(false, true);
        const m = document.getElementById('edit-child-modal');
        if (m) m.classList.add('hidden');
        renderAll();
        showToast('🗑️ Đã xóa hồ sơ ' + removedName + '.', 'info');
        return;
      }
      if (t.id === 'btn-open-add-child') {
        const dobIn = document.getElementById('new-child-birthdate');
        if (dobIn && !dobIn.value) dobIn.value = defaultBirthDateMonthsAgo(12);
        const m = document.getElementById('add-child-modal');
        if (m) m.classList.remove('hidden');
        return;
      }
      if (t.id === 'btn-close-add-child') {
        const m = document.getElementById('add-child-modal');
        if (m) m.classList.add('hidden');
        return;
      }
      if (t.id === 'btn-open-cloud-sync') {
        updateCloudStatusUI();
        const m = document.getElementById('cloud-sync-modal');
        if (m) m.classList.remove('hidden');
        return;
      }
      if (t.id === 'btn-close-cloud-sync') {
        const m = document.getElementById('cloud-sync-modal');
        if (m) m.classList.add('hidden');
        return;
      }

      // Cloudflare D1 Sync Modal Actions
      if (t.id === 'btn-gen-family-key') {
        const rand = 'GIADINH-' + Math.floor(1000 + Math.random() * 9000);
        const keyIn = document.getElementById('cloud-family-key-input');
        if (keyIn) keyIn.value = rand;
        state.familyKey = rand;
        saveState(true);
        updateCloudStatusUI();
        return;
      }
      if (t.id === 'btn-cloud-push') {
        const keyIn = document.getElementById('cloud-family-key-input');
        state.familyKey = normalizeFamilyKey(keyIn ? keyIn.value : state.familyKey);
        saveState(true);
        pushToCloudflareD1(false);
        return;
      }
      if (t.id === 'btn-cloud-pull') {
        const keyIn = document.getElementById('cloud-family-key-input');
        state.familyKey = normalizeFamilyKey(keyIn ? keyIn.value : state.familyKey);
        saveState(true);
        pullFromCloudflareD1(false);
        return;
      }
      if (t.id === 'btn-export-json') {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'melody-kids-backup-' + getTodayKey() + '.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast('📥 Đã tải tệp sao lưu JSON!', 'success');
        return;
      }

      // Manual Age Mode Switch
      if (t.id === 'btn-mode-month') {
        const child = getActiveChild();
        if (child.ageMode !== 'month') {
          child.ageMode = 'month';
          child.ageValue = Math.min(36, Math.max(1, child.ageValue <= 10 ? 36 : child.ageValue));
          child.autoAge = false;
          ensureDailyDeck(child, true);
          saveState();
          renderAll();
        }
        return;
      }
      if (t.id === 'btn-mode-year') {
        const child = getActiveChild();
        if (child.ageMode !== 'year') {
          child.ageMode = 'year';
          child.ageValue = Math.min(10, Math.max(4, Math.ceil(child.ageValue / 12) || 4));
          child.autoAge = false;
          ensureDailyDeck(child, true);
          saveState();
          renderAll();
        }
        return;
      }

      // Compact Stepper - / +
      if (t.id === 'btn-age-prev' || t.id === 'btn-age-next') {
        const child = getActiveChild();
        const delta = t.id === 'btn-age-next' ? 1 : -1;
        child.autoAge = false;
        if (child.ageMode === 'month') {
          const next = child.ageValue + delta;
          if (next > 36) { child.ageMode = 'year'; child.ageValue = 4; }
          else { child.ageValue = Math.max(1, next); }
        } else {
          const next = child.ageValue + delta;
          if (next < 4) { child.ageMode = 'month'; child.ageValue = 36; }
          else { child.ageValue = Math.min(10, next); }
        }
        ensureDailyDeck(child, true);
        saveState();
        renderAll();
        return;
      }

      if (t.hasAttribute('data-jump-month') || t.hasAttribute('data-pick-month')) {
        const m = parseInt(t.getAttribute('data-jump-month') || t.getAttribute('data-pick-month'), 10);
        const child = getActiveChild();
        child.ageMode = 'month';
        child.ageValue = m;
        child.autoAge = false;
        if (t.hasAttribute('data-pick-month')) state.agePickerExpanded = false; // Auto-collapse after exact pick
        ensureDailyDeck(child, true);
        saveState();
        renderAll();
        return;
      }

      if (t.hasAttribute('data-pick-year')) {
        const y = parseInt(t.getAttribute('data-pick-year'), 10);
        const child = getActiveChild();
        child.ageMode = 'year';
        child.ageValue = y;
        child.autoAge = false;
        state.agePickerExpanded = false; // Auto-collapse after exact pick
        ensureDailyDeck(child, true);
        saveState();
        renderAll();
        return;
      }

      if (t.hasAttribute('data-swap-slot')) {
        const idx = parseInt(t.getAttribute('data-swap-slot'), 10);
        const child = getActiveChild();
        const picked = pickNonRepeatingGames(child, 1, child.dailySlots, state.instantOnlyDaily);
        if (picked.length > 0) {
          child.dailySlots[idx] = picked[0];
          saveState();
          playChime('click');
          renderDailyView();
          showToast('↻ Đã đổi sang một trò chơi mới tinh!', 'info');
        }
        return;
      }

      if (t.id === 'btn-refresh-daily') {
        const child = getActiveChild();
        ensureDailyDeck(child, true);
        playChime('click');
        renderDailyView();
        showToast('✨ Đã làm mới bộ 3 trò chơi không trùng lặp!', 'info');
        return;
      }

      if (t.id === 'btn-add-bonus-game') {
        const child = getActiveChild();
        const picked = pickNonRepeatingGames(child, 1, child.dailySlots, state.instantOnlyDaily);
        if (picked.length > 0) {
          child.dailySlots.push(picked[0]);
          saveState();
          playChime('click');
          renderDailyView();
          showToast('🌟 Đã thêm 1 trò chơi mới vào danh sách hôm nay!', 'success');
        } else {
          showToast('Cả nhà đã mở hết kho trò chơi ở bộ lọc hiện tại rồi!', 'warn');
        }
        return;
      }

      if (t.hasAttribute('data-week-day')) {
        state.selectedWeekDay = parseInt(t.getAttribute('data-week-day'), 10);
        renderWeekPreview(getActiveChild());
        return;
      }

      if (t.hasAttribute('data-open-game')) {
        openGameModal(t.getAttribute('data-open-game'));
        return;
      }
      if (t.hasAttribute('data-complete-game')) {
        markGameCompleted(t.getAttribute('data-complete-game'));
        return;
      }
      if (t.hasAttribute('data-toggle-fav')) {
        toggleFavorite(t.getAttribute('data-toggle-fav'));
        return;
      }
      if (t.id === 'btn-toggle-sound') {
        state.soundEnabled = !state.soundEnabled;
        saveState(true);
        renderHeader();
        return;
      }

      if (t.hasAttribute('data-lib-skill')) {
        state.libSkill = t.getAttribute('data-lib-skill');
        state.libLimit = 24;
        renderLibraryView();
        return;
      }
      if (t.id === 'btn-lib-load-more') {
        state.libLimit += 24;
        renderLibraryView();
        return;
      }
      if (t.id === 'btn-lib-reset') {
        state.libSearch = '';
        state.libSkill = 'ALL';
        state.libPrep = 'ALL';
        state.libSpace = 'ALL';
        state.libStatus = 'ALL';
        state.libLimit = 24;
        const sIn = document.getElementById('lib-search-input');
        if (sIn) sIn.value = '';
        ['lib-prep-select', 'lib-space-select', 'lib-status-select'].forEach(function (id) {
          const el = document.getElementById(id);
          if (el) el.value = 'ALL';
        });
        renderLibraryView();
        return;
      }

      if (t.id === 'btn-balance-skill') {
        const sk = t.getAttribute('data-suggest-skill');
        state.activeTab = 'library';
        state.libMatchAge = true;
        state.libSkill = sk || 'ALL';
        state.libLimit = 24;
        saveState(true);
        renderAll();
        return;
      }
      if (t.hasAttribute('data-delete-note')) {
        const nid = t.getAttribute('data-delete-note');
        const child = getActiveChild();
        child.journal = (child.journal || []).filter(function (n) { return n.id !== nid; });
        saveState();
        renderJournalView();
        return;
      }

      if (t.id === 'btn-close-modal') { closeGameModal(); return; }
      if (t.id === 'btn-modal-fav' && modalGameId) {
        toggleFavorite(modalGameId);
        const child = getActiveChild();
        t.textContent = (child.favoriteIds || []).includes(modalGameId) ? '❤️ Đã lưu' : '🤍 Yêu thích';
        return;
      }
      if (t.id === 'btn-modal-complete' && modalGameId) {
        markGameCompleted(modalGameId);
        closeGameModal();
        return;
      }
      if (t.id === 'btn-timer-toggle') {
        if (timerRunning) {
          stopTimer();
        } else {
          if (timerSeconds <= 0) timerSeconds = 300;
          timerRunning = true;
          timerInterval = setInterval(function () {
            if (timerSeconds > 0) {
              timerSeconds--;
              updateTimerDisplay();
            } else {
              stopTimer();
              updateTimerDisplay();
              playChime('celebrate');
              showToast('⏰ Hết giờ chơi rồi! Cả nhà giỏi quá!', 'success');
            }
          }, 1000);
        }
        updateTimerDisplay();
        return;
      }
      if (t.id === 'btn-timer-reset') {
        stopTimer();
        const g = GAME_BY_ID[modalGameId];
        timerSeconds = (g ? g.duration : 10) * 60;
        updateTimerDisplay();
        return;
      }
      if (t.id === 'btn-timer-plus') {
        timerSeconds += 60;
        updateTimerDisplay();
        return;
      }
    });

    // Inputs & Selects
    const instantToggle = document.getElementById('toggle-instant-daily');
    if (instantToggle) {
      instantToggle.addEventListener('change', function () {
        state.instantOnlyDaily = instantToggle.checked;
        ensureDailyDeck(getActiveChild(), true);
        saveState();
        renderDailyView();
      });
    }

    const searchInput = document.getElementById('lib-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.libSearch = searchInput.value;
        state.libLimit = 24;
        renderLibraryView();
      });
    }

    const matchAgeChk = document.getElementById('lib-match-age');
    if (matchAgeChk) {
      matchAgeChk.addEventListener('change', function () {
        state.libMatchAge = matchAgeChk.checked;
        state.libLimit = 24;
        renderLibraryView();
      });
    }

    const prepSel = document.getElementById('lib-prep-select');
    if (prepSel) prepSel.addEventListener('change', function () { state.libPrep = prepSel.value; state.libLimit = 24; renderLibraryView(); });
    const spaceSel = document.getElementById('lib-space-select');
    if (spaceSel) spaceSel.addEventListener('change', function () { state.libSpace = spaceSel.value; state.libLimit = 24; renderLibraryView(); });
    const statusSel = document.getElementById('lib-status-select');
    if (statusSel) statusSel.addEventListener('change', function () { state.libStatus = statusSel.value; state.libLimit = 24; renderLibraryView(); });

    // Import JSON backup
    const importIn = document.getElementById('input-import-json');
    if (importIn) {
      importIn.addEventListener('change', function () {
        const file = importIn.files && importIn.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function () {
          try {
            const parsed = JSON.parse(String(reader.result || '{}'));
            if (!parsed || !Array.isArray(parsed.children) || parsed.children.length === 0) {
              throw new Error('Định dạng JSON không hợp lệ');
            }
            state = Object.assign({}, state, parsed, { agePickerExpanded: false });
            if (!state.familyKey || normalizeFamilyKey(state.familyKey).length < 4) {
              state.familyKey = DEFAULT_FAMILY_KEY;
            }
            refreshAllAutoAges();
            ensureDailyDeck(getActiveChild(), false, true);
            saveState(false, true);
            renderAll();
            showToast('📤 Đã khôi phục dữ liệu thành công!', 'success');
          } catch (err) {
            showToast('Không đọc được tệp JSON sao lưu.', 'warn');
          }
          importIn.value = '';
        };
        reader.readAsText(file);
      });
    }

    // Edit child form (name, avatar, birthdate auto-age)
    const editDobIn = document.getElementById('edit-child-birthdate');
    if (editDobIn) {
      editDobIn.addEventListener('change', function () { updateEditAgePreview(editDobIn.value); });
      editDobIn.addEventListener('input', function () { updateEditAgePreview(editDobIn.value); });
    }
    const editChildForm = document.getElementById('edit-child-form');
    if (editChildForm) {
      editChildForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const child = getActiveChild();
        if (!child) return;
        const nameIn = document.getElementById('edit-child-name');
        const dobIn = document.getElementById('edit-child-birthdate');
        const avatarIn = document.getElementById('edit-child-avatar');
        const newName = (nameIn ? nameIn.value : '').trim().slice(0, 60);
        if (!newName) {
          showToast('Vui lòng nhập tên gọi của bé.', 'warn');
          return;
        }
        const newDob = dobIn ? dobIn.value : '';
        const calc = computeAgeFromBirthDate(newDob);
        if (!calc) {
          showToast('Vui lòng chọn ngày sinh hợp lệ.', 'warn');
          return;
        }
        const ageChanged = child.ageMode !== calc.ageMode || child.ageValue !== calc.ageValue;
        child.name = newName;
        child.avatar = (avatarIn && avatarIn.value) || child.avatar || '👶';
        child.birthDate = newDob;
        child.autoAge = true;
        child.ageMode = calc.ageMode;
        child.ageValue = calc.ageValue;
        if (ageChanged) {
          ensureDailyDeck(child, true, true);
        }
        saveState(false, true);
        deleteConfirmArmed = false;
        const m = document.getElementById('edit-child-modal');
        if (m) m.classList.add('hidden');
        renderAll();
        showToast('✅ Đã cập nhật hồ sơ ' + child.name + ' (' + getAgeLabel(child) + ')!', 'success');
      });
    }

    // Add child form (auto-calculates age from birthdate!)
    const addChildForm = document.getElementById('add-child-form');
    if (addChildForm) {
      addChildForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const nameIn = document.getElementById('new-child-name');
        const dobIn = document.getElementById('new-child-birthdate');
        const name = (nameIn.value || '').trim() || ('Bé #' + (state.children.length + 1));
        const dob = dobIn.value || defaultBirthDateMonthsAgo(12);
        const kid = createDefaultChild(name, dob);
        state.children.push(kid);
        state.activeChildId = kid.id;
        ensureDailyDeck(kid, true, true);
        saveState(false, true);
        nameIn.value = '';
        document.getElementById('add-child-modal').classList.add('hidden');
        renderAll();
        showToast('👶 Đã thêm ' + name + ' (' + getAgeLabel(kid) + ') & gợi ý 3 trò phù hợp!', 'success');
      });
    }

    // Journal note form
    const journalForm = document.getElementById('journal-note-form');
    if (journalForm) {
      journalForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const textEl = document.getElementById('journal-note-text');
        const tagEl = document.getElementById('journal-note-game');
        const text = (textEl.value || '').trim();
        if (!text) return;
        const child = getActiveChild();
        if (!child.journal) child.journal = [];
        child.journal.unshift({
          id: 'note_' + Date.now(),
          date: getTodayKey(),
          gameTitle: (tagEl.value || '').trim(),
          text: text
        });
        textEl.value = '';
        tagEl.value = '';
        saveState(false, true);
        renderJournalView();
        showToast('📝 Đã lưu khoảnh khắc đáng nhớ của bé!', 'success');
      });
    }

    ['game-detail-modal', 'add-child-modal', 'edit-child-modal', 'cloud-sync-modal'].forEach(function (id) {
      const m = document.getElementById(id);
      if (m) {
        m.addEventListener('click', function (e) {
          if (e.target === m) {
            if (id === 'game-detail-modal') closeGameModal();
            else {
              m.classList.add('hidden');
              if (id === 'edit-child-modal') deleteConfirmArmed = false;
            }
          }
        });
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeGameModal();
        deleteConfirmArmed = false;
        ['add-child-modal', 'edit-child-modal', 'cloud-sync-modal'].forEach(function (id) {
          const m = document.getElementById(id);
          if (m) m.classList.add('hidden');
        });
      }
    });
  }

  window.addEventListener('DOMContentLoaded', function () {
    refreshAllAutoAges();
    ensureDailyDeck(getActiveChild(), false, true);
    bindEvents();
    renderAll();
    if (state.familyKey && state.familyKey.length >= 4 && isCloudEndpointAvailable()) {
      pullFromCloudflareD1(true, true);
    }
  });
})();
