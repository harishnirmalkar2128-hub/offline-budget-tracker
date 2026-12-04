// IndexedDB-based storage with LocalStorage fallback
const DB_NAME = 'BudgetTrackerDB';
const DB_VERSION = 1;
const STORE = 'entries';

let _db = null;

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, { keyPath: 'id' });
        store.createIndex('date', 'date', { unique: false });
        store.createIndex('category', 'category', { unique: false });
      }
    };
    req.onsuccess = (e) => { _db = e.target.result; resolve(_db); };
    req.onerror = () => reject(req.error);
  });
}

const Storage = {
  async init() {
    if (!_db) await openDB();
  },

  async addEntry(entry) {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = _db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put(entry);
      tx.oncomplete = () => resolve(entry);
      tx.onerror = () => reject(tx.error);
    });
  },

  async deleteEntry(id) {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = _db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).delete(id);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  },

  async getAllEntries() {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = _db.transaction(STORE, 'readonly');
      const req = tx.objectStore(STORE).getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  },

  async getEntriesByMonth(monthStr) {
    const all = await this.getAllEntries();
    return all.filter(e => e.date.startsWith(monthStr));
  },

  // Settings (LocalStorage - simple key/value)
  getSettings() {
    try {
      return JSON.parse(localStorage.getItem('bt_settings')) || {
        currency: '₹',
        theme: 'light',
        monthlyBudget: 30000,
        categories: ['Food', 'Rent', 'Transport', 'Shopping', 'Bills', 'Health', 'Entertainment', 'Other']
      };
    } catch {
      return { currency: '₹', theme: 'light', monthlyBudget: 30000, categories: [] };
    }
  },

  saveSettings(settings) {
    localStorage.setItem('bt_settings', JSON.stringify(settings));
  },

  async clearAll() {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = _db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).clear();
      tx.oncomplete = () => { localStorage.removeItem('bt_settings'); resolve(true); };
      tx.onerror = () => reject(tx.error);
    });
  },

  async importEntries(entries) {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = _db.transaction(STORE, 'readwrite');
      const store = tx.objectStore(STORE);
      entries.forEach(e => store.put(e));
      tx.oncomplete = () => resolve(entries.length);
      tx.onerror = () => reject(tx.error);
    });
  }
};