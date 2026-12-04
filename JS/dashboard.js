document.addEventListener('DOMContentLoaded', async () => {
  const settings = Storage.getSettings();
  document.body.classList.toggle('dark', settings.theme === 'dark');

  const monthPicker = document.getElementById('monthPicker');
  monthPicker.value = Utils.getCurrentMonth();

  await renderDashboard(monthPicker.value);

  monthPicker.addEventListener('change', () => renderDashboard(monthPicker.value));
});

async function renderDashboard(month) {
  const settings = Storage.getSettings();
  const entries = await Storage.getEntriesByMonth(month);

  const income = entries.filter(e => e.type === 'income');
  const expense = entries.filter(e => e.type === 'expense');

  const totalIncome = Utils.sum(income);
  const totalExpense = Utils.sum(expense);
  const savings = totalIncome - totalExpense;
  const budget = Number(settings.monthlyBudget) || 0;
  const usedPercent = budget > 0 ? Math.min((totalExpense / budget) * 100, 999).toFixed(0) : 0;

  document.getElementById('totalIncome').textContent = Utils.formatCurrency(totalIncome, settings.currency);
  document.getElementById('totalExpense').textContent = Utils.formatCurrency(totalExpense, settings.currency);
  document.getElementById('totalSavings').textContent = Utils.formatCurrency(savings, settings.currency);
  document.getElementById('budgetUsed').textContent = usedPercent + '%';

  // Recent transactions (last 5)
  const recentList = document.getElementById('recentList');
  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  recentList.innerHTML = sorted.length
    ? sorted.map(e => `
        <li>
          <span>${e.date} • ${e.category}${e.note ? ' — ' + e.note : ''}</span>
          <strong style="color:${e.type === 'income' ? 'var(--income)' : 'var(--expense)'}">
            ${e.type === 'income' ? '+' : '-'}${Utils.formatCurrency(e.amount, settings.currency)}
          </strong>
        </li>`).join('')
    : '<li>No transactions yet. Click + to add one.</li>';

  // Charts
  const categoryData = Utils.groupByCategory(expense);
  renderPieChart(categoryData, settings.currency);

  const last6 = Utils.getLastNMonths(6, month);
  const incomeSeries = [], expenseSeries = [];
  for (const m of last6) {
    const mEntries = await Storage.getEntriesByMonth(m);
    incomeSeries.push(Utils.sum(mEntries.filter(e => e.type === 'income')));
    expenseSeries.push(Utils.sum(mEntries.filter(e => e.type === 'expense')));
  }
  renderBarChart(last6.map(Utils.monthLabel), incomeSeries, expenseSeries);
}