const components = [
  { name: 'Rezystor', type: 'ELEMENT PASYWNY', glyph: '▧', text: 'Ogranicza przepływ prądu i dzieli napięcie. Dobierz jego wartość z prawa Ohma.' },
  { name: 'Dioda LED', type: 'PÓŁPRZEWODNIK', glyph: '▷', text: 'Świeci, gdy prąd płynie w kierunku przewodzenia. Potrzebuje rezystora ograniczającego prąd.' },
  { name: 'Kondensator', type: 'ELEMENT PASYWNY', glyph: '║', text: 'Gromadzi ładunek elektryczny. Wygładza zmiany napięcia i może opóźniać sygnał.' },
  { name: 'Dioda', type: 'PÓŁPRZEWODNIK', glyph: '▶|', text: 'Przewodzi prąd głównie w jednym kierunku. Zwróć uwagę na anodę i katodę.' },
  { name: 'Tranzystor NPN', type: 'PÓŁPRZEWODNIK', glyph: '↗', text: 'Działa jak elektroniczny przełącznik lub wzmacniacz. Ma bazę, kolektor i emiter.' },
  { name: 'Przycisk', type: 'ELEMENT WEJŚCIOWY', glyph: '○', text: 'Po naciśnięciu zwiera styki. Wejście cyfrowe Arduino wymaga stabilnego stanu logicznego.' }
];

const projects = [
  { name: 'LED z rezystorem', level: 'PODSTAWOWY · BEZ ARDUINO', glyph: '✳', description: 'Zbuduj pierwszy obwód, poznaj polaryzację LED i dobierz rezystor.', skills: 'LED · REZYSTOR · PRAWO OHMA' },
  { name: 'Przycisk i dioda', level: 'PODSTAWOWY · ARDUINO', glyph: '⌁', description: 'Odczytaj stan przycisku i steruj diodą z poziomu programu.', skills: 'WEJŚCIE CYFROWE · IF · PINY I/O' },
  { name: 'Sygnalizator świetlny', level: 'PODSTAWOWY · ARDUINO', glyph: '◉', description: 'Zaprogramuj sekwencję świateł i poznaj opóźnienia w programie.', skills: 'LED RGB · CZAS · SEKWENCJE' }
];

const componentGrid = document.querySelector('#component-grid');
const noResults = document.querySelector('#no-results');
const searchInput = document.querySelector('#component-search');

function renderComponents(query = '') {
  const normalized = query.trim().toLocaleLowerCase('pl');
  const matches = components.filter((item) => `${item.name} ${item.type} ${item.text}`.toLocaleLowerCase('pl').includes(normalized));
  componentGrid.innerHTML = matches.map((item) => `
    <article class="component-card">
      <div class="component-top"><span class="component-glyph" aria-hidden="true">${item.glyph}</span><span class="component-tag">${item.type}</span></div>
      <h3>${item.name}</h3>
      <p>${item.text}</p>
    </article>
  `).join('');
  noResults.hidden = matches.length > 0;
}

function renderProjects() {
  document.querySelector('#project-grid').innerHTML = projects.map((project) => `
    <article class="project-card">
      <div class="project-top"><span class="project-art" aria-hidden="true">${project.glyph}</span><span class="project-difficulty">${project.level}</span></div>
      <h3>${project.name}</h3>
      <p>${project.description}</p>
      <span class="project-skills">${project.skills}</span>
    </article>
  `).join('');
}

searchInput.addEventListener('input', (event) => renderComponents(event.target.value));
document.addEventListener('keydown', (event) => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});
renderComponents();
renderProjects();

const ohmMode = document.querySelector('#ohm-mode');
const ohmFirstLabel = document.querySelector('#ohm-first-label');
const ohmSecondLabel = document.querySelector('#ohm-second-label');
const ohmFormula = document.querySelector('#ohm-formula');
const ohmResult = document.querySelector('#ohm-result');
const ohmNote = document.querySelector('#ohm-note');

function updateOhm() {
  const mode = ohmMode.value;
  const first = Number(document.querySelector('#ohm-first').value);
  const second = Number(document.querySelector('#ohm-second').value);
  const labels = {
    voltage: ['Prąd (A)', 'Rezystancja (Ω)'],
    current: ['Napięcie (V)', 'Rezystancja (Ω)'],
    resistance: ['Napięcie (V)', 'Prąd (A)']
  };
  document.querySelector('#ohm-first-label-text').textContent = labels[mode][0];
  document.querySelector('#ohm-second-label-text').textContent = labels[mode][1];
  if (!Number.isFinite(first) || !Number.isFinite(second) || first <= 0 || second <= 0) {
    ohmFormula.textContent = 'Wartości muszą być większe od zera';
    ohmResult.textContent = '—';
    ohmNote.textContent = 'Wprowadź dodatnie wartości.';
    return;
  }
  const result = mode === 'voltage' ? first * second : mode === 'current' ? first / second : first / second;
  const units = { voltage: 'V', current: 'A', resistance: 'Ω' };
  ohmFormula.textContent = mode === 'voltage' ? 'V = I × R' : mode === 'current' ? 'I = V ÷ R' : 'R = V ÷ I';
  ohmResult.textContent = `${Number(result.toPrecision(5))} ${units[mode]}`;
  ohmNote.textContent = Number.isFinite(result) ? 'Wynik obliczenia z prawa Ohma.' : 'Sprawdź wprowadzone wartości.';
}

function updateLed() {
  const supply = Number(document.querySelector('#led-voltage').value);
  const forward = Number(document.querySelector('#led-forward').value);
  const milliamps = Number(document.querySelector('#led-current').value);
  const result = document.querySelector('#led-result');
  const note = document.querySelector('#led-note');
  if (![supply, forward, milliamps].every(Number.isFinite) || supply <= forward || forward < 0 || milliamps <= 0) {
    result.textContent = '—';
    note.textContent = 'Zasilanie musi być wyższe od napięcia LED, a prąd dodatni.';
    return;
  }
  const current = milliamps / 1000;
  const resistance = (supply - forward) / current;
  const power = (supply - forward) * current;
  const standard = [100, 120, 150, 180, 220, 270, 330, 390, 470, 560, 680, 820, 1000, 1200, 1500, 1800, 2200, 2700, 3300, 3900, 4700, 5600, 6800, 8200, 10000].find((value) => value >= resistance) ?? Math.ceil(resistance / 1000) * 1000;
  result.textContent = `${resistance.toFixed(0)} Ω`;
  note.textContent = `Najbliższy wyższy typowy: ${standard} Ω. Moc: ${power.toFixed(3)} W; wybierz rezystor z zapasem mocy.`;
}

function updateDivider() {
  const voltage = Number(document.querySelector('#divider-voltage').value);
  const r1 = Number(document.querySelector('#divider-r1').value);
  const r2 = Number(document.querySelector('#divider-r2').value);
  const result = document.querySelector('#divider-result');
  const note = document.querySelector('#divider-note');
  if (![voltage, r1, r2].every(Number.isFinite) || voltage < 0 || r1 <= 0 || r2 <= 0) {
    result.textContent = '—';
    note.textContent = 'Napięcie nie może być ujemne, a rezystory muszą być dodatnie.';
    return;
  }
  const output = voltage * r2 / (r1 + r2);
  result.textContent = `${output.toFixed(3)} V`;
  note.textContent = 'Wynik idealny, bez obciążenia na wyjściu.';
}

ohmMode.addEventListener('change', updateOhm);
document.querySelectorAll('#ohm-first, #ohm-second').forEach((input) => input.addEventListener('input', updateOhm));
document.querySelectorAll('#led-voltage, #led-forward, #led-current').forEach((input) => input.addEventListener('input', updateLed));
document.querySelectorAll('#divider-voltage, #divider-r1, #divider-r2').forEach((input) => input.addEventListener('input', updateDivider));
updateOhm();
updateLed();
updateDivider();

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menuToggle.setAttribute('aria-label', expanded ? 'Otwórz menu' : 'Zamknij menu');
  mainNav.classList.toggle('is-open', !expanded);
});
mainNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Otwórz menu');
    mainNav.classList.remove('is-open');
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mainNav.classList.contains('is-open')) {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Otwórz menu');
    mainNav.classList.remove('is-open');
    menuToggle.focus();
  }
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 650 && mainNav.classList.contains('is-open')) {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Otwórz menu');
    mainNav.classList.remove('is-open');
  }
});


// Lokalny postęp nauki — dane pozostają wyłącznie w przeglądarce użytkownika.
const learningSteps = ['basics', 'components', 'calculators'];
const learningStorageKey = 'elektronika-od-podstaw-progress-v1';

function readLearningProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(learningStorageKey) || '{}');
    return Object.fromEntries(learningSteps.map((step) => [step, saved[step] === true]));
  } catch {
    return Object.fromEntries(learningSteps.map((step) => [step, false]));
  }
}

function renderLearningProgress() {
  const progress = readLearningProgress();
  const completed = learningSteps.filter((step) => progress[step]).length;
  const percent = Math.round((completed / learningSteps.length) * 100);
  const label = document.querySelector('#learning-progress-label');
  const percentLabel = document.querySelector('#learning-progress-percent');
  const bar = document.querySelector('#learning-progress-bar');
  const fill = document.querySelector('#learning-progress-fill');
  const note = document.querySelector('#learning-progress-note');

  if (!label || !percentLabel || !bar || !fill || !note) return;
  label.textContent = `${completed} z ${learningSteps.length} etapów`;
  percentLabel.textContent = `${percent}%`;
  bar.setAttribute('aria-valuenow', String(percent));
  fill.style.width = `${percent}%`;
  note.textContent = completed === learningSteps.length
    ? 'Świetna robota! Ukończyłeś wszystkie etapy wprowadzające.'
    : 'Zacznij od dowolnego etapu. Możesz wracać i zmieniać status.';

  learningSteps.forEach((step) => {
    const done = progress[step];
    const card = document.querySelector(`[data-step-card="${step}"]`);
    const status = document.querySelector(`[data-step-status="${step}"]`);
    const button = document.querySelector(`[data-step-toggle="${step}"]`);
    if (!card || !status || !button) return;
    card.classList.toggle('is-complete', done);
    status.textContent = done ? 'UKOŃCZONO' : 'DO ZROBIENIA';
    button.textContent = done ? 'Cofnij ukończenie' : 'Oznacz jako ukończone';
    button.setAttribute('aria-pressed', String(done));
  });
}

document.querySelectorAll('[data-step-toggle]').forEach((button) => {
  button.addEventListener('click', () => {
    const step = button.dataset.stepToggle;
    if (!learningSteps.includes(step)) return;
    const progress = readLearningProgress();
    progress[step] = !progress[step];
    try {
      localStorage.setItem(learningStorageKey, JSON.stringify(progress));
      renderLearningProgress();
    } catch {
      const note = document.querySelector('#learning-progress-note');
      if (note) note.textContent = 'Przeglądarka zablokowała zapis. Postęp nie został zachowany po odświeżeniu.';
    }
  });
});

renderLearningProgress();
