class DatabaseEngine {
  constructor() {
    this.dbName = 'AegisSOC_DB';
    this.storeName = 'ThreatHistory';
    this.db = null;
  }

  init() {
    const request = indexedDB.open(this.dbName, 1);
    
    request.onerror = (e) => {
      console.error('IndexedDB error:', e.target.errorCode);
      document.getElementById('disp-history').innerHTML = '<div class="color-crit">[ DATABASE_FAULT ]</div>';
    };

    request.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(this.storeName)) {
        db.createObjectStore(this.storeName, { keyPath: 'id', autoIncrement: true });
      }
    };

    request.onsuccess = (e) => {
      this.db = e.target.result;
      this.renderHistory();
    };
  }

  saveScan(state) {
    if (!this.db) return;
    const data = {
      target: state.target,
      score: state.score,
      level: document.getElementById('disp-level').innerText,
      timestamp: new Date().toISOString()
    };

    const tx = this.db.transaction([this.storeName], 'readwrite');
    const store = tx.objectStore(this.storeName);
    store.add(data);
    
    tx.oncomplete = () => this.renderHistory();
  }

  renderHistory() {
    if (!this.db) return;
    const tx = this.db.transaction([this.storeName], 'readonly');
    const store = tx.objectStore(this.storeName);
    const req = store.getAll();

    req.onsuccess = () => {
      const records = req.result.reverse().slice(0, 5); // Show last 5
      const disp = document.getElementById('disp-history');
      if (records.length === 0) {
        disp.innerHTML = '<div style="color: var(--term-dim);">[ DB_EMPTY ]</div>';
        return;
      }

      disp.innerHTML = `
        <table style="width: 100%; text-align: left; border-collapse: collapse;">
          <tr style="border-bottom: 1px dashed var(--term-dim); color: var(--term-dim);">
            <th style="padding: 4px;">TIMESTAMP</th>
            <th style="padding: 4px;">TARGET</th>
            <th style="padding: 4px;">SCORE</th>
            <th style="padding: 4px;">CLASSIFICATION</th>
          </tr>
          ${records.map(r => `
            <tr style="border-bottom: 1px dashed #333;">
              <td style="padding: 4px;">${new Date(r.timestamp).toLocaleTimeString()}</td>
              <td style="padding: 4px;">${r.target}</td>
              <td style="padding: 4px;">${r.score}/100</td>
              <td style="padding: 4px;" class="${r.level==='CRITICAL' ? 'color-crit' : 'color-clean'}">${r.level}</td>
            </tr>
          `).join('')}
        </table>
      `;
    };
  }
}

window.DBEngine = new DatabaseEngine();
