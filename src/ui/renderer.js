class UIRenderer {
  constructor() {
    this.targetDisp = document.getElementById('disp-target');
    this.levelDisp = document.getElementById('disp-level');
    this.barDisp = document.getElementById('disp-bar');
    this.breakdownDisp = document.getElementById('disp-breakdown');
    this.indDisp = document.getElementById('disp-indicators');
    this.geoDisp = document.getElementById('disp-geo');
    this.hexDisp = document.getElementById('disp-hexdump');
    this.traceDisp = document.getElementById('disp-traceroute');
  }

  clearState() {
    this.targetDisp.innerText = 'TARGET_HERE';
    this.levelDisp.innerText = '---';
    this.levelDisp.className = '';
    this.barDisp.innerText = '[--------------------------------------------------] 0%';
    this.barDisp.className = 'ascii-bar';
    this.breakdownDisp.innerHTML = '';
    this.indDisp.innerHTML = '<div style="color: var(--term-dim);">[ AWAITING SCAN ]</div>';
    this.geoDisp.innerHTML = '<div style="color: var(--term-dim);">[ AWAITING SCAN ]</div>';
    this.hexDisp.innerHTML = '<div style="color: var(--term-dim);">[ AWAITING ROUTING HEADER ]</div>';
    this.traceDisp.innerHTML = '<div style="color: var(--term-dim);">[ AWAITING EXECUTION ]</div>';
  }

  async animateTraceroute(target) {
    this.traceDisp.innerHTML = '';
    const hops = Math.floor(Math.random() * 4) + 4;
    for(let i=1; i<=hops; i++) {
      const div = document.createElement('div');
      div.innerText = `HOP ${i.toString().padStart(2, '0')} | ${this.randomIP()} | ${i*12}ms`;
      div.style.color = 'var(--term-dim)';
      this.traceDisp.appendChild(div);
      this.traceDisp.scrollTop = this.traceDisp.scrollHeight;
      await new Promise(r => setTimeout(r, 200 + Math.random() * 300));
    }
    const final = document.createElement('div');
    final.innerText = `[TARGET REACHED] -> ${target}`;
    final.className = 'color-low';
    final.style.marginTop = '10px';
    this.traceDisp.appendChild(final);
  }

  generateHexDump(target) {
    let hex = '';
    for(let i=0; i<16; i++) {
      const offset = (i*16).toString(16).padStart(8, '0').toUpperCase();
      let bytes = '';
      let ascii = '';
      for(let j=0; j<16; j++) {
        const val = Math.floor(Math.random()*256);
        bytes += val.toString(16).padStart(2, '0') + ' ';
        ascii += (val > 31 && val < 127) ? String.fromCharCode(val) : '.';
      }
      hex += `${offset}  ${bytes} |${ascii}|\n`;
    }
    
    if (target.length > 5) {
        const tHex = Array.from(target.substring(0, 8)).map(c => c.charCodeAt(0).toString(16).padStart(2,'0')).join(' ');
        const tAscii = target.substring(0, 8);
        hex = hex.replace(/(.{10})(.{23})/, `$1 <span class="hex-highlight">${tHex}</span> `);
    }
    
    this.hexDisp.innerHTML = hex;
  }

  randomIP() {
    return `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`;
  }

  updateFinalScore(state) {
    this.targetDisp.innerText = state.target;
    
    let total = Math.min(100, Math.round(state.hScore + state.vScore + state.aScore));
    
    let lvl = 'CLEAN'; let cls = 'color-clean';
    if (total > 15) { lvl = 'LOW RISK'; cls = 'color-low'; }
    if (total > 35) { lvl = 'MODERATE'; cls = 'color-mod'; }
    if (total > 55) { lvl = 'HIGH RISK'; cls = 'color-high'; }
    if (total > 75) { lvl = 'CRITICAL'; cls = 'color-crit'; }

    this.levelDisp.innerText = lvl;
    this.levelDisp.className = cls;

    const barCount = Math.floor(total / 2);
    const hashes = '#'.repeat(barCount);
    const spaces = '-'.repeat(50 - barCount);
    this.barDisp.innerText = `[${hashes}${spaces}] ${total}%`;
    this.barDisp.className = `ascii-bar ${cls}`;

    this.breakdownDisp.innerHTML = `
      <div>HEURISTIC_SCORE: ${Math.round(state.hScore)}/40</div>
      <div>VIRUSTOTAL_SCORE: ${Math.round(state.vScore)}/40</div>
      <div>ABUSEIP_SCORE: ${Math.round(state.aScore)}/20</div>
    `;

    this.indDisp.innerHTML = state.indicators.map(i => {
      let icls = 'color-clean';
      if(i.l === 'crit') icls = 'color-crit';
      if(i.l === 'high') icls = 'color-high';
      if(i.l === 'mod') icls = 'color-mod';
      return `<div class="ind-var ${i.l} ${icls}">[${i.l.toUpperCase()}] ${i.m}</div>`;
    }).join('');

    if (state.geo) {
      this.geoDisp.innerHTML = `
        <div class="meta-row"><span class="meta-lbl">COUNTRY</span><span>${state.geo.country || 'NULL'}</span></div>
        <div class="meta-row"><span class="meta-lbl">CITY</span><span>${state.geo.city || 'NULL'}</span></div>
        <div class="meta-row"><span class="meta-lbl">ISP</span><span>${state.geo.isp || 'NULL'}</span></div>
        <div class="meta-row"><span class="meta-lbl">ASN</span><span>${state.geo.as || 'NULL'}</span></div>
        <div class="meta-row"><span class="meta-lbl">ANONYMIZER</span><span class="${state.geo.proxy || state.geo.hosting ? 'color-crit' : 'color-clean'}">${state.geo.proxy || state.geo.hosting ? 'TRUE' : 'FALSE'}</span></div>
      `;
    } else {
      this.geoDisp.innerHTML = `<div class="meta-row color-crit">NO_GEO_DATA_AVAILABLE</div>`;
    }
  }
}

window.DOMRenderer = new UIRenderer();
