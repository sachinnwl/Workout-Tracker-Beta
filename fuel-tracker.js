(function (global) {
  'use strict';
  const STORAGE_KEY = 'wt_fuel_tracker_v1';
  const OIL_MODIFIERS = [
    { id: 'none', label: 'No Extra Oil', kcal: 0, fat: 0 },
    { id: 'low', label: 'Low (1/2 tsp)', kcal: 22, fat: 2.5 },
    { id: 'home', label: 'Home (1 tsp)', kcal: 45, fat: 5 },
    { id: 'rest', label: 'Restaurant (1 tbsp)', kcal: 135, fat: 15 },
    { id: 'ghee', label: 'Ghee Tadka (1 tsp)', kcal: 45, fat: 5 }
  ];
  const FOOD_DB = [
    { id: 'chapati', name: 'Wheat Chapati / Phulka', aliases: 'roti poli', region: 'Maharashtrian', tag: 'Home', unit: 'piece', grams: 35, kcal: 105, p: 3.1, c: 20, f: 1.5, fib: 2.5, oilOpt: true },
    { id: 'jowar_bhakri', name: 'Jowar Bhakri', aliases: 'bhakri millet', region: 'Maharashtrian', tag: 'Home', unit: 'piece', grams: 60, kcal: 145, p: 4.5, c: 30, f: 1.0, fib: 4.2, oilOpt: false },
    { id: 'bajra_bhakri', name: 'Bajra Bhakri', aliases: 'bajri', region: 'Maharashtrian', tag: 'Home', unit: 'piece', grams: 60, kcal: 165, p: 5.0, c: 31, f: 2.2, fib: 4.5, oilOpt: false },
    { id: 'moong_varan', name: 'Moong Dal Varan', aliases: 'varan dal yellow dal', region: 'Maharashtrian', tag: 'Home', unit: 'katori', grams: 150, kcal: 130, p: 7.5, c: 19, f: 2.5, fib: 4.0, oilOpt: true },
    { id: 'toor_dal', name: 'Toor Dal Tadka', aliases: 'dal fry', region: 'Pan-Indian', tag: 'Home', unit: 'katori', grams: 150, kcal: 155, p: 8.0, c: 21, f: 4.2, fib: 4.5, oilOpt: true },
    { id: 'steamed_rice', name: 'Steamed Rice (Bhat)', aliases: 'bhat chawal', region: 'Maharashtrian', tag: 'Home', unit: 'katori', grams: 150, kcal: 195, p: 4.0, c: 43, f: 0.4, fib: 0.6, oilOpt: true },
    { id: 'poha', name: 'Kanda Poha', aliases: 'pohe flattened rice', region: 'Maharashtrian', tag: 'Breakfast', unit: 'plate', grams: 160, kcal: 245, p: 5.0, c: 41, f: 6.5, fib: 3.0, oilOpt: true },
    { id: 'upma', name: 'Rava Upma', aliases: 'upit suji', region: 'South/West', tag: 'Breakfast', unit: 'plate', grams: 160, kcal: 230, p: 5.5, c: 36, f: 6.8, fib: 2.5, oilOpt: true },
    { id: 'mix_sabzi', name: 'Dry Mix Veg Sabzi', aliases: 'bhaji subzi', region: 'Maharashtrian', tag: 'Home', unit: 'katori', grams: 140, kcal: 120, p: 3.5, c: 14, f: 5.5, fib: 4.5, oilOpt: true },
    { id: 'shev_bhaji', name: 'Shev Bhaji', aliases: 'kolhapuri khandeshi', region: 'Maharashtrian', tag: 'Street', unit: 'katori', grams: 160, kcal: 290, p: 6.5, c: 24, f: 19.0, fib: 3.5, oilOpt: true },
    { id: 'usal_sprouts', name: 'Matki / Sprouts Usal', aliases: 'matki bhaji sprouts', region: 'Maharashtrian', tag: 'Home', unit: 'katori', grams: 150, kcal: 145, p: 9.5, c: 20, f: 3.0, fib: 6.5, oilOpt: true },
    { id: 'curd', name: 'Plain Curd (Dahi)', aliases: 'dahi yogurt', region: 'Pan-Indian', tag: 'Home', unit: 'katori', grams: 120, kcal: 75, p: 4.2, c: 5.6, f: 3.8, fib: 0, oilOpt: false },
    { id: 'buttermilk', name: 'Masala Taak / Buttermilk', aliases: 'chaas taak', region: 'Maharashtrian', tag: 'Home', unit: 'glass', grams: 250, kcal: 45, p: 2.5, c: 4.0, f: 2.0, fib: 0, oilOpt: false },
    { id: 'overnight_oats', name: 'Overnight Oats (Milk + Seeds)', aliases: 'oats breakfast', region: 'Fitness', tag: 'Home', unit: 'bowl', grams: 250, kcal: 310, p: 14.0, c: 45, f: 7.5, fib: 6.5, oilOpt: false },
    { id: 'soya_chunks', name: 'Soya Chunks (50g dry cooked)', aliases: 'soya badi mealmaker', region: 'Fitness', tag: 'Home', unit: 'katori', grams: 140, kcal: 175, p: 26.0, c: 16, f: 0.5, fib: 6.5, oilOpt: true },
    { id: 'superyou_protein', name: 'SuperYou Yeast Protein', aliases: 'protein shake', region: 'Fitness', tag: 'Supplement', unit: 'scoop', grams: 33, kcal: 125, p: 24.0, c: 3.5, f: 1.5, fib: 0.5, oilOpt: false },
    { id: 'plant_protein', name: 'GNC Plant Protein', aliases: 'protein shake vegan', region: 'Fitness', tag: 'Supplement', unit: 'scoop', grams: 35, kcal: 130, p: 24.0, c: 4.0, f: 1.8, fib: 1.0, oilOpt: false },
    { id: 'boiled_egg', name: 'Boiled Egg (Whole)', aliases: 'anda eggs', region: 'Pan-Indian', tag: 'Eggetarian', unit: 'piece', grams: 50, kcal: 78, p: 6.3, c: 0.6, f: 5.3, fib: 0, oilOpt: false },
    { id: 'egg_white', name: 'Egg White (Boiled)', aliases: 'anda white', region: 'Pan-Indian', tag: 'Eggetarian', unit: 'piece', grams: 33, kcal: 17, p: 3.6, c: 0.2, f: 0.1, fib: 0, oilOpt: false },
    { id: 'roasted_chana', name: 'Roasted Chana', aliases: 'futan bhuna chana', region: 'Maharashtrian', tag: 'Snack', unit: 'katori', grams: 40, kcal: 145, p: 8.5, c: 23, f: 2.0, fib: 5.0, oilOpt: false },
    { id: 'makhana', name: 'Roasted Makhana', aliases: 'fox nuts', region: 'Pan-Indian', tag: 'Snack', unit: 'cup', grams: 30, kcal: 105, p: 2.9, c: 22, f: 0.3, fib: 2.0, oilOpt: true },
    { id: 'soaked_almonds', name: 'Soaked Almonds (5 pcs)', aliases: 'badam', region: 'Pan-Indian', tag: 'Morning', unit: 'serving', grams: 7, kcal: 42, p: 1.5, c: 1.5, f: 3.6, fib: 0.9, oilOpt: false },
    { id: 'salad', name: 'Koshimbir / Cucumber Salad', aliases: 'salad kanda kakdi', region: 'Maharashtrian', tag: 'Home', unit: 'katori', grams: 120, kcal: 40, p: 1.8, c: 7.0, f: 0.5, fib: 2.5, oilOpt: false },
    { id: 'idli', name: 'Idli', aliases: 'steamed idli', region: 'South Indian', tag: 'Breakfast', unit: 'piece', grams: 40, kcal: 58, p: 2.0, c: 12, f: 0.4, fib: 0.8, oilOpt: false },
    { id: 'plain_dosa', name: 'Plain Dosa', aliases: 'dosa', region: 'South Indian', tag: 'Breakfast', unit: 'piece', grams: 100, kcal: 165, p: 4.0, c: 28, f: 4.0, fib: 1.8, oilOpt: true },
    { id: 'sambar', name: 'Sambar', aliases: 'sambhar', region: 'South Indian', tag: 'Home', unit: 'katori', grams: 150, kcal: 95, p: 4.5, c: 14, f: 2.5, fib: 3.5, oilOpt: false },
    { id: 'vada_pav', name: 'Vada Pav', aliases: 'batata vada pav', region: 'Maharashtrian', tag: 'Street', unit: 'piece', grams: 110, kcal: 295, p: 6.5, c: 39, f: 12.5, fib: 2.8, oilOpt: true },
    { id: 'misal_pav', name: 'Misal Pav (1 plate + 2 pav)', aliases: 'misal rassa', region: 'Maharashtrian', tag: 'Street', unit: 'plate', grams: 320, kcal: 460, p: 13.0, c: 58, f: 19.0, fib: 7.0, oilOpt: true },
    { id: 'dabeli', name: 'Kutchi Dabeli', aliases: 'dabeli', region: 'West Indian', tag: 'Street', unit: 'piece', grams: 115, kcal: 275, p: 5.5, c: 40, f: 10.5, fib: 2.5, oilOpt: false },
    { id: 'samosa', name: 'Punjabi Samosa', aliases: 'samosa', region: 'Pan-Indian', tag: 'Street', unit: 'piece', grams: 90, kcal: 260, p: 4.5, c: 29, f: 14.0, fib: 2.0, oilOpt: false },
    { id: 'moong_bhaji', name: 'Moong Bhaji (6 pcs)', aliases: 'bhajiya pakoda', region: 'Maharashtrian', tag: 'Street', unit: 'plate', grams: 100, kcal: 280, p: 8.5, c: 26, f: 16.0, fib: 3.5, oilOpt: false },
    { id: 'cutting_chai', name: 'Cutting Chai (with sugar)', aliases: 'tea chaha', region: 'Maharashtrian', tag: 'Street', unit: 'cup', grams: 90, kcal: 65, p: 1.5, c: 10, f: 2.0, fib: 0, oilOpt: false },
    { id: 'black_coffee', name: 'Black Coffee (No Sugar)', aliases: 'coffee preworkout', region: 'Fitness', tag: 'Morning', unit: 'cup', grams: 200, kcal: 5, p: 0.2, c: 0.8, f: 0, fib: 0, oilOpt: false },
    { id: 'maha_thali', name: 'Maharashtrian Home Thali', aliases: '2 chapati varan bhat sabzi dahi', region: 'Maharashtrian', tag: 'Thali', unit: 'plate', grams: 590, kcal: 655, p: 22.0, c: 96, f: 18.0, fib: 13.5, oilOpt: true },
    { id: 'high_pro_thali', name: 'High-Protein Fitness Thali', aliases: '2 chapati soya dal salad taak', region: 'Fitness', tag: 'Thali', unit: 'plate', grams: 690, kcal: 595, p: 44.0, c: 76, f: 10.5, fib: 18.0, oilOpt: true }
  ];
  const DEFAULT_FAVORITES = ['overnight_oats', 'soya_chunks', 'superyou_protein', 'chapati', 'moong_varan', 'boiled_egg'];
  const MEAL_SLOTS = [
    { id: 'morning', label: 'Early Morning', hint: 'Chai, almonds, pre-workout' },
    { id: 'breakfast', label: 'Breakfast', hint: 'Oats, poha, idli, upma' },
    { id: 'lunch', label: 'Lunch', hint: 'Chapati, dal, sabzi, rice, curd' },
    { id: 'snack', label: 'Evening Snack', hint: 'Chana, makhana, vada pav, misal' },
    { id: 'dinner', label: 'Dinner', hint: 'Light meal, eggs, protein shake' }
  ];
  function todayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function defaultState() {
    return {
      profile: { heightCm: 171, weightKg: 78, goal: 'recomp', kcal: 2100, protein: 155, carbs: 210, fat: 60, fiber: 32 },
      xp: 0, level: 1, streak: 0, lastLogDate: null,
      favorites: DEFAULT_FAVORITES.slice(),
      logs: {}
    };
  }
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed, { profile: Object.assign(defaultState().profile, parsed.profile || {}) });
    } catch (e) { return defaultState(); }
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function getBMI(p) {
    const h = (p.heightCm || 171) / 100;
    const v = (p.weightKg || 78) / (h * h);
    if (v < 18.5) return { value: v.toFixed(1), status: 'Underweight', tone: 'watch', focus: 'Calorie-dense whole foods, protein, nuts, dal-rice', avoid: 'Skipping meals' };
    if (v >= 25) return { value: v.toFixed(1), status: 'High BMI', tone: 'over', focus: 'High protein & fiber (soya, sprouts, oats, buttermilk)', avoid: 'Fried snacks (vada pav/samosa), extra oil, sugary chai' };
    if (v >= 23) return { value: v.toFixed(1), status: 'Slightly Elevated', tone: 'watch', focus: 'Protein (soya, dal, eggs), sprouts, salads, oats', avoid: 'Deep-fried street snacks, heavy oil/ghee tadka, extra pav' };
    return { value: v.toFixed(1), status: 'Ideal', tone: 'good', focus: 'Lean protein, high fiber, steady hydration', avoid: 'Excess sugary drinks' };
  }
  function evalBadge(entry, prof) {
    const ratio = entry.p > 0 ? entry.kcal / entry.p : 999;
    if (entry.tag === 'Street' && (entry.f >= 12 || entry.kcal >= 260)) return { tone: 'over', label: 'Over Limit' };
    if (entry.f / Math.max(prof.fat, 1) > 0.28 || entry.kcal / Math.max(prof.kcal, 1) > 0.34) return { tone: 'over', label: 'High Load' };
    if (ratio <= 14 || entry.fib >= 4 || entry.p >= 12) return { tone: 'good', label: 'Good Fit' };
    return { tone: 'watch', label: 'Watch Portion' };
  }
  let state = loadState(), hooks = {}, rootEl = null, activeSlot = 'breakfast', activeFilter = 'All', searchQuery = '', selectedFood = null, selectedQty = 1, selectedOil = 'none', toastTimer = null;
  function awardXP(amount, reason) {
    const today = todayKey();
    state.xp += amount;
    if (state.lastLogDate !== today) {
      const y = new Date(); y.setDate(y.getDate() - 1);
      const yKey = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
      state.streak = state.lastLogDate === yKey ? state.streak + 1 : 1;
      state.lastLogDate = today;
    }
    let need = 150 + state.level * 75;
    while (state.xp >= need) { state.xp -= need; state.level += 1; need = 150 + state.level * 75; }
    saveState();
    showToast('+' + amount + ' XP - ' + reason);
    if (typeof hooks.onXP === 'function') hooks.onXP({ amount, reason, totalXP: state.xp, level: state.level, streak: state.streak });
  }
  function injectStyles() {
    if (document.getElementById('ft-styles')) return;
    const s = document.createElement('style'); s.id = 'ft-styles';
    s.textContent = '.ft-wrap{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#e5e7eb;max-width:520px;margin:0 auto;padding:12px 14px 88px}.ft-card{background:#111827;border:1px solid #1f2937;border-radius:16px;padding:14px;margin-bottom:12px}.ft-header-pill{display:flex;justify-content:space-between;align-items:center;background:#0f172a;border:1px solid #1e293b;border-radius:999px;padding:6px 12px;margin-bottom:12px;font-size:12px}.ft-pill-lvl{color:#10b981;font-weight:700}.ft-ring-row{display:flex;align-items:center;gap:14px}.ft-ring{width:96px;height:96px;border-radius:50%;display:grid;place-items:center;flex-shrink:0}.ft-ring-inner{width:76px;height:76px;border-radius:50%;background:#111827;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}.ft-ring-num{font-size:18px;font-weight:800;line-height:1.05}.ft-ring-sub{font-size:10px;color:#9ca3af}.ft-macros{flex:1;display:grid;gap:7px}.ft-macro-line{display:flex;justify-content:space-between;font-size:11px;margin-bottom:2px}.ft-bar{height:6px;background:#1f2937;border-radius:999px;overflow:hidden}.ft-bar>i{display:block;height:100%;border-radius:999px}.ft-bmi-chip{margin-top:12px;padding:8px 10px;border-radius:10px;font-size:11px;line-height:1.4;background:#0f172a;border-left:3px solid #10b981}.ft-bmi-chip.watch{border-left-color:#f59e0b}.ft-bmi-chip.over{border-left-color:#ef4444}.ft-favs{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px}.ft-fav-btn{flex:0 0 auto;background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:999px;padding:7px 12px;font-size:12px;cursor:pointer;white-space:nowrap}.ft-slot{border:1px solid #1f2937;border-radius:14px;background:#111827;margin-bottom:10px;overflow:hidden}.ft-slot-head{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;cursor:pointer}.ft-slot-title{font-size:14px;font-weight:700}.ft-slot-hint{font-size:11px;color:#9ca3af}.ft-slot-right{display:flex;align-items:center;gap:10px}.ft-slot-kcal{font-size:13px;font-weight:700;color:#10b981}.ft-add-btn{width:30px;height:30px;border-radius:50%;border:none;background:#10b981;color:#052e16;font-size:20px;font-weight:700;cursor:pointer}.ft-slot-body{border-top:1px solid #1f2937;padding:8px 12px;display:none}.ft-slot.open .ft-slot-body{display:block}.ft-entry{display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1px solid #1f293780;font-size:12px;gap:8px}.ft-badge{display:inline-block;font-size:10px;padding:2px 6px;border-radius:999px;font-weight:600;margin-left:6px}.ft-badge.good{background:#064e3b;color:#6ee7b7}.ft-badge.watch{background:#451a03;color:#fcd34d}.ft-badge.over{background:#450a0a;color:#fca5a5}.ft-del{background:transparent;border:none;color:#9ca3af;font-size:16px;cursor:pointer}.ft-overlay{position:fixed;inset:0;background:rgba(2,6,23,.72);z-index:9998;display:none;align-items:flex-end;justify-content:center}.ft-overlay.open{display:flex}.ft-drawer{width:100%;max-width:520px;max-height:82vh;background:#0b1020;border-top-left-radius:20px;border-top-right-radius:20px;border:1px solid #1e293b;padding:14px;overflow-y:auto}.ft-search{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid #334155;background:#111827;color:#f8fafc;font-size:14px;margin-bottom:10px}.ft-chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}.ft-chip{padding:5px 10px;border-radius:999px;font-size:11px;border:1px solid #334155;background:#111827;color:#cbd5e1;cursor:pointer}.ft-chip.active{background:#10b981;color:#052e16;border-color:#10b981;font-weight:700}.ft-food-row{display:flex;justify-content:space-between;align-items:center;padding:10px;border:1px solid #1f2937;border-radius:10px;margin-bottom:7px;cursor:pointer;background:#111827}.ft-save-btn{width:100%;padding:12px;border-radius:12px;border:none;background:#10b981;color:#052e16;font-size:14px;font-weight:800;cursor:pointer;margin-top:12px}.ft-toast{position:fixed;bottom:76px;left:50%;transform:translateX(-50%);background:#064e3b;color:#d1fae5;border:1px solid #10b981;padding:8px 16px;border-radius:999px;font-size:12px;font-weight:700;z-index:9999;opacity:0;pointer-events:none;transition:opacity .2s}.ft-toast.show{opacity:1}';
    document.head.appendChild(s);
  }
  function ensureDayLog(k) {
    if (!state.logs[k]) state.logs[k] = { morning: [], breakfast: [], lunch: [], snack: [], dinner: [] };
    return state.logs[k];
  }
  function showToast(msg) {
    let t = document.getElementById('ft-toast');
    if (!t) { t = document.createElement('div'); t.id = 'ft-toast'; t.className = 'ft-toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2100);
  }
  function addEntry(slotId, food, qty, oilId) {
    const oil = OIL_MODIFIERS.find(o => o.id === oilId) || OIL_MODIFIERS[0];
    const day = ensureDayLog(todayKey());
    day[slotId].push({
      uid: Date.now() + Math.random().toString(36).slice(2, 6), foodId: food.id, name: food.name, tag: food.tag,
      qty, unit: food.unit, grams: Math.round(food.grams * qty), oilLabel: oil.id === 'none' ? '' : oil.label,
      kcal: Math.round(food.kcal * qty + oil.kcal), p: +(food.p * qty).toFixed(1), c: +(food.c * qty).toFixed(1),
      f: +(food.f * qty + oil.fat).toFixed(1), fib: +(food.fib * qty).toFixed(1)
    });
    saveState();
    const totalItems = Object.values(day).reduce((s, a) => s + a.length, 0);
    awardXP(totalItems <= 4 ? (food.tag === 'Thali' ? 35 : 25) : 10, 'Logged ' + food.name);
    render();
  }
  function removeEntry(slotId, uid) {
    const day = ensureDayLog(todayKey());
    day[slotId] = day[slotId].filter(e => e.uid !== uid);
    saveState(); render();
  }
  function openDrawer(slotId) {
    activeSlot = slotId; selectedFood = null; selectedQty = 1; selectedOil = 'none';
    renderDrawer(); document.getElementById('ft-overlay').classList.add('open');
  }
  function closeDrawer() { const o = document.getElementById('ft-overlay'); if (o) o.classList.remove('open'); }
  function renderDrawer() {
    let ov = document.getElementById('ft-overlay');
    if (!ov) {
      ov = document.createElement('div'); ov.id = 'ft-overlay'; ov.className = 'ft-overlay';
      ov.onclick = e => { if (e.target === ov) closeDrawer(); };
      document.body.appendChild(ov);
    }
    if (selectedFood) {
      const oil = OIL_MODIFIERS.find(o => o.id === selectedOil) || OIL_MODIFIERS[0];
      const kcal = Math.round(selectedFood.kcal * selectedQty + oil.kcal);
      ov.innerHTML = '<div class="ft-drawer"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><button class="ft-chip" id="ft-back">&larr; Back</button><strong style="font-size:14px;">Customize Portion</strong><button class="ft-del" id="ft-close">&times;</button></div><div class="ft-card"><div style="font-size:15px;font-weight:700;">' + selectedFood.name + '</div><div style="font-size:11px;color:#9ca3af;margin-top:2px;">' + selectedFood.region + ' - ' + Math.round(selectedFood.grams * selectedQty) + ' g</div><div style="display:flex;justify-content:space-between;margin-top:10px;font-size:12px;"><span><strong style="color:#10b981;">' + kcal + '</strong> kcal</span><span>P ' + (selectedFood.p * selectedQty).toFixed(1) + 'g</span><span>C ' + (selectedFood.c * selectedQty).toFixed(1) + 'g</span><span>F ' + (selectedFood.f * selectedQty + oil.fat).toFixed(1) + 'g</span><span>Fib ' + (selectedFood.fib * selectedQty).toFixed(1) + 'g</span></div></div><div style="font-size:12px;color:#9ca3af;margin-bottom:6px;">Quantity:</div><div class="ft-chips">' + [0.5,1,1.5,2,3].map(q => '<button class="ft-chip ' + (selectedQty === q ? 'active' : '') + '" data-q="' + q + '">' + q + ' ' + selectedFood.unit + '</button>').join('') + '</div>' + (selectedFood.oilOpt ? '<div style="font-size:12px;color:#9ca3af;margin:10px 0 6px;">Oil / Ghee:</div><div class="ft-chips">' + OIL_MODIFIERS.map(o => '<button class="ft-chip ' + (selectedOil === o.id ? 'active' : '') + '" data-o="' + o.id + '">' + o.label + '</button>').join('') + '</div>' : '') + '<button class="ft-save-btn" id="ft-save">Add to ' + MEAL_SLOTS.find(s => s.id === activeSlot).label + ' (+25 XP)</button></div>';
      ov.querySelector('#ft-back').onclick = () => { selectedFood = null; renderDrawer(); };
      ov.querySelector('#ft-close').onclick = closeDrawer;
      ov.querySelectorAll('[data-q]').forEach(b => { b.onclick = () => { selectedQty = +b.dataset.q; renderDrawer(); }; });
      ov.querySelectorAll('[data-o]').forEach(b => { b.onclick = () => { selectedOil = b.dataset.o; renderDrawer(); }; });
      ov.querySelector('#ft-save').onclick = () => { addEntry(activeSlot, selectedFood, selectedQty, selectedOil); closeDrawer(); };
      return;
    }
    const q = searchQuery.trim().toLowerCase();
    const list = FOOD_DB.filter(f => (activeFilter === 'All' || f.region === activeFilter || f.tag === activeFilter) && (!q || f.name.toLowerCase().includes(q) || f.aliases.toLowerCase().includes(q)));
    ov.innerHTML = '<div class="ft-drawer"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><strong style="font-size:15px;">Add to ' + MEAL_SLOTS.find(s => s.id === activeSlot).label + '</strong><button class="ft-del" id="ft-close">&times;</button></div><input class="ft-search" id="ft-q" placeholder="Search poha, chapati, misal, soya, oats..." value="' + searchQuery + '"><div class="ft-chips">' + ['All','Maharashtrian','Fitness','Thali','Street','Breakfast','South Indian'].map(fl => '<button class="ft-chip ' + (activeFilter === fl ? 'active' : '') + '" data-fl="' + fl + '">' + fl + '</button>').join('') + '</div><div>' + (list.map(f => '<div class="ft-food-row" data-fid="' + f.id + '"><div><div style="font-size:13px;font-weight:600;">' + f.name + '</div><div style="font-size:11px;color:#9ca3af;">1 ' + f.unit + ' (' + f.grams + 'g) - P ' + f.p + 'g - C ' + f.c + 'g - F ' + f.f + 'g</div></div><strong style="color:#10b981;font-size:13px;">' + f.kcal + '</strong></div>').join('') || '<div style="text-align:center;color:#9ca3af;padding:20px;">No matching foods found.</div>') + '</div></div>';
    ov.querySelector('#ft-close').onclick = closeDrawer;
    const inp = ov.querySelector('#ft-q');
    inp.oninput = e => { searchQuery = e.target.value; renderDrawer(); const ni = document.getElementById('ft-q'); ni.focus(); ni.setSelectionRange(searchQuery.length, searchQuery.length); };
    ov.querySelectorAll('[data-fl]').forEach(b => { b.onclick = () => { activeFilter = b.dataset.fl; renderDrawer(); }; });
    ov.querySelectorAll('[data-fid]').forEach(r => { r.onclick = () => { selectedFood = FOOD_DB.find(f => f.id === r.dataset.fid); selectedQty = 1; selectedOil = 'none'; renderDrawer(); }; });
  }
  function render() {
    if (!rootEl) return;
    const day = ensureDayLog(todayKey());
    const tot = { kcal: 0, p: 0, c: 0, f: 0, fib: 0 };
    Object.values(day).forEach(arr => arr.forEach(e => { tot.kcal += e.kcal; tot.p += e.p; tot.c += e.c; tot.f += e.f; tot.fib += e.fib; }));
    const prof = state.profile, rem = prof.kcal - tot.kcal, isOver = rem < 0;
    const pct = Math.min(100, Math.round((tot.kcal / Math.max(prof.kcal, 1)) * 100));
    const rc = isOver ? '#ef4444' : '#10b981', bmi = getBMI(prof), need = 150 + state.level * 75;
    const mRow = (lbl, v, g, col) => '<div><div class="ft-macro-line"><span>' + lbl + '</span><span style="color:' + (v > g ? '#fca5a5' : '#e5e7eb') + ';">' + Math.round(v) + '/' + g + 'g' + (v > g ? ' (+' + Math.round(v - g) + ')' : '') + '</span></div><div class="ft-bar"><i style="width:' + Math.min(100, Math.round((v / Math.max(g, 1)) * 100)) + '%;background:' + (v > g ? '#ef4444' : col) + ';"></i></div></div>';
    rootEl.innerHTML = '<div class="ft-wrap"><div class="ft-header-pill"><span class="ft-pill-lvl">FUEL LVL ' + state.level + ' - ' + state.xp + '/' + need + ' XP</span><span>Streak: ' + state.streak + 'd</span></div><div class="ft-card"><div class="ft-ring-row"><div class="ft-ring" style="background:conic-gradient(' + rc + ' ' + (pct * 3.6) + 'deg,#1f2937 0deg);"><div class="ft-ring-inner"><div class="ft-ring-num" style="color:' + rc + ';">' + (isOver ? '+' + Math.abs(Math.round(rem)) : Math.round(rem)) + '</div><div class="ft-ring-sub">' + (isOver ? 'Excess kcal' : 'Left kcal') + '</div></div></div><div class="ft-macros">' + mRow('Protein', tot.p, prof.protein, '#10b981') + mRow('Carbs', tot.c, prof.carbs, '#38bdf8') + mRow('Fat', tot.f, prof.fat, '#f59e0b') + mRow('Fiber', tot.fib, prof.fiber, '#a78bfa') + '</div></div><div class="ft-bmi-chip ' + bmi.tone + '"><strong>BMI ' + bmi.value + ' (' + bmi.status + ')</strong><br><span style="color:#6ee7b7;">Focus:</span> ' + bmi.focus + '<br><span style="color:#fca5a5;">Limit:</span> ' + bmi.avoid + '</div></div><div style="font-size:11px;color:#9ca3af;margin:0 0 6px 2px;">1-Tap Favorites</div><div class="ft-favs">' + state.favorites.map(id => { const f = FOOD_DB.find(x => x.id === id); return f ? '<button class="ft-fav-btn" data-fav="' + f.id + '">+ ' + f.name.split(' (')[0] + ' (' + f.kcal + ')</button>' : ''; }).join('') + '</div><div style="margin-top:12px;">' + MEAL_SLOTS.map(s => { const items = day[s.id] || []; const sk = items.reduce((a, b) => a + b.kcal, 0); return '<div class="ft-slot ' + (items.length ? 'open' : '') + '"><div class="ft-slot-head"><div><div class="ft-slot-title">' + s.label + '</div><div class="ft-slot-hint">' + (items.length ? items.length + ' item(s)' : s.hint) + '</div></div><div class="ft-slot-right"><span class="ft-slot-kcal">' + sk + ' kcal</span><button class="ft-add-btn" data-add="' + s.id + '">+</button></div></div><div class="ft-slot-body">' + items.map(e => { const b = evalBadge(e, prof); return '<div class="ft-entry"><div><strong>' + e.name + '</strong><span class="ft-badge ' + b.tone + '">' + b.label + '</span><div style="font-size:10px;color:#9ca3af;">' + e.qty + ' ' + e.unit + ' (' + e.grams + 'g)' + (e.oilLabel ? ' - ' + e.oilLabel : '') + ' - P ' + e.p + 'g C ' + e.c + 'g F ' + e.f + 'g</div></div><div style="display:flex;align-items:center;gap:4px;"><strong>' + e.kcal + '</strong><button class="ft-del" data-del="' + s.id + '|' + e.uid + '">&times;</button></div></div>'; }).join('') + '</div></div>'; }).join('') + '</div></div>';
    rootEl.querySelectorAll('[data-fav]').forEach(b => { b.onclick = () => { const f = FOOD_DB.find(x => x.id === b.dataset.fav); if (f) addEntry(activeSlot, f, 1, 'none'); }; });
    rootEl.querySelectorAll('.ft-slot-head').forEach(h => { h.onclick = e => { if (!e.target.closest('[data-add]')) h.parentElement.classList.toggle('open'); }; });
    rootEl.querySelectorAll('[data-add]').forEach(b => { b.onclick = e => { e.stopPropagation(); openDrawer(b.dataset.add); }; });
    rootEl.querySelectorAll('[data-del]').forEach(b => { b.onclick = () => { const p = b.dataset.del.split('|'); removeEntry(p[0], p[1]); }; });
  }
  global.FuelTracker = {
    init(opts) {
      opts = opts || {}; injectStyles(); hooks = opts;
      rootEl = document.getElementById(opts.containerId || 'fuel-tracker-root');
      if (opts.profile) { state.profile = Object.assign(state.profile, opts.profile); saveState(); }
      render();
    },
    setProfile(u) { state.profile = Object.assign(state.profile, u); saveState(); render(); },
    getState() { return state; }
  };
})(window);
