document.addEventListener('DOMContentLoaded', () => {
  const exportBtn = document.getElementById('exportBtn');
  const importInput = document.getElementById('importInput');

  if (exportBtn) {
    exportBtn.addEventListener('click', async () => {
      const entries = await Storage.getAllEntries();
      const settings = Storage.getSettings();
      const payload = {
        exportedAt: new Date().toISOString(),
        settings,
        entries
      };

      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `budget-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  if (importInput) {
    importInput.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        const data = JSON.parse(text);

        if (!Array.isArray(data.entries)) throw new Error('Invalid backup file');

        const count = await Storage.importEntries(data.entries);
        if (data.settings) Storage.saveSettings(data.settings);

        alert(`✓ Imported ${count} entries successfully. Reloading...`);
        location.reload();
      } catch (err) {
        alert('❌ Import failed: ' + err.message);
      }
    });
  }
});