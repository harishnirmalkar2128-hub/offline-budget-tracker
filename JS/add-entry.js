document.addEventListener('DOMContentLoaded', () => {
  const settings = Storage.getSettings();
  document.body.classList.toggle('dark', settings.theme === 'dark');

  const typeSelect = document.getElementById('type');
  const categorySelect = document.getElementById('category');
  const dateInput = document.getElementById('date');

  function loadCategories() {
    const s = Storage.getSettings();
    categorySelect.innerHTML = s.categories
      .map(c => `<option value="${c}">${c}</option>`)
      .join('');
  }

  loadCategories();
  dateInput.value = new Date().toISOString().slice(0, 10);

  document.getElementById('entryForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const entry = {
      id: Utils.generateId(),
      type: typeSelect.value,
      amount: parseFloat(document.getElementById('amount').value),
      category: categorySelect.value,
      date: dateInput.value,
      note: document.getElementById('note').value.trim()
    };

    if (!entry.amount || entry.amount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    await Storage.addEntry(entry);

    const msg = document.getElementById('statusMsg');
    msg.textContent = `✓ Entry saved: ${entry.type} of ${Utils.formatCurrency(entry.amount, settings.currency)}`;
    setTimeout(() => { msg.textContent = ''; }, 3000);

    e.target.reset();
    dateInput.value = new Date().toISOString().slice(0, 10);
    loadCategories();
  });
});