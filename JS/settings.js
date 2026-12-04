document.addEventListener('DOMContentLoaded', () => {
  const settings = Storage.getSettings();
  document.body.classList.toggle('dark', settings.theme === 'dark');

  const currencyInput = document.getElementById('currency');
  const themeSelect = document.getElementById('theme');
  const budgetInput = document.getElementById('monthlyBudget');
  const categoryList = document.getElementById('categoryList');

  currencyInput.value = settings.currency;
  themeSelect.value = settings.theme;
  budgetInput.value = settings.monthlyBudget || 0;

  function renderCategories() {
    const s = Storage.getSettings();
    categoryList.innerHTML = s.categories
      .map(c => `
        <div class="category-chip">
          ${c}
          <button data-cat="${c}" title="Remove">×</button>
        </div>`).join('');

    categoryList.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const s2 = Storage.getSettings();
        s2.categories = s2.categories.filter(x => x !== btn.dataset.cat);
        Storage.saveSettings(s2);
        renderCategories();
      });
    });
  }

  renderCategories();

  document.getElementById('addCategoryBtn').addEventListener('click', () => {
    const val = document.getElementById('newCategory').value.trim();
    if (!val) return;
    const s = Storage.getSettings();
    if (!s.categories.includes(val)) {
      s.categories.push(val);
      Storage.saveSettings(s);
      renderCategories();
    }
    document.getElementById('newCategory').value = '';
  });

  document.getElementById('saveSettings').addEventListener('click', () => {
    const s = Storage.getSettings();
    s.currency = currencyInput.value || '₹';
    s.theme = themeSelect.value;
    s.monthlyBudget = Number(budgetInput.value) || 0;
    Storage.saveSettings(s);

    document.body.classList.toggle('dark', s.theme === 'dark');

    const msg = document.getElementById('saveMsg');
    msg.textContent = '✓ Settings saved';
    setTimeout(() => { msg.textContent = ''; }, 2500);
  });

  document.getElementById('resetData').addEventListener('click', async () => {
    if (confirm('⚠️ This will delete ALL entries and settings. Continue?')) {
      await Storage.clearAll();
      location.reload();
    }
  });
});