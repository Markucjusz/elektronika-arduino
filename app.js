const components = [
  { name: 'Rezystor', type: 'ELEMENT PASYWNY', glyph: '▧', summary: 'Ogranicza prąd i może tworzyć dzielnik napięcia.', role: 'Kontroluje prąd w obwodzie. Wartość podaje się w omach (Ω), a moc znamionową w watach (W).', pins: 'Nie ma polaryzacji — można go włączyć w dowolnym kierunku.', tip: 'Paski lub nadruk określają rezystancję i tolerancję. Zawsze sprawdź także dopuszczalną moc.' },
  { name: 'Dioda LED', type: 'PÓŁPRZEWODNIK', glyph: '▷', summary: 'Zamienia energię elektryczną na światło.', role: 'Przewodzi prąd w kierunku przewodzenia i emituje światło. Wymaga ograniczenia prądu rezystorem.', pins: 'Anoda (+) jest zwykle dłuższą nóżką, katoda (−) krótszą. Płaska krawędź obudowy wskazuje katodę.', tip: 'Nie podłączaj LED bezpośrednio do źródła napięcia bez sprawdzenia prądu.' },
  { name: 'Kondensator', type: 'ELEMENT PASYWNY', glyph: '║', summary: 'Przechowuje ładunek i pomaga stabilizować napięcie.', role: 'Filtruje zakłócenia, wygładza zmiany napięcia i może magazynować energię.', pins: 'Ceramiczne zwykle nie mają polaryzacji. Elektrolityczne mają biegun dodatni i ujemny.', tip: 'Sprawdź maksymalne napięcie pracy. Odwrotne podłączenie kondensatora elektrolitycznego jest niebezpieczne.' },
  { name: 'Dioda', type: 'PÓŁPRZEWODNIK', glyph: '▶|', summary: 'Przewodzi prąd głównie w jednym kierunku.', role: 'Chroni układy przed odwrotną polaryzacją lub prostuje prąd przemienny — zależnie od typu.', pins: 'Pasek na obudowie najczęściej oznacza katodę.', tip: 'Sprawdź maksymalny prąd przewodzenia i napięcie wsteczne w dokumentacji.' },
  { name: 'Tranzystor NPN', type: 'PÓŁPRZEWODNIK', glyph: '↗', summary: 'Może działać jako przełącznik lub wzmacniacz.', role: 'Ma trzy wyprowadzenia: bazę, kolektor i emiter. Niewielki prąd bazy steruje większym prądem kolektora.', pins: 'Układ wyprowadzeń zależy od modelu i obudowy — sprawdź kartę katalogową.', tip: 'Do sterowania obciążeniem dobierz rezystor bazy i pamiętaj o limicie prądu.' },
  { name: 'Przycisk', type: 'ELEMENT WEJŚCIOWY', glyph: '○', summary: 'Pozwala użytkownikowi zmienić stan wejścia.', role: 'Po naciśnięciu zwiera styki. W Arduino może być odczytywany przez wejście cyfrowe.', pins: 'Typowy przycisk tact ma po dwa zwarte wewnętrznie wyprowadzenia po każdej stronie.', tip: 'Użyj INPUT_PULLUP lub zewnętrznego rezystora podciągającego, aby uniknąć pływającego wejścia.' }
];

const projects = [
  { name: 'LED z rezystorem', level: 'START · BEZ ARDUINO', glyph: '✳', description: 'Zbuduj pierwszy obwód i sprawdź, jak rezystor chroni diodę.', parts: 'Dioda LED, rezystor 330 Ω, płytka stykowa, przewody i źródło 5 V.', steps: ['Odłącz zasilanie i umieść LED na płytce stykowej.', 'Połącz anodę LED z rezystorem 330 Ω.', 'Połącz drugi koniec rezystora z dodatnim biegunem 5 V, a katodę z GND.', 'Sprawdź polaryzację i dopiero wtedy włącz zasilanie.'], learn: 'Polaryzacja, połączenie szeregowe i prawo Ohma.' },
  { name: 'Przycisk steruje LED', level: 'ARDUINO · WEJŚCIA I WYJŚCIA', glyph: '⌁', description: 'Odczytaj stan przycisku i steruj diodą z poziomu programu.', parts: 'Arduino UNO, przycisk, LED, rezystor 220–330 Ω i przewody.', steps: ['Podłącz przycisk między pin 2 i GND.', 'Podłącz LED z rezystorem do pinu 13 i GND (lub użyj wbudowanej LED).', 'W programie ustaw pin 2 jako INPUT_PULLUP, a pin LED jako OUTPUT.', 'Wgraj kod z lekcji i sprawdź reakcję na naciśnięcie.'], learn: 'Wejścia cyfrowe, INPUT_PULLUP i instrukcja warunkowa.' },
  { name: 'Czujnik temperatury', level: 'ARDUINO · ODCZYT DANYCH', glyph: '◉', description: 'Zamień sygnał czujnika na wartość, którą można odczytać w programie.', parts: 'Arduino UNO, czujnik temperatury zgodny z modułem, przewody i dokumentacja czujnika.', steps: ['Zidentyfikuj dokładny model czujnika i jego wyprowadzenia.', 'Sprawdź napięcie zasilania oraz sposób komunikacji.', 'Podłącz zasilanie, masę i sygnał zgodnie z dokumentacją.', 'Odczytaj dane i porównaj wynik z temperaturą otoczenia.'], learn: 'Pomiary, sygnały analogowe lub cyfrowe i dokumentacja.' }
];

const componentGrid = document.querySelector('#component-grid');
const noResults = document.querySelector('#no-results');
const searchInput = document.querySelector('#component-search');

function renderComponents(query) {
  const normalized = (query || '').trim().toLocaleLowerCase('pl');
  const matches = components.filter((item) => [item.name, item.type, item.summary, item.role].join(' ').toLocaleLowerCase('pl').includes(normalized));
  componentGrid.innerHTML = matches.map((item) => '<details class="component-card"><summary><span class="component-glyph" aria-hidden="true">' + item.glyph + '</span><span class="component-title"><span class="component-tag">' + item.type + '</span><strong>' + item.name + '</strong><small>' + item.summary + '</small></span><span class="expand-mark" aria-hidden="true">＋</span></summary><div class="component-detail"><p>' + item.role + '</p><p><strong>Wyprowadzenia:</strong> ' + item.pins + '</p><p><strong>Wskazówka:</strong> ' + item.tip + '</p></div></details>').join('');
  noResults.hidden = matches.length > 0;
}

function renderProjects() {
  document.querySelector('#project-grid').innerHTML = projects.map((project, index) => '<details class="project-card"><summary><div class="project-top"><span class="project-art">' + project.glyph + '</span><span class="project-difficulty">' + project.level + '</span></div><h3>' + project.name + '</h3><p>' + project.description + '</p><span class="project-open">Instrukcja projektu <b>＋</b></span></summary><div class="project-detail"><p><strong>Potrzebne części:</strong> ' + project.parts + '</p><h4>Kolejność pracy</h4><ol>' + project.steps.map((step) => '<li>' + step + '</li>').join('') + '</ol><p class="project-learning"><strong>Czego się nauczysz:</strong> ' + project.learn + '</p></div></details>').join('');
}

searchInput.addEventListener('input', (event) => renderComponents(event.target.value));
document.addEventListener('keydown', (event) => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});
renderComponents('');
renderProjects();

const ohmMode = document.querySelector('#ohm-mode');
const ohmFormula = document.querySelector('#ohm-formula');
const ohmResult = document.querySelector('#ohm-result');
const ohmNote = document.querySelector('#ohm-note');

function updateOhm() {
  const mode = ohmMode.value;
  const first = Number(document.querySelector('#ohm-first').value);
  const second = Number(document.querySelector('#ohm-second').value);
  const labels = { voltage: ['Prąd (A)', 'Rezystancja (Ω)'], current: ['Napięcie (V)', 'Rezystancja (Ω)'], resistance: ['Napięcie (V)', 'Prąd (A)'] };
  document.querySelector('#ohm-first-label-text').textContent = labels[mode][0];
  document.querySelector('#ohm-second-label-text').textContent = labels[mode][1];
  if (!Number.isFinite(first) || !Number.isFinite(second) || first <= 0 || second <= 0) {
    ohmFormula.textContent = 'Wprowadź wartości większe od zera';
    ohmResult.textContent = '—';
    ohmNote.textContent = 'Obie wartości muszą być dodatnie.';
    return;
  }
  const result = mode === 'voltage' ? first * second : first / second;
  const units = { voltage: 'V', current: 'A', resistance: 'Ω' };
  ohmFormula.textContent = mode === 'voltage' ? 'U = I × R' : mode === 'current' ? 'I = U ÷ R' : 'R = U ÷ I';
  ohmResult.textContent = Number(result.toPrecision(5)) + ' ' + units[mode];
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
  const standard = [100, 120, 150, 180, 220, 270, 330, 390, 470, 560, 680, 820, 1000, 1200, 1500, 1800, 2200, 2700, 3300, 3900, 4700, 5600, 6800, 8200, 10000].find((value) => value >= resistance) || Math.ceil(resistance / 1000) * 1000;
  result.textContent = Math.ceil(resistance) + ' Ω';
  note.textContent = 'Najbliższy wyższy typowy: ' + standard + ' Ω. Moc: ' + power.toFixed(3) + ' W; wybierz element z zapasem.';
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
  result.textContent = output.toFixed(3) + ' V';
  note.textContent = 'Wynik idealny, bez obciążenia na wyjściu.';
}

ohmMode.addEventListener('change', updateOhm);
document.querySelectorAll('#ohm-first, #ohm-second').forEach((input) => input.addEventListener('input', updateOhm));
document.querySelectorAll('#led-voltage, #led-forward, #led-current').forEach((input) => input.addEventListener('input', updateLed));
document.querySelectorAll('#divider-voltage, #divider-r1, #divider-r2').forEach((input) => input.addEventListener('input', updateDivider));
updateOhm();
updateLed();
updateDivider();

const learningSteps = ['basics', 'arduino', 'design'];
const learningStorageKey = 'elektronika-lab-progress-v2';

function readLearningProgress() {
  try {
    const current = localStorage.getItem(learningStorageKey);
    if (current) {
      const saved = JSON.parse(current);
      return Object.fromEntries(learningSteps.map((step) => [step, saved[step] === true]));
    }

    // Zachowaj postęp zapisany przez wcześniejszą wersję panelu.
    const previous = JSON.parse(localStorage.getItem('elektronika-od-podstaw-progress-v1') || '{}');
    const migrated = {
      basics: previous.basics === true,
      arduino: previous.arduino === true || previous.components === true,
      design: previous.design === true || previous.practice === true || previous.calculators === true
    };
    if (Object.values(migrated).some(Boolean)) {
      localStorage.setItem(learningStorageKey, JSON.stringify(migrated));
    }
    return migrated;
  } catch (error) {
    return Object.fromEntries(learningSteps.map((step) => [step, false]));
  }
}

function renderLearningProgress() {
  const progress = readLearningProgress();
  const completed = learningSteps.filter((step) => progress[step]).length;
  const percent = Math.round(completed / learningSteps.length * 100);
  const label = document.querySelector('#learning-progress-label');
  const percentLabel = document.querySelector('#learning-progress-percent');
  const bar = document.querySelector('#learning-progress-bar');
  const fill = document.querySelector('#learning-progress-fill');
  const note = document.querySelector('#learning-progress-note');
  label.textContent = completed + ' z ' + learningSteps.length + ' modułów';
  percentLabel.textContent = percent + '%';
  bar.setAttribute('aria-valuenow', String(percent));
  fill.style.width = percent + '%';
  note.textContent = completed === learningSteps.length ? 'Świetna robota — ukończyłeś wszystkie moduły startowe.' : 'Wybierz moduł, otwórz lekcję i oznacz ją jako ukończoną po przerobieniu materiału.';
  learningSteps.forEach((step) => {
    const done = progress[step];
    const card = document.querySelector('[data-step-card="' + step + '"]');
    const status = document.querySelector('[data-step-status="' + step + '"]');
    const button = document.querySelector('[data-step-toggle="' + step + '"]');
    if (!card || !status || !button) return;
    card.classList.toggle('is-complete', done);
    status.textContent = done ? 'UKOŃCZONO' : 'DO ROZPOCZĘCIA';
    button.textContent = done ? 'Cofnij ukończenie modułu' : 'Oznacz moduł jako ukończony';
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
    } catch (error) {
      document.querySelector('#learning-progress-note').textContent = 'Przeglądarka zablokowała zapis. Postęp nie zostanie zachowany po odświeżeniu.';
    }
  });
});
renderLearningProgress();


const curriculumData = [
  {id:'basics',title:'Elektronika od podstaw',desc:'Napięcie, prąd, opór, moc, obwody i pomiary.',lessons:[['Wielkości elektryczne','Poznaj V, A, Ω i W oraz zależności między nimi.'],['Prawo Ohma','Oblicz napięcie, prąd i rezystancję.'],['Obwody szeregowe i równoległe','Zrozum, jak zmieniają się prąd i napięcie.'],['Pierwszy obwód LED','Zbuduj LED z rezystorem i sprawdź polaryzację.']]},
  {id:'arduino',title:'Arduino i programowanie',desc:'Płytka, piny, Arduino IDE, wejścia, wyjścia i komunikacja.',lessons:[['Poznaj płytkę Arduino','Rozpoznaj zasilanie, piny cyfrowe i analogowe.'],['Pierwszy program','Poznaj setup(), loop() i sterowanie LED.'],['Wejścia i wyjścia','Odczytaj przycisk i użyj INPUT_PULLUP.'],['Czujniki i Serial Monitor','Odczytaj dane i interpretuj sygnały.']]},
  {id:'components',title:'Komponenty i czujniki',desc:'Elementy pasywne, półprzewodniki, czujniki i oznaczenia.',lessons:[['Rezystory i kondensatory','Poznaj wartości, tolerancję, moc i pojemność.'],['Diody i tranzystory','Rozpoznaj polaryzację i funkcje półprzewodników.'],['Czujniki','Porównaj czujniki temperatury, światła i odległości.'],['Oznaczenia elementów','Odczytaj paski rezystora i kody SMD.']]},
  {id:'design',title:'Projektowanie układów',desc:'Schematy, dobór elementów, prototypowanie i diagnostyka.',lessons:[['Czytanie schematów','Rozpoznaj symbole i połączenia.'],['Dobór komponentów','Uwzględnij parametry, tolerancje i zapas.'],['Prototypowanie','Zaplanuj montaż i testy na płytce stykowej.'],['Diagnostyka','Wykonuj pomiary i dokumentuj rozwiązania.']]}
];
const curriculumRoot = document.querySelector('#learning-curriculum');
if (curriculumRoot) {
  curriculumRoot.innerHTML = curriculumData.map((path, index) =>
    '<article class="curriculum-path" id="category-' + path.id + '">' +
      '<div class="curriculum-path-heading"><span class="curriculum-kicker">ŚCIEŻKA 0' + (index + 1) + '</span><h3>' + path.title + '</h3><p>' + path.desc + '</p></div>' +
      '<ol class="curriculum-lessons">' + path.lessons.map((lesson, i) =>
        '<li><a href="#lesson-' + path.id + '-' + i + '"><span>' + String(i + 1).padStart(2, '0') + '</span><strong>' + lesson[0] + '</strong><small>' + lesson[1] + '</small></a></li>'
      ).join('') + '</ol>' +
    '</article>'
  ).join('');
}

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
  if (window.innerWidth > 720 && mainNav.classList.contains('is-open')) {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Otwórz menu');
    mainNav.classList.remove('is-open');
  }
});
