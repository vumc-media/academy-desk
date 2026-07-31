(() => {
  const now = new Date();
  const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'America/New_York' }).format(now);
  const number = new Intl.DateTimeFormat('en-US', { day: 'numeric', timeZone: 'America/New_York' }).format(now);
  const monthYear = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'America/New_York' }).format(now);
  document.getElementById('weekday').textContent = weekday;
  document.getElementById('dateNumber').textContent = number;
  document.getElementById('monthYear').textContent = monthYear;
})();
