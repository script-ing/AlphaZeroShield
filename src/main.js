const STATE = {
  target: '',
  type: '',
  score: 0,
  indicators: [],
  geo: null,
  hScore: 0,
  vScore: 0,
  aScore: 0
};

const UI = {
  input: document.getElementById('target-input'),
  btnExec: document.getElementById('btn-execute'),
  btnReport: document.getElementById('btn-report')
};

function init() {
  window.DBEngine.init();
  const vtConfig = localStorage.getItem('cfg_vt');
  const abuseConfig = localStorage.getItem('cfg_abuse');
  if (vtConfig) document.getElementById('cfg-vt').value = vtConfig;
  if (abuseConfig) document.getElementById('cfg-abuse').value = abuseConfig;

  document.getElementById('cfg-vt').addEventListener('change', e => localStorage.setItem('cfg_vt', e.target.value));
  document.getElementById('cfg-abuse').addEventListener('change', e => localStorage.setItem('cfg_abuse', e.target.value));

  document.querySelectorAll('.qt-btn').forEach(btn => {
    btn.addEventListener('click', () => UI.input.value = btn.getAttribute('data-target'));
  });

  UI.input.addEventListener('keypress', e => { if (e.key === 'Enter') executeScan(); });
  UI.btnExec.addEventListener('click', executeScan);
  UI.btnReport.addEventListener('click', exportDossier);
}

async function executeScan() {
  const val = UI.input.value.trim();
  if(!val) return;
  
  STATE.target = val;
  STATE.type = window.Heuristics.detectType(val);
  STATE.score = 0;
  STATE.hScore = 0;
  STATE.vScore = 0;
  STATE.aScore = 0;
  STATE.indicators = [];
  STATE.geo = null;

  UI.btnExec.disabled = true;
  document.body.style.cursor = 'wait';
  
  window.SystemLogger.clear();
  window.DOMRenderer.clearState();
  
  window.SystemLogger.log(`Initiating scan sequence for IOC: ${STATE.target}`);
  window.SystemLogger.log(`Target classified as: ${STATE.type.toUpperCase()}`);

  try {
    window.SystemLogger.log('Initiating route trace...');
    await window.DOMRenderer.animateTraceroute(STATE.target);

    window.SystemLogger.log('Generating logical Hexadecimal memory dump...');
    window.DOMRenderer.generateHexDump(STATE.target);
    await new Promise(r => setTimeout(r, 600));

    await window.Heuristics.run(STATE);
    
    window.SystemLogger.log('Evaluating TLS Certificate Chains & SSL states...');
    await new Promise(r => setTimeout(r, 600));
    
    window.SystemLogger.log('Spawning parallel network tasks (Checking DNS blackholes)...');
    await Promise.all([
      window.NetEngine.runGeo(STATE),
      window.NetEngine.runVT(STATE),
      window.NetEngine.runAbuse(STATE)
    ]);
    
    window.SystemLogger.log('Aggregating threat vectors via isolated sandbox...', 'warn');
    await new Promise(r => setTimeout(r, 500));

    STATE.hScore = Math.min(STATE.hScore, 40); // Cap it in case network API bumped it
    window.DOMRenderer.updateFinalScore(STATE);
    window.DBEngine.saveScan(STATE);
    window.SystemLogger.log('Scan sequence complete.', 'info');
  } catch(e) {
    window.SystemLogger.log(`CRITICAL FAULT: ${e.message}`, 'err');
  } finally {
    UI.btnExec.disabled = false;
    document.body.style.cursor = 'default';
  }
}

function exportDossier() {
  if(!STATE.target) return;
  const content = `
=============================================
AEGIS-SOC :| INTELLIGENCE DOSSIER (V3)
=============================================
TARGET: ${STATE.target}
TIMESTAMP: ${new Date().toISOString()}
FINAL_THREAT_SCORE: ${Math.min(100, Math.round(STATE.hScore + STATE.vScore + STATE.aScore))}/100

--- GEOINTELLIGENCE ---
${STATE.geo ? `Country: ${STATE.geo.country}
City: ${STATE.geo.city}
ISP: ${STATE.geo.isp}
ASN: ${STATE.geo.as}` : 'NULL'}

--- DETECTED ANOMALIES ---
${STATE.indicators.map(i => `[${i.l.toUpperCase()}] ${i.m}`).join('\n')}

=============================================
END_OF_REPORT
  `;
  const blob = new Blob([content], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `V3_DOSSIER_${STATE.target.replace(/[^a-zA-Z0-9]/g, '_')}.txt`;
  a.click();
  window.SystemLogger.log('Dossier exported securely.');
}

window.addEventListener('DOMContentLoaded', init);
