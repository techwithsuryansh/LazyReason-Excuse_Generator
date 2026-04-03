document.addEventListener('DOMContentLoaded', () => {
  let selectedScenario = null;

  const genBtn = document.getElementById('genBtn');
  const resultCard = document.getElementById('resultCard');
  const resultText = document.getElementById('resultText');
  const scenarioTag = document.getElementById('scenarioTag');
  const copyBtn = document.getElementById('copyBtn');
  const clearBtn = document.getElementById('clearBtn');

  // Render scenario buttons
  const grid = document.getElementById('scenarioGrid');
  SCENARIOS.forEach(scenario => {
    const btn = document.createElement('button');
    btn.className = 'scenario-btn';
    btn.textContent = scenario.label;
    btn.addEventListener('click', () => selectScenario(scenario, btn));
    grid.appendChild(btn);
  });

  function selectScenario(scenario, btn) {
    selectedScenario = scenario;
    document.querySelectorAll('.scenario-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    genBtn.disabled = false;
  }

  async function generate() {
    if (!selectedScenario) return;

    genBtn.disabled = true;
    genBtn.querySelector('.btn-text').textContent = 'Thinking...';

    resultCard.classList.add('visible');
    resultText.textContent = 'cooking up something good...';
    resultText.classList.add('loading');
    scenarioTag.textContent = '';

    try {
      const excuse = await generateExcuse(selectedScenario.prompt);
      resultText.classList.remove('loading');
      resultText.textContent = excuse;
      scenarioTag.textContent = `re: ${selectedScenario.label.toLowerCase()}`;
      copyBtn.textContent = '[ copy ]';
      copyBtn.classList.remove('copied');

      History.add(excuse, selectedScenario.label);
      History.render();
    } catch (err) {
      resultText.classList.remove('loading');
      resultText.textContent = 'The API ghosted us. Try again in a moment.';
    }

    genBtn.disabled = false;
    genBtn.querySelector('.btn-text').textContent = 'Generate Excuse';
  }

  genBtn.addEventListener('click', generate);

  copyBtn.addEventListener('click', async () => {
    const text = resultText.textContent;
    if (!text || resultText.classList.contains('loading')) return;
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = '[ copied! ]';
      copyBtn.classList.add('copied');
      setTimeout(() => {
        copyBtn.textContent = '[ copy ]';
        copyBtn.classList.remove('copied');
      }, 2000);
    } catch {}
  });

  clearBtn.addEventListener('click', () => {
    History.clear();
    History.render();
  });

  // Init history
  History.render();
});