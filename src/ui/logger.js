class Logger {
  constructor(elementId) {
    this.container = document.getElementById(elementId);
  }

  log(msg, type = 'info') {
    const div = document.createElement('div');
    div.className = `log-line ${type === 'err' ? 'log-err' : type === 'warn' ? 'log-warn' : ''}`;
    
    const now = new Date();
    const time = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}`;
    
    div.innerText = `[${time}] ${msg}`;
    this.container.appendChild(div);
    this.container.scrollTop = this.container.scrollHeight;
  }

  clear() {
    this.container.innerHTML = '';
  }
}

window.SystemLogger = new Logger('sys-logs');
