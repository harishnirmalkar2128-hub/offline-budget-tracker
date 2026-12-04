let _pieChart = null;
let _barChart = null;

function renderPieChart(categoryMap, currency = '₹') {
  const ctx = document.getElementById('pieChart');
  if (!ctx) return;

  const labels = Object.keys(categoryMap);
  const data = Object.values(categoryMap);

  if (_pieChart) _pieChart.destroy();

  const colors = [
    '#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6',
    '#ec4899', '#14b8a6', '#f97316', '#6366f1', '#84cc16'
  ];

  _pieChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: labels.length ? labels : ['No data'],
      datasets: [{
        data: data.length ? data : [1],
        backgroundColor: labels.length ? colors : ['#e5e7eb'],
        borderWidth: 2,
        borderColor: getComputedStyle(document.body).getPropertyValue('--card') || '#fff'
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'bottom' },
        tooltip: {
          callbacks: {
            label: (c) => `${c.label}: ${currency}${c.parsed.toLocaleString('en-IN')}`
          }
        }
      }
    }
  });
}

function renderBarChart(labels, incomeData, expenseData) {
  const ctx = document.getElementById('barChart');
  if (!ctx) return;

  if (_barChart) _barChart.destroy();

  _barChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label: 'Income', data: incomeData, backgroundColor: '#10b981' },
        { label: 'Expense', data: expenseData, backgroundColor: '#ef4444' }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'bottom' } },
      scales: { y: { beginAtZero: true } }
    }
  });
}