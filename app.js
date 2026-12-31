const components = [
  { name: 'Rezystor', type: 'ELEMENT PASYWNY', glyph: '▧', text: 'Ogranicza przepływ prądu i dzieli napięcie. Dobierz jego wartość z prawa Ohma.' },
  { name: 'Dioda LED', type: 'PÓŁPRZEWODNIK', glyph: '▷', text: 'Świeci, gdy prąd płynie w kierunku przewodzenia. Potrzebuje rezystora ograniczającego prąd.' },
  { name: 'Kondensator', type: 'ELEMENT PASYWNY', glyph: '║', text: 'Gromadzi ładunek elektryczny. Wygładza zmiany napięcia i może opóźniać sygnał.' },
  { name: 'Dioda', type: 'PÓŁPRZEWODNIK', glyph: '▶|', text: 'Przewodzi prąd głównie w jednym kierunku. Zwróć uwagę na anodę i katodę.' },
  { name: 'Tranzystor NPN', type: 'PÓŁPRZEWODNIK', glyph: '↗', text: 'Działa jak elektroniczny przełącznik lub wzmacniacz. Ma bazę, kolektor i emiter.' },
  { name: 'Przycisk', type: 'ELEMENT WEJŚCIOWY', glyph: '○', text: 'Po naciśnięciu zwiera styki. Wejście cyfrowe Arduino wymaga stabilnego stanu logicznego.' }
];

const projects = [
  {
    name: 'LED z rezystorem',
    level: 'PODSTAWOWY · BEZ ARDUINO',
    glyph: '✳',
    description: 'Zbuduj pierwszy obwód, poznaj polaryzację LED i dobierz rezystor.',
    skills: 'LED · REZYSTOR · PRAWO OHMA',
    parts: ['1 × LED', '1 × rezystor 220–330 Ω', 'Zasilacz 5 V', 'Płytka stykowa i przewody'],
    steps: ['Oblicz rezystor dla napięcia zasilania i typu LED.', 'Podłącz dłuższą nóżkę LED (anodę) przez rezystor do plusa.', 'Podłącz krótszą nóżkę LED (katodę) do minusa.', 'Połącz zasilanie dopiero po sprawdzeniu polaryzacji.']
  },
  {
    name: 'Przycisk i dioda',
    level: 'PODSTAWOWY · ARDUINO',
    glyph: '⌁',
    description: 'Odczytaj stan przycisku i steruj diodą z poziomu programu.',
    skills: 'WEJŚCIE CYFROWE · IF · PINY I/O',
    parts: ['Płytka Arduino', '1 × przycisk', '1 × LED i rezystor 220 Ω', 'Płytka stykowa i przewody'],
    steps: ['Podłącz przycisk do pinu 2 i masy z włączonym trybem INPUT_PULLUP.', 'Podłącz LED przez rezystor do pinu 13 i masę.', 'Wgraj szkic, naciskaj przycisk i obserwuj stan diody.', 'Nie dotykaj obwodu podczas podłączania zasilania.'],
    code: `const int buttonPin = 2;
const int ledPin = 13;

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(ledPin, OUTPUT);
}

void loop() {
  bool pressed = digitalRead(buttonPin) == LOW;
  digitalWrite(ledPin, pressed ? HIGH : LOW);
}`
  },
  {
    name: 'Sygnalizator świetlny',
    level: 'PODSTAWOWY · ARDUINO',
    glyph: '◉',
    description: 'Zaprogramuj sekwencję świateł i poznaj opóźnienia w programie.',
    skills: 'LED RGB · CZAS · SEKWENCJE',
    parts: ['Płytka Arduino', '3 × LED', '3 × rezystor 220 Ω', 'Płytka stykowa i przewody'],
    steps: ['Podłącz czerwony LED do pinu 8, żółty do 9 i zielony do 10.', 'Każdą katodę LED podłącz przez wspólną masę.', 'Wgraj sekwencję i sprawdź czas działania każdej diody.', 'Dostosuj opóźnienia do własnego projektu.'],
    code: `const int red = 8;
const int yellow = 9;
const int green = 10;

void setup() {
  pinMode(red, OUTPUT);
  pinMode(yellow, OUTPUT);
  pinMode(green, OUTPUT);
}

void loop() {
  digitalWrite(red, HIGH); delay(1000); digitalWrite(red, LOW);
  digitalWrite(yellow, HIGH); delay(500); digitalWrite(yellow, LOW);
  digitalWrite(green, HIGH); delay(1000); digitalWrite(green, LOW);
}`
  }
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
      <button class="project-open" type="button" data-project="${projects.indexOf(project)}">Zobacz instrukcję <span aria-hidden="true">↗</span></button>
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
  const result = ElectronikaCalculators.ohm(mode, first, second);
  if (result === null) {
    ohmFormula.textContent = 'Wartości muszą być większe od zera';
    ohmResult.textContent = '—';
    ohmNote.textContent = 'Wprowadź dodatnie wartości.';
    return;
  }
  const units = { voltage: 'V', current: 'A', resistance: 'Ω' };
  ohmFormula.textContent = mode === 'voltage' ? 'V = I × R' : mode === 'current' ? 'I = V ÷ R' : 'R = V ÷ I';
  ohmResult.textContent = `${Number(result.toPrecision(5))} ${units[mode]}`;
  ohmNote.textContent = Number.isFinite(result) ? 'Wynik obliczenia z prawa Ohma.' : 'Sprawdź wprowadzone wartości.';
}

function updateLed() {
  const supply = Number(document.querySelector('#led-voltage').value);
  const forward = Number(document.querySelector('#led-forward').value);
  const milliamps = Number(document.querySelector('#led-current').value);
  const series = Number(document.querySelector('#led-series').value);
  const result = document.querySelector('#led-result');
  const note = document.querySelector('#led-note');
  const calculated = ElectronikaCalculators.led(supply, forward, milliamps, series);
  if (!calculated) {
    result.textContent = '—';
    note.textContent = 'Zasilanie musi być wyższe od napięcia LED, a prąd dodatni.';
    return;
  }
  result.textContent = `${calculated.resistance.toFixed(0)} Ω`;
  note.textContent = `Najbliższy wyższy typowy E${series}: ${calculated.standard} Ω. Moc: ${calculated.power.toFixed(3)} W; wybierz rezystor z zapasem mocy.`;
}

function updateDivider() {
  const voltage = Number(document.querySelector('#divider-voltage').value);
  const r1 = Number(document.querySelector('#divider-r1').value);
  const r2 = Number(document.querySelector('#divider-r2').value);
  const result = document.querySelector('#divider-result');
  const note = document.querySelector('#divider-note');
  const output = ElectronikaCalculators.divider(voltage, r1, r2);
  if (output === null) {
    result.textContent = '—';
    note.textContent = 'Napięcie nie może być ujemne, a rezystory muszą być dodatnie.';
    return;
  }
  result.textContent = `${output.toFixed(3)} V`;
  note.textContent = 'Wynik idealny, bez obciążenia na wyjściu.';
}

ohmMode.addEventListener('change', updateOhm);
document.querySelectorAll('#ohm-first, #ohm-second').forEach((input) => input.addEventListener('input', updateOhm));
document.querySelectorAll('#led-voltage, #led-forward, #led-current').forEach((input) => input.addEventListener('input', updateLed));
document.querySelector('#led-series').addEventListener('change', updateLed);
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

const projectDialog = document.querySelector('#project-dialog');
const projectDialogClose = document.querySelector('#project-dialog-close');

document.querySelector('#project-grid').addEventListener('click', (event) => {
  const button = event.target.closest('[data-project]');
  if (!button) return;
  const project = projects[Number(button.dataset.project)];
  document.querySelector('#project-dialog-level').textContent = project.level;
  document.querySelector('#project-dialog-title').textContent = project.name;
  document.querySelector('#project-dialog-description').textContent = project.description;
  document.querySelector('#project-dialog-parts').innerHTML = project.parts.map((part) => `<li>${part}</li>`).join('');
  document.querySelector('#project-dialog-steps').innerHTML = project.steps.map((step) => `<li>${step}</li>`).join('');
  const code = document.querySelector('#project-dialog-code');
  code.hidden = !project.code;
  code.querySelector('code').textContent = project.code || '';
  projectDialog.showModal();
});

projectDialogClose.addEventListener('click', () => projectDialog.close());
projectDialog.addEventListener('click', (event) => {
  if (event.target === projectDialog) projectDialog.close();
});
