// Utility helpers
const Utils = {
  formatCurrency(amount, symbol = '₹') {
    const n = Number(amount) || 0;
    return symbol + n.toLocaleString('en-IN', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    });
  },

  getCurrentMonth() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  },

  getPreviousMonth(monthStr) {
    const [y, m] = monthStr.split('-').map(Number);
    const d = new Date(y, m - 2, 1); // m-1 is 0-indexed; subtract 1 more
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  },

  getLastNMonths(n, endMonth = Utils.getCurrentMonth()) {
    const result = [];
    let [y, m] = endMonth.split('-').map(Number);
    for (let i = 0; i < n; i++) {
      result.unshift(`${y}-${String(m).padStart(2, '0')}`);
      m--;
      if (m === 0) { m = 12; y--; }
    }
    return result;
  },

  monthLabel(monthStr) {
    const [y, m] = monthStr.split('-').map(Number);
    const d = new Date(y, m - 1, 1);
    return d.toLocaleString('en-IN', { month: 'short', year: 'numeric' });
  },

  sum(list) {
    return list.reduce((a, b) => a + Number(b.amount || 0), 0);
  },

  groupByCategory(entries) {
    return entries.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + Number(e.amount);
      return acc;
    }, {});
  },

  generateId() {
    return 'id_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
  }
};