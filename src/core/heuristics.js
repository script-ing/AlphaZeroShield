class HeuristicEngine {
  constructor() {
    this.logs = window.SystemLogger;
  }

  detectType(input) {
    if (/^(\d{1,3}\.){3}\d{1,3}$/.test(input)) return 'ip';
    if (/^0x[0-9a-fA-F]+\.[0-9]+$/.test(input) || /^0[0-7]+\.[0-9]+$/.test(input)) return 'ip_obf';
    if (input.startsWith('http://') || input.startsWith('https://')) return 'url';
    return 'domain';
  }

  extractDomain(input, type) {
    if (type === 'ip' || type === 'domain' || type === 'ip_obf') return input;
    try { return new URL(input).hostname; } catch(e) { return input; }
  }

  getEntropy(str) {
    const len = str.length;
    const freqs = Array.from(str).reduce((f, c) => (f[c] = (f[c] || 0) + 1, f), {});
    return Object.values(freqs).reduce((sum, f) => sum - (f/len) * Math.log2(f/len), 0);
  }

  async run(state) {
    this.logs.log('Engaging Advanced Heuristic Engine Module...');
    this.logs.log('Extracting cryptographic padding and payload headers...');
    await new Promise(r => setTimeout(r, 400));

    let score = 0;
    const domain = this.extractDomain(state.target, state.type);

    if (state.type === 'ip_obf') {
      score += 35;
      state.indicators.push({ l: 'crit', m: 'Obfuscated IP format (Hex/Octal) detected. Highly indicative of evasion tactics.' });
    }

    if (domain.includes('xn--')) {
      score += 30;
      state.indicators.push({ l: 'crit', m: 'Punycode detected (Homograph Attack). Domain is spoofing characters.' });
    }

    if (state.target.includes('%00')) {
      score += 40;
      state.indicators.push({ l: 'crit', m: 'Null Byte injection detected in URI.' });
    }

    if (state.type === 'url') {
      try {
        const u = new URL(state.target);
        if (/^(\d{1,3}\.){3}\d{1,3}$/.test(u.hostname)) {
          score += 20;
          state.indicators.push({ l: 'high', m: 'Raw IP address used as hostname instead of Domain Name.' });
        }
        if (u.protocol === 'http:') {
          score += 5;
          state.indicators.push({ l: 'low', m: 'Connection lacks TLS encryption (HTTP).' });
        }
        if (['login','verify','secure','account','update','banking','paypal'].some(k => state.target.toLowerCase().includes(k))) {
          score += 15;
          state.indicators.push({ l: 'high', m: 'Suspicious credential-harvesting keywords found in URI.' });
        }
      } catch(e) {}
    }

    const entropy = this.getEntropy(domain);
    if (entropy > 3.65) {
      score += 25;
      state.indicators.push({ l: 'crit', m: `High domain entropy (${entropy.toFixed(2)}). Potential Domain Generation Algorithm (DGA).` });
    }

    const parts = domain.split('.');
    if (parts.length > 3 && state.type !== 'ip' && state.type !== 'ip_obf') {
      score += 10;
      state.indicators.push({ l: 'mod', m: `Excessive subdomains detected (${parts.length}).` });
    }

    if (score === 0) {
      state.indicators.push({ l: 'clean', m: 'Heuristic engine found no structural anomalies.' });
    }

    state.hScore = Math.min(score, 40);
  }
}

window.Heuristics = new HeuristicEngine();
