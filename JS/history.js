let _allEntries = [];

document.addEventListener('DOMContentLoaded', async () => {
  const settings = Storage.getSettings();
  document.body.classList.toggle('dark', settings.theme === 'dark');

  _allEntries = await Storage.getAllEntries();
  renderTable(_allEntries);

  document.getElementById('filterMonth').addEventListener('change', applyFilters);
  document.getElementById('filterType').addEventListener('change', applyFilters);
  document.getElementById('clearFilters').addEventListener('click', () => {
    document.getElementById('filterMonth').value = '';
    document.getElementById('filterType').value = 'all';
    renderTable(_allEntries);
  });
});

function applyFilters() {
  const month = document.getElementById('filterMonth').value;
  const type = document.getElementById('filterType').value;

  let filtered = [..._allEntries];
  if (month) filtered = filtered.filter(e => e.date.startsWith(month));
  if (type !== 'all') filtered = filtered.filter(e => e.type === type);
  renderTable(filtered);
}

function renderTable(entries) {
  const settings = Storage.getSettings();
  const tbody = document.getElementById('historyBody');

  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));

  tbody.innerHTML = sorted.length
    ? sorted.map(e => `
      <tr>
        <td>${e.date}</td>
        <td><span class="badge ${e.type}">${e.type}</span></td>
        <td>${e.category}</td>
        <td style="color:${e.type === 'income' ? 'var(--income)' : 'var(--expense)'}">
          ${e.type === 'income' ? '+' : '-'}${Utils.formatCurrency(e.amount, settings.currency)}
        </td>
        <td>${e.note || '—'}</td>
        <td><button class="del-btn" data-id="${e.id}">🗑</button></td>
      </tr>`).join('')
    : '<tr><td colspan="6" style="text-align:center;color:var(--muted)">No entries found</td></tr>';

  tbody.querySelectorAll('.del-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (confirm('Delete this entry?')) {
        await Storage.deleteEntry(btn.dataset.id);
        _allEntries = await Storage.getAllEntries();
        applyFilters();
      }
    });
  });
}