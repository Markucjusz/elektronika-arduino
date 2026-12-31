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

components.push(
  {name:'Potencjometr',type:'Element regulacyjny',glyph:'◉',summary:'Reguluje napięcie na wyjściu suwaka.',role:'Działa jako regulowany dzielnik napięcia.',pins:'Dwa końce ścieżki oporowej i suwak.',tip:'Suwak można podłączyć do wejścia analogowego.'},
  {name:'Fotorezystor LDR',type:'Czujnik',glyph:'☼',summary:'Zmienia rezystancję zależnie od światła.',role:'Zwykle rezystancja maleje wraz ze wzrostem oświetlenia.',pins:'Nie ma polaryzacji; wymaga dzielnika napięcia.',tip:'Odczytuj napięcie z punktu środkowego dzielnika.'},
  {name:'Termistor NTC',type:'Czujnik',glyph:'℃',summary:'Zmniejsza rezystancję przy wzroście temperatury.',role:'Umożliwia pomiar temperatury w dzielniku napięcia.',pins:'Zwykle nie ma polaryzacji.',tip:'Do przeliczenia temperatury potrzebujesz parametrów modelu.'},
  {name:'LM35',type:'Czujnik temperatury',glyph:'T',summary:'Analogowy czujnik temperatury.',role:'Generuje napięcie proporcjonalne do temperatury.',pins:'Zasilanie, masa i wyjście.',tip:'Sprawdź pinout konkretnej obudowy.'},
  {name:'DHT11',type:'Czujnik',glyph:'H',summary:'Mierzy temperaturę i wilgotność.',role:'Przekazuje dane cyfrowe.',pins:'VCC, DATA, GND.',tip:'Odczytuj dane z odpowiednią biblioteką i częstotliwością.'},
  {name:'HC-SR04',type:'Czujnik odległości',glyph:'◎',summary:'Mierzy odległość ultradźwiękami.',role:'Mierzy czas powrotu impulsu echa.',pins:'VCC, TRIG, ECHO, GND.',tip:'Sprawdź poziom logiczny ECHO przy płytkach 3,3 V.'},
  {name:'Serwo SG90',type:'Napęd',glyph:'↻',summary:'Ustawia wał w zadanym położeniu.',role:'Sterowane sygnałem impulsowym.',pins:'Zasilanie, masa i sygnał.',tip:'Przy większym obciążeniu użyj osobnego zasilania.'},
  {name:'Silnik DC',type:'Napęd',glyph:'⚙',summary:'Zamienia energię elektryczną na ruch.',role:'Wymaga tranzystora lub mostka H.',pins:'Dwa zaciski zasilania.',tip:'Nigdy nie zasilaj silnika bezpośrednio z pinu Arduino.'},
  {name:'LCD 1602',type:'Wyświetlacz',glyph:'▤',summary:'Pokazuje tekst w dwóch wierszach.',role:'Może pracować równolegle lub przez I²C.',pins:'Zależnie od wersji: VCC, GND, SDA, SCL.',tip:'Sprawdź adres I²C i napięcie modułu.'},
  {name:'74HC595',type:'Układ logiczny',glyph:'▥',summary:'Rozszerza liczbę wyjść cyfrowych.',role:'Przesuwa dane szeregowo i zatrzaskuje je na wyjściach.',pins:'VCC, GND, DATA, CLOCK, LATCH.',tip:'Dodaj kondensator odsprzęgający.'},
  {name:'Moduł przekaźnika',type:'Sterowanie',glyph:'R',summary:'Przełącza obwód za pomocą styku.',role:'Oddziela obwód sterujący od przełączanego.',pins:'VCC, GND, IN oraz COM/NO/NC.',tip:'Pracuj na niskich napięciach i sprawdź parametry styków.'},
  {name:'Płytka stykowa',type:'Prototypowanie',glyph:'▦',summary:'Buduj obwody bez lutowania.',role:'Wewnętrzne listwy łączą określone grupy otworów.',pins:'Szyny zasilania i grupy połączeń.',tip:'Sprawdź przerwy w szynach zasilania.'},
  {name:'Arduino UNO R3',type:'Mikrokontroler',glyph:'⌘',summary:'Popularna płytka do nauki elektroniki.',role:'Odczytuje wejścia, wykonuje program i steruje wyjściami.',pins:'Piny cyfrowe, analogowe, zasilanie i GND.',tip:'Przestrzegaj limitów prądowych pinów.'},
  {name:'ESP32',type:'Mikrokontroler',glyph:'⌁',summary:'Mikrokontroler z Wi-Fi i Bluetooth.',role:'Obsługuje wiele interfejsów i komunikację bezprzewodową.',pins:'Pinout zależy od konkretnej płytki.',tip:'GPIO zwykle pracują z logiką 3,3 V.'}
);


components.push(
 {name:'Potencjometr',type:'ELEMENT REGULACYJNY',glyph:'◉',summary:'Reguluje napięcie na wyjściu suwaka.',role:'Działa jako regulowany dzielnik napięcia.',pins:'Dwa końce ścieżki oporowej i suwak.',tip:'Suwak można podłączyć do wejścia analogowego.'},
 {name:'Fotorezystor LDR',type:'CZUJNIK',glyph:'☼',summary:'Zmienia rezystancję zależnie od światła.',role:'Zwykle rezystancja maleje wraz ze wzrostem oświetlenia.',pins:'Nie ma polaryzacji; wymaga dzielnika napięcia.',tip:'Odczytuj napięcie z punktu środkowego dzielnika.'},
 {name:'Termistor NTC',type:'CZUJNIK',glyph:'℃',summary:'Zmniejsza rezystancję przy wzroście temperatury.',role:'Umożliwia pomiar temperatury w dzielniku napięcia.',pins:'Zwykle nie ma polaryzacji.',tip:'Do przeliczenia temperatury potrzebujesz parametrów modelu.'},
 {name:'LM35',type:'CZUJNIK TEMPERATURY',glyph:'T',summary:'Analogowy czujnik temperatury.',role:'Generuje napięcie proporcjonalne do temperatury.',pins:'Zasilanie, masa i wyjście.',tip:'Sprawdź pinout konkretnej obudowy.'},
 {name:'DHT11',type:'CZUJNIK',glyph:'H',summary:'Mierzy temperaturę i wilgotność.',role:'Przekazuje dane cyfrowe.',pins:'VCC, DATA, GND.',tip:'Odczytuj dane z odpowiednią biblioteką i częstotliwością.'},
 {name:'HC-SR04',type:'CZUJNIK ODLEGŁOŚCI',glyph:'◎',summary:'Mierzy odległość ultradźwiękami.',role:'Mierzy czas powrotu impulsu echa.',pins:'VCC, TRIG, ECHO, GND.',tip:'Sprawdź poziom logiczny ECHO przy płytkach 3,3 V.'},
 {name:'Serwo SG90',type:'NAPĘD',glyph:'↻',summary:'Ustawia wał w zadanym położeniu.',role:'Sterowane sygnałem impulsowym.',pins:'Zasilanie, masa i sygnał.',tip:'Przy większym obciążeniu użyj osobnego zasilania.'},
 {name:'Silnik DC',type:'NAPĘD',glyph:'⚙',summary:'Zamienia energię elektryczną na ruch.',role:'Wymaga tranzystora lub mostka H.',pins:'Dwa zaciski zasilania.',tip:'Nigdy nie zasilaj silnika bezpośrednio z pinu Arduino.'},
 {name:'LCD 1602',type:'WYŚWIETLACZ',glyph:'▤',summary:'Pokazuje tekst w dwóch wierszach.',role:'Może pracować równolegle lub przez I²C.',pins:'Zależnie od wersji: VCC, GND, SDA, SCL.',tip:'Sprawdź adres I²C i napięcie modułu.'},
 {name:'74HC595',type:'UKŁAD LOGICZNY',glyph:'▥',summary:'Rozszerza liczbę wyjść cyfrowych.',role:'Przesuwa dane szeregowo i zatrzaskuje je na wyjściach.',pins:'VCC, GND, DATA, CLOCK, LATCH.',tip:'Dodaj kondensator odsprzęgający.'},
 {name:'Moduł przekaźnika',type:'STEROWANIE',glyph:'R',summary:'Przełącza obwód za pomocą styku.',role:'Oddziela obwód sterujący od przełączanego.',pins:'VCC, GND, IN oraz COM/NO/NC.',tip:'Pracuj na niskich napięciach i sprawdź parametry styków.'},
 {name:'Płytka stykowa',type:'PROTOTYPOWANIE',glyph:'▦',summary:'Buduj obwody bez lutowania.',role:'Wewnętrzne listwy łączą określone grupy otworów.',pins:'Szyny zasilania i grupy połączeń.',tip:'Sprawdź przerwy w szynach zasilania.'},
 {name:'Arduino UNO R3',type:'MIKROKONTROLER',glyph:'⌘',summary:'Popularna płytka do nauki elektroniki.',role:'Odczytuje wejścia, wykonuje program i steruje wyjściami.',pins:'Piny cyfrowe, analogowe, zasilanie i GND.',tip:'Przestrzegaj limitów prądowych pinów.'},
 {name:'ESP32',type:'MIKROKONTROLER',glyph:'⌁',summary:'Mikrokontroler z Wi-Fi i Bluetooth.',role:'Obsługuje wiele interfejsów i komunikację bezprzewodową.',pins:'Pinout zależy od konkretnej płytki.',tip:'GPIO zwykle pracują z logiką 3,3 V.'}
);
renderComponents('');


const projectGroups = [
 ['LED i oświetlenie',[['Pierwszy obwód LED','Początkujący','Bez Arduino','LED, rezystor 330 Ω, płytka stykowa','Zbuduj pierwszy obwód i sprawdź polaryzację diody.'],['Sygnalizator świetlny','Początkujący','Arduino','Arduino UNO, 3 LED, rezystory','Zaprogramuj sekwencję świateł.']]],
 ['Czujniki i pomiary',[['Stacja temperatury','Średni','Arduino','Arduino, LM35 lub DHT11','Odczytaj temperaturę i wyświetl wynik w Serial Monitor.'],['Automatyczne światło','Średni','Arduino','LDR, rezystor, LED','Steruj diodą zależnie od oświetlenia.']]],
 ['Sterowanie i automatyka',[['Przycisk steruje LED','Początkujący','Arduino','Arduino, przycisk, LED, rezystor','Odczytaj przycisk przez INPUT_PULLUP i steruj wyjściem.'],['Sterowanie przekaźnikiem','Średni','Arduino','Moduł przekaźnika, Arduino','Poznaj sterowanie niskonapięciowym obciążeniem.']]],
 ['Wyświetlacze i interfejsy',[['Komunikat na LCD 1602','Średni','Arduino','LCD 1602 z adapterem I²C','Wyświetl tekst i poznaj magistralę I²C.']]],
 ['Silniki i napędy',[['Serwo z potencjometrem','Średni','Arduino','Serwo SG90, potencjometr','Steruj położeniem serwa na podstawie odczytu analogowego.']]],
 ['Komunikacja i integracja',[['Odczyt danych UART','Rozszerzony','Arduino','Arduino i drugi moduł UART','Poznaj transmisję szeregową i wymianę danych.']]]
];
document.querySelector('#project-grid').innerHTML=projectGroups.map((group,index)=>'<section class="project-category"><div class="project-category-heading"><div><span class="curriculum-kicker">KATEGORIA '+String(index+1).padStart(2,'0')+'</span><h3>'+group[0]+'</h3></div><span>'+group[1].length+' projektów</span></div><div class="project-category-grid">'+group[1].map(item=>'<details class="project-card"><summary><span class="project-difficulty">'+item[1]+' · '+item[2]+'</span><h4>'+item[0]+'</h4><p>'+item[4]+'</p><span class="project-open">Zobacz szczegóły ＋</span></summary><div class="project-detail"><p><strong>Potrzebne elementy:</strong> '+item[3]+'</p><p>'+item[4]+'</p><p class="project-learning">Pracuj etapami: zaplanuj połączenia, sprawdź parametry, zbuduj układ i wykonaj pomiary.</p></div></details>').join('')+'</div></section>').join('');


const ohmMode = document.querySelector('#ohm-mode');
const ohmFormula = document.querySelector('#ohm-formula');
const ohmResult = document.querySelector('#ohm-result');
const ohmNote = document.querySelector('#ohm-note');


const projectGroups = [
 ['LED i oświetlenie',[['Pierwszy obwód LED','Początkujący','Bez Arduino','LED, rezystor 330 Ω, płytka stykowa','Zbuduj pierwszy obwód i sprawdź polaryzację diody.'],['Sygnalizator świetlny','Początkujący','Arduino','Arduino UNO, 3 LED, rezystory','Zaprogramuj sekwencję świateł.']]],
 ['Czujniki i pomiary',[['Stacja temperatury','Średni','Arduino','Arduino, LM35 lub DHT11','Odczytaj temperaturę i wyświetl wynik w Serial Monitor.'],['Automatyczne światło','Średni','Arduino','LDR, rezystor, LED','Steruj diodą zależnie od oświetlenia.']]],
 ['Sterowanie i automatyka',[['Przycisk steruje LED','Początkujący','Arduino','Arduino, przycisk, LED, rezystor','Odczytaj przycisk przez INPUT_PULLUP i steruj wyjściem.'],['Sterowanie przekaźnikiem','Średni','Arduino','Moduł przekaźnika, Arduino','Poznaj sterowanie niskonapięciowym obciążeniem.']]],
 ['Wyświetlacze i interfejsy',[['Komunikat na LCD 1602','Średni','Arduino','LCD 1602 z adapterem I²C','Wyświetl tekst i poznaj magistralę I²C.']]],
 ['Silniki i napędy',[['Serwo z potencjometrem','Średni','Arduino','Serwo SG90, potencjometr','Steruj położeniem serwa na podstawie odczytu analogowego.']]],
 ['Komunikacja i integracja',[['Odczyt danych UART','Rozszerzony','Arduino','Arduino i drugi moduł UART','Poznaj transmisję szeregową i wymianę danych.']]]
];
document.querySelector('#project-grid').innerHTML=projectGroups.map((group,index)=>'<section class="project-category"><div class="project-category-heading"><div><span class="curriculum-kicker">KATEGORIA '+String(index+1).padStart(2,'0')+'</span><h3>'+group[0]+'</h3></div><span>'+group[1].length+' projektów</span></div><div class="project-category-grid">'+group[1].map(item=>'<details class="project-card"><summary><span class="project-difficulty">'+item[1]+' · '+item[2]+'</span><h4>'+item[0]+'</h4><p>'+item[4]+'</p><span class="project-open">Zobacz szczegóły ＋</span></summary><div class="project-detail"><p><strong>Potrzebne elementy:</strong> '+item[3]+'</p><p>'+item[4]+'</p><p class="project-learning">Pracuj etapami: zaplanuj połączenia, sprawdź parametry, zbuduj układ i wykonaj pomiary.</p></div></details>').join('')+'</div></section>').join('');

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


const learningSteps = ['basics', 'arduino', 'components', 'design'];
const lessonStorageKey = 'elektronika-lab-lesson-progress-v1';
function readLessonProgress(){try{const current=localStorage.getItem(lessonStorageKey);if(current)return JSON.parse(current);const legacy=JSON.parse(localStorage.getItem('elektronika-lab-progress-v2')||localStorage.getItem('elektronika-od-podstaw-progress-v1')||'{}'),migrated={};if(legacy.basics===true)for(let i=0;i<4;i++)migrated['basics-'+i]=true;if(legacy.arduino===true)for(let i=0;i<4;i++)migrated['arduino-'+i]=true;if(legacy.components===true)for(let i=0;i<4;i++)migrated['components-'+i]=true;if(legacy.design===true||legacy.practice===true||legacy.calculators===true)for(let i=0;i<4;i++)migrated['design-'+i]=true;if(Object.keys(migrated).length)localStorage.setItem(lessonStorageKey,JSON.stringify(migrated));return migrated}catch{return {}}}
function writeLessonProgress(progress){try{localStorage.setItem(lessonStorageKey,JSON.stringify(progress));return true}catch{return false}}
function renderLearningProgress(){
 const progress=readLessonProgress(),total=16,completed=Object.values(progress).filter(Boolean).length,pct=Math.round(completed/total*100);
 const label=document.querySelector('#learning-progress-label'),percent=document.querySelector('#learning-progress-percent'),bar=document.querySelector('#learning-progress-bar'),fill=document.querySelector('#learning-progress-fill'),note=document.querySelector('#learning-progress-note');
 if(label)label.textContent=completed+' z '+total+' lekcji';if(percent)percent.textContent=pct+'%';if(bar)bar.setAttribute('aria-valuenow',String(pct));if(fill)fill.style.width=pct+'%';
 if(note)note.textContent=completed===total?'Świetnie! Ukończyłeś wszystkie lekcje.':'Otwórz ścieżkę i oznacz każdą lekcję po jej przerobieniu.';
 learningSteps.forEach(id=>{const card=document.querySelector('[data-step-card="'+id+'"]'),status=document.querySelector('[data-step-status="'+id+'"]'),button=document.querySelector('[data-step-toggle="'+id+'"]');if(!card||!status||!button)return;const count=Object.keys(progress).filter(k=>k.startsWith(id+'-')&&progress[k]).length;status.textContent=count+' / 4 LEKCJI';card.classList.toggle('is-complete',count===4);button.textContent='Przejdź do lekcji';button.setAttribute('aria-pressed','false')});
}
document.querySelectorAll('[data-step-toggle]').forEach(button=>button.addEventListener('click',()=>{const id=button.dataset.stepToggle;document.querySelector('#category-'+id)?.scrollIntoView({behavior:'smooth'});}));

const curriculumData = [
  {id:'basics',title:'Elektronika od podstaw',desc:'Napięcie, prąd, opór, moc, obwody i pomiary.',lessons:[['Wielkości elektryczne','Poznaj V, A, Ω i W oraz zależności między nimi.'],['Prawo Ohma','Oblicz napięcie, prąd i rezystancję.'],['Obwody szeregowe i równoległe','Zrozum, jak zmieniają się prąd i napięcie.'],['Pierwszy obwód LED','Zbuduj LED z rezystorem i sprawdź polaryzację.']]},
  {id:'arduino',title:'Arduino i programowanie',desc:'Płytka, piny, Arduino IDE, wejścia, wyjścia i komunikacja.',lessons:[['Poznaj płytkę Arduino','Rozpoznaj zasilanie, piny cyfrowe i analogowe.'],['Pierwszy program','Poznaj setup(), loop() i sterowanie LED.'],['Wejścia i wyjścia','Odczytaj przycisk i użyj INPUT_PULLUP.'],['Czujniki i Serial Monitor','Odczytaj dane i interpretuj sygnały.']]},
  {id:'components',title:'Komponenty i czujniki',desc:'Elementy pasywne, półprzewodniki, czujniki i oznaczenia.',lessons:[['Rezystory i kondensatory','Poznaj wartości, tolerancję, moc i pojemność.'],['Diody i tranzystory','Rozpoznaj polaryzację i funkcje półprzewodników.'],['Czujniki','Porównaj czujniki temperatury, światła i odległości.'],['Oznaczenia elementów','Odczytaj paski rezystora i kody SMD.']]},
  {id:'design',title:'Projektowanie układów',desc:'Schematy, dobór elementów, prototypowanie i diagnostyka.',lessons:[['Czytanie schematów','Rozpoznaj symbole i połączenia.'],['Dobór komponentów','Uwzględnij parametry, tolerancje i zapas.'],['Prototypowanie','Zaplanuj montaż i testy na płytce stykowej.'],['Diagnostyka','Wykonuj pomiary i dokumentuj rozwiązania.']]}
];

const curriculumRoot = document.querySelector('#learning-curriculum');
const lessonDetails = {
 'basics-0':['Napięcie to różnica potencjałów, prąd to uporządkowany przepływ ładunku, a rezystancja opisuje przeciwstawianie się przepływowi.','Wolt (V), amper (A), om (Ω) i wat (W) opisują różne cechy obwodu.','Porównaj napięcie 5 V i 3,3 V oraz wskaż, co mierzy amperomierz.','Napięcie mierzymy w woltach, prąd w amperach.'],
 'basics-1':['Prawo Ohma łączy napięcie, prąd i rezystancję: U = I × R. Możesz przekształcić wzór, aby obliczyć dowolną z tych wielkości.','Dla 0,02 A i 220 Ω napięcie wynosi 4,4 V.','Oblicz napięcie dla 10 mA płynących przez 470 Ω.','0,01 A × 470 Ω = 4,7 V.'],
 'basics-2':['W połączeniu szeregowym elementy mają ten sam prąd. W połączeniu równoległym każda gałąź ma to samo napięcie.','Przerwanie jednej ścieżki w obwodzie szeregowym zatrzymuje prąd w całym obwodzie.','Wskaż, w którym połączeniu jedna z dwóch diod może zgasnąć bez wyłączenia drugiej.','W połączeniu równoległym.'],
 'basics-3':['LED ma anodę i katodę. Rezystor szeregowy ogranicza prąd, chroniąc diodę przed uszkodzeniem.','Dla zasilania 5 V, spadku LED 2 V i prądu 10 mA obliczamy R = (5−2)/0,01 = 300 Ω.','Dobierz rezystor dla zasilania 5 V, LED 2 V i prądu 15 mA.','R = 200 Ω; wybierz najbliższą wyższą wartość z szeregu standardowego.'],
 'arduino-0':['Arduino UNO łączy mikrokontroler, zasilanie, piny wejścia/wyjścia i interfejs USB.','Piny cyfrowe obsługują stany HIGH/LOW, a wejścia analogowe mierzą napięcie w swoim zakresie.','Znajdź na swojej płytce piny GND, 5V, D13 i A0.','To podstawowe punkty do zasilania, sterowania LED i odczytu sygnału analogowego.'],
 'arduino-1':['Szkic Arduino składa się zwykle z setup(), uruchamianego raz, oraz loop(), wykonywanego cyklicznie.','pinMode(LED_BUILTIN, OUTPUT) ustawia pin jako wyjście, a digitalWrite() zmienia jego stan.','Jaką funkcję wykorzystasz do powtarzania sekwencji migania?','loop(), ponieważ jej zawartość jest wykonywana cyklicznie.'],
 'arduino-2':['Wejście cyfrowe odczytuje HIGH lub LOW. INPUT_PULLUP włącza wewnętrzny rezystor podciągający.','Przycisk podłączony między pin a GND daje LOW po naciśnięciu.','Dlaczego warto użyć INPUT_PULLUP zamiast pozostawić wejście niepodłączone?','Niepodłączone wejście może mieć niestabilny, przypadkowy stan.'],
 'arduino-3':['Czujniki przekazują dane analogowo, cyfrowo lub przez magistrale takie jak I²C, SPI i UART.','Serial.begin(9600) inicjuje komunikację, a Serial.println() wysyła dane do monitora portu szeregowego.','Jakie trzy informacje sprawdzisz przed podłączeniem nowego czujnika?','Napięcie zasilania, pinout i rodzaj sygnału/protokołu.'],
 'components-0':['Rezystor ogranicza prąd, a kondensator magazynuje ładunek i pomaga filtrować zmiany napięcia.','Kod SMD 103 oznacza 10 kΩ, a 104 na kondensatorze zwykle oznacza 100 nF.','Czy rezystor ma polaryzację?','Nie. Zwykły rezystor można podłączyć w dowolnym kierunku.'],
 'components-1':['Dioda przewodzi w jednym kierunku. Tranzystor może pracować jako przełącznik albo wzmacniacz.','Pasek na typowej diodzie prostowniczej oznacza katodę. Tranzystory mają wyprowadzenia zależne od modelu.','Co należy sprawdzić przed podłączeniem nieznanego tranzystora?','Dokładny model, pinout i parametry w nocie katalogowej.'],
 'components-2':['Czujnik zamienia wielkość fizyczną na sygnał możliwy do odczytania przez układ.','LDR zmienia rezystancję wraz z oświetleniem, a LM35 generuje analogowe napięcie zależne od temperatury.','Czy każdy czujnik można zasilić napięciem 5 V?','Nie. Trzeba sprawdzić dopuszczalne napięcie konkretnego modelu.'],
 'components-3':['W kodzie 4-paskowym dwa pierwsze paski to cyfry, trzeci to mnożnik, a czwarty tolerancja. W kodzie 5-paskowym pierwsze trzy paski są cyframi.','Brązowy–czarny–czerwony–złoty oznacza 1 kΩ ±5%. Kod SMD 472 oznacza 4,7 kΩ.','Odczytaj wartość: czerwony–fioletowy–pomarańczowy–złoty.','27 × 1000 Ω = 27 kΩ ±5%.'],
 'design-0':['Schemat przedstawia funkcje i połączenia elementów, a nie ich fizyczne rozmieszczenie na płytce.','Węzły i symbole masy pomagają rozpoznać punkty elektrycznie połączone.','Czy dwa przewody skrzyżowane na schemacie zawsze są połączone?','Nie. Zależy to od oznaczenia węzła i konwencji schematu.'],
 'design-1':['Dobierając element, sprawdź napięcie, prąd, moc, tolerancję, temperaturę pracy i zapas bezpieczeństwa.','Rezystor może mieć właściwą rezystancję, ale zbyt małą moc znamionową.','Dlaczego nie warto dobierać elementu dokładnie na granicy jego parametrów?','Zapas ogranicza przegrzewanie i zwiększa niezawodność.'],
 'design-2':['Buduj układ etapami: zasilanie, podstawowy obwód, pomiar, a dopiero później kolejne moduły.','Przed włączeniem zasilania sprawdź zwarcia, polaryzację i poprawność połączeń.','W jakiej kolejności uruchomisz nowy układ?','Najpierw kontrola połączeń i zasilania, potem uruchamianie kolejnych bloków.'],
 'design-3':['Diagnostykę prowadź metodycznie: sprawdź zasilanie, masę, połączenia i sygnały, zmieniając jedną rzecz naraz.','Multimetr pozwala mierzyć napięcie i rezystancję; pomiar rezystancji wykonuj przy odłączonym zasilaniu.','Dlaczego warto zapisywać pomiary i zmiany w projekcie?','Ułatwia to znalezienie przyczyny problemu i odtworzenie działającego układu.']
};
function renderCurriculum(){
 const progress=readLessonProgress();
 curriculumRoot.innerHTML=curriculumData.map((path,index)=>'<article class="curriculum-path" id="category-'+path.id+'"><div class="curriculum-path-heading"><span class="curriculum-kicker">ŚCIEŻKA 0'+(index+1)+'</span><h3>'+path.title+'</h3><p>'+path.desc+'</p></div><div class="curriculum-lessons">'+path.lessons.map((lesson,i)=>{const key=path.id+'-'+i,detail=lessonDetails[key],done=!!progress[key];return '<details class="curriculum-lesson" id="lesson-'+key+'"><summary><span>'+String(i+1).padStart(2,'0')+'</span><strong>'+lesson[0]+'</strong><small>'+lesson[1]+'</small><b>'+(done?'✓':'＋')+'</b></summary><div class="curriculum-lesson-body"><h4>Wyjaśnienie</h4><p>'+detail[0]+'</p><h4>Przykład</h4><p>'+detail[1]+'</p><div class="lesson-task"><strong>Ćwiczenie</strong><p>'+detail[2]+'</p><details class="lesson-answer"><summary>Sprawdź odpowiedź</summary><p>'+detail[3]+'</p></details></div><button type="button" class="lesson-complete" data-lesson="'+key+'" aria-pressed="'+done+'">'+(done?'Cofnij ukończenie':'Oznacz lekcję jako ukończoną')+'</button></div></details>'}).join('')+'</div></article>').join('');
 curriculumRoot.querySelectorAll('[data-lesson]').forEach(button=>button.addEventListener('click',()=>{const p=readLessonProgress(),key=button.dataset.lesson;p[key]=!p[key];if(writeLessonProgress(p)){renderCurriculum();renderLearningProgress()}else button.textContent='Nie udało się zapisać postępu'}));
}
renderCurriculum();renderLearningProgress();


const bandData={black:['Czarny',0,'#202124'],brown:['Brązowy',1,'#795548'],red:['Czerwony',2,'#e53935'],orange:['Pomarańczowy',3,'#fb8c00'],yellow:['Żółty',4,'#fdd835'],green:['Zielony',5,'#43a047'],blue:['Niebieski',6,'#1e88e5'],violet:['Fioletowy',7,'#8e24aa'],gray:['Szary',8,'#9e9e9e'],white:['Biały',9,'#f5f5f5'],gold:['Złoty',-1,'#c49a36'],silver:['Srebrny',-2,'#b7bdc5']};
const bandSelectIds=['band-1','band-2','band-3','band-multiplier','band-tolerance'];
const bandOptions={'band-1':Object.keys(bandData).slice(0,10),'band-2':Object.keys(bandData).slice(0,10),'band-3':Object.keys(bandData).slice(0,10),'band-multiplier':Object.keys(bandData),'band-tolerance':['brown','red','green','blue','violet','gray','gold','silver']};
bandSelectIds.forEach(id=>{const el=document.getElementById(id);if(el)el.innerHTML=bandOptions[id].map(k=>'<option value="'+k+'">'+bandData[k][0]+'</option>').join('')});
document.getElementById('band-1').value='brown';document.getElementById('band-2').value='black';document.getElementById('band-3').value='red';document.getElementById('band-multiplier').value='red';document.getElementById('band-tolerance').value='gold';
function decodeResistor(){
 const count=Number(document.getElementById('band-count').value),thirdLabel=document.getElementById('third-band-label');thirdLabel.hidden=count!==5;
 const keys=['band-1','band-2',...(count===5?['band-3']:[]),'band-multiplier','band-tolerance'].map(id=>document.getElementById(id).value);
 const digits=keys.slice(0,count===5?3:2).map(k=>bandData[k][1]),mult=keys[count===5?3:2],tol=keys[count===5?4:3];
 const factor=mult==='gold'?.1:mult==='silver'?.01:Math.pow(10,bandData[mult][1]),value=Number(digits.join(''))*factor,tolerance={brown:1,red:2,green:.5,blue:.25,violet:.1,gray:.05,gold:5,silver:10}[tol];
 const fmt=n=>n>=1e6?(n/1e6)+' MΩ':n>=1e3?(n/1e3)+' kΩ':n+' Ω';
 document.getElementById('resistor-value').textContent=fmt(value)+' ±'+tolerance+'%';
 document.getElementById('resistor-bands').innerHTML='<span class="resistor-body"></span>'+keys.map(k=>'<i style="--band:'+bandData[k][2]+'"></i>').join('');
}
['band-count',...bandSelectIds].forEach(id=>document.getElementById(id)?.addEventListener('change',decodeResistor));decodeResistor();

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
