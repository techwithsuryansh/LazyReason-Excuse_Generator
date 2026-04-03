const History = (() => {
  const STORAGE_KEY = 'excuse_history';
  const MAX_ITEMS = 10;

  function load() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function save(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  function add(excuse, scenarioLabel) {
    const items = load();
    items.unshift({
      excuse,
      scenarioLabel,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    save(items.slice(0, MAX_ITEMS));
  }

  function clear() {
    localStorage.removeItem(STORAGE_KEY);
  }

  function render() {
    const items = load();
    const list = document.getElementById('historyList');
    const header = document.getElementById('historyHeader');

    list.innerHTML = '';

    if (items.length === 0) {
      header.style.display = 'none';
      return;
    }

    header.style.display = 'flex';

    items.forEach(item => {
      const li = document.createElement('li');
      li.className = 'history-item';
      li.innerHTML = `
        <span class="history-excuse">${item.excuse}</span>
        <div class="history-meta">
          <span>${item.scenarioLabel}</span>
          <span>${item.timestamp}</span>
        </div>
      `;
      list.appendChild(li);
    });
  }

  return { add, clear, render, load };
})();