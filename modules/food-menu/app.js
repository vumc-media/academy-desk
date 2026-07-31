(() => {
  const STORAGE_KEY = 'academyDeskFoodMenusV2';
  const LEGACY_STORAGE_KEY = 'academyDeskFoodMenusV1';
  const menuGrid = document.getElementById('menuGrid');
  const weekRange = document.getElementById('weekRange');
  const saveNotice = document.getElementById('saveNotice');
  let currentMonday = getMonday(new Date());
  let menus = loadMenus();

  function getMonday(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const day = d.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    d.setDate(d.getDate() + diff);
    d.setHours(12, 0, 0, 0);
    return d;
  }

  function addDays(date, days) {
    const next = new Date(date);
    next.setDate(next.getDate() + days);
    return next;
  }

  function keyFor(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function loadMenus() {
    try {
      const current = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (current) return current;

      const legacy = JSON.parse(localStorage.getItem(LEGACY_STORAGE_KEY)) || {};
      const migrated = {};
      Object.entries(legacy).forEach(([date, item]) => {
        migrated[date] = {
          breakfast: item.breakfast || '',
          morningSnack: item.snack || '',
          afternoonSnack: '',
          updatedAt: item.updatedAt || ''
        };
      });
      return migrated;
    } catch { return {}; }
  }

  function formatWeek(monday) {
    const friday = addDays(monday, 4);
    const sameMonth = monday.getMonth() === friday.getMonth();
    const start = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric' }).format(monday);
    const end = new Intl.DateTimeFormat('en-US', sameMonth ? { day: 'numeric', year: 'numeric' } : { month: 'long', day: 'numeric', year: 'numeric' }).format(friday);
    return `${start}–${end}`;
  }

  function render() {
    weekRange.textContent = formatWeek(currentMonday);
    menuGrid.innerHTML = '';
    for (let i = 0; i < 5; i += 1) {
      const date = addDays(currentMonday, i);
      const key = keyFor(date);
      const saved = menus[key] || { breakfast: '', morningSnack: '', afternoonSnack: '' };
      const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(date);
      const dateLabel = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(date);
      const card = document.createElement('article');
      card.className = 'day-card';
      card.dataset.date = key;
      card.innerHTML = `
        <div class="day-header"><span>${dateLabel}</span><h3>${weekday}</h3></div>
        <div class="fields">
          <div class="field breakfast"><label for="breakfast-${key}">Breakfast</label><textarea id="breakfast-${key}" data-field="breakfast" placeholder="Enter breakfast menu">${escapeHtml(saved.breakfast)}</textarea></div>
          <div class="field morning-snack"><label for="morning-snack-${key}">Morning Snack</label><textarea id="morning-snack-${key}" data-field="morningSnack" placeholder="Enter morning snack">${escapeHtml(saved.morningSnack)}</textarea></div>
          <div class="field afternoon-snack"><label for="afternoon-snack-${key}">Afternoon Snack</label><span class="field-note">After naptime</span><textarea id="afternoon-snack-${key}" data-field="afternoonSnack" placeholder="Enter after-naptime snack">${escapeHtml(saved.afternoonSnack)}</textarea></div>
        </div>`;
      menuGrid.appendChild(card);
    }
  }

  function escapeHtml(value) {
    return String(value || '').replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
  }

  function saveMenu() {
    document.querySelectorAll('.day-card').forEach(card => {
      const key = card.dataset.date;
      const breakfast = card.querySelector('[data-field="breakfast"]').value.trim();
      const morningSnack = card.querySelector('[data-field="morningSnack"]').value.trim();
      const afternoonSnack = card.querySelector('[data-field="afternoonSnack"]').value.trim();
      menus[key] = { breakfast, morningSnack, afternoonSnack, updatedAt: new Date().toISOString() };
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(menus));
    saveNotice.textContent = 'Menu saved for this week.';
    window.setTimeout(() => { saveNotice.textContent = ''; }, 2500);
  }

  document.getElementById('saveMenuBtn').addEventListener('click', saveMenu);
  document.getElementById('prevWeekBtn').addEventListener('click', () => { saveMenu(); currentMonday = addDays(currentMonday, -7); render(); });
  document.getElementById('nextWeekBtn').addEventListener('click', () => { saveMenu(); currentMonday = addDays(currentMonday, 7); render(); });
  document.getElementById('currentWeekBtn').addEventListener('click', () => { saveMenu(); currentMonday = getMonday(new Date()); render(); });
  render();
})();
