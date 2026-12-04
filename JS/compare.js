let _compareChart = null;

document.addEventListener('DOMContentLoaded', () => {
  const settings = Storage.getSettings();
  document.body.classList.toggle('dark', settings.theme === 'dark');

  const curr = document.getElementById('currentMonth');
  const prev = document.getElementById('previousMonth');
  const now = Utils.getCurrentMonth();
  curr.value = now;
  prev.value = Utils.getPreviousMonth(now);

  document.getElementById('compareBtn').addEventListener('click', () => doCompare(curr.value, prev.value));
});

async function doCompare(currentMonth, previousMonth) {
  const settings = Storage.getSettings();
  const currEntries = (await Storage.getEntriesByMonth(currentMonth)).filter(e => e.type === 'expense');
  const prevEntries = (await Storage.getEntriesByMonth(previousMonth)).filter(e => e.type === 'expense');

  const currTotal = Utils.sum(currEntries);
  const prevTotal = Utils.sum(prevEntries);
  const diff = currTotal - prevTotal;
  const percent = prevTotal > 0 ? ((diff / prevTotal) * 100).toFixed(1) : (currTotal > 0 ? 100 : 0);

  const summary = document.getElementById('summaryBox');
  summary.classList.remove('hidden');

  const arrow = diff > 0 ? '↑' : diff < 0 ? '↓' : '→';
  const color = diff > 0 ? 'var(--expense)' : diff < 0 ? 'var(--income)' : 'var(--muted)';
  const msg = diff > 0
    ? `Aapne is mahine ${Utils.formatCurrency(Math.abs(diff), settings.currency)} zyada kharch kiya (${Math.abs(percent)}% ↑)`
    : diff < 0
    ? `Aapne is mahine ${Utils.formatCurrency(Math.abs(diff), settings.currency)} kam kharch kiya (${Math.abs(percent)}% ↓)`
    : 'Dono mahine ka kharch barabar hai.';

  summary.innerHTML = `
    <div class="compare-row">
      <div><span>${Utils.monthLabel(previousMonth)}</span><strong>${Utils.formatCurrency(prevTotal, settings.currency)}</strong></div>
      <div><span>${Utils.monthLabel(currentMonth)}</span><strong>${Utils.formatCurrency(currTotal, settings.currency)}</strong></div>
      <div><span>Difference</span><strong style="color:${color}">${arrow} ${Utils.formatCurrency(Math.abs(diff), settings.currency)}</strong></div>
    </div>
    <p class="compare-msg">${msg}</p>
  `;

  // Per-category comparison
  const currCat = Utils.groupByCategory(currEntries);
  const prevCat = Utils.groupByCategory(prevEntries);
  const allCats = [...new Set([...Object.keys(currCat), ...Object.keys(prevCat)])];

  const currData = allCats.map(c => currCat[c] || 0);
  const prevData = allCats.map(c => prevCat[c] || 0);

  const ctx = document.getElementById('compareBar');
  if (_compareChart) _compareChart.destroy();

  _compareChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: allCats,
      datasets: [
        { label: Utils.monthLabel(previousMonth), data: prevData, backgroundColor: '#94a3b8' },
        { label: Utils.monthLabel(currentMonth), data: currData, backgroundColor: '#3b82f6' }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'bottom' } },
      scales: { y: { beginAtZero: true } }
    }
  });
}