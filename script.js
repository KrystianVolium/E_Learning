document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme as early as possible
    loadTheme();

    // Initialize keyboard shortcuts globally
    initializeKeyboardShortcuts();

    // Check if user has already started the course
    const userName = localStorage.getItem('userName');
    const hasStartedCourse = localStorage.getItem('hasStartedCourse');

    if (hasStartedCourse && userName) {
        // Show main course directly
        showMainCourse(userName);
    } else {
        // Show intro page
        showIntroPage();
    }

    // Handle intro page functionality
    function showIntroPage() {
        const introPage = document.getElementById('intro-page');
        const mainCourse = document.getElementById('main-course');
        const startBtn = document.getElementById('start-course-btn');
        const nameInput = document.getElementById('user-name');

        if (introPage) introPage.style.display = 'flex';
        if (mainCourse) mainCourse.style.display = 'none';

        // Remove existing event listeners to prevent duplicates
        if (startBtn) {
            startBtn.replaceWith(startBtn.cloneNode(true));
            const newStartBtn = document.getElementById('start-course-btn');
        }
        if (nameInput) {
            nameInput.replaceWith(nameInput.cloneNode(true));
            const newNameInput = document.getElementById('user-name');

            // Handle start button click
            if (startBtn) {
                const newStartBtn = document.getElementById('start-course-btn');
                newStartBtn.addEventListener('click', () => {
                    const name = newNameInput.value.trim();
                if (name.length > 0) {
                    // Validate name (basic check)
                    if (name.length < 2) {
                        newNameInput.style.borderColor = '#ef4444';
                        newNameInput.focus();
                        return;
                    }

                    // Save user data
                    localStorage.setItem('userName', name);
                    localStorage.setItem('hasStartedCourse', 'true');

                    // Show transition animation and start course
                    newStartBtn.disabled = true;
                    newStartBtn.innerHTML = '<span>Ładujemy kurs...</span>';

                    setTimeout(() => {
                        showMainCourse(name);
                    }, 800);
                } else {
                    // Show error state
                    newNameInput.style.borderColor = '#ef4444';
                    newNameInput.placeholder = 'Proszę wpisać imię';
                    newNameInput.focus();
                }
                });
            }

            // Handle Enter key in name input
            newNameInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const newStartBtn = document.getElementById('start-course-btn');
                    newStartBtn.click();
                }
            });

            // Reset error state on input
            newNameInput.addEventListener('input', () => {
                newNameInput.style.borderColor = '#e5e7eb';
                newNameInput.placeholder = 'Wpisz swoje imię...';
            });
        }
    }

    function showMainCourse(userName) {
        const introPage = document.getElementById('intro-page');
        const mainCourse = document.getElementById('main-course');
        const userGreeting = document.getElementById('user-greeting');

        // Hide intro and show main course
        if (introPage) {
            introPage.classList.add('fade-out');
            setTimeout(() => {
                introPage.style.display = 'none';
            }, 500);
        }

        if (mainCourse) {
            setTimeout(() => {
                mainCourse.style.display = 'flex';
                mainCourse.classList.add('fade-in');
            }, 300);
        }

        // Update greeting
        if (userGreeting) {
            userGreeting.textContent = `Cześć ${userName}! 👋`;
        }

        // Request notification permission on first use
        setTimeout(requestNotificationPermission, 2000);

        // Initialize course
        setTimeout(() => {
            initializeCourse();
        }, 600);

        // Handle logout button
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', returnToIntro);
        }

        // Handle return to start button
        const returnToStartBtn = document.getElementById('return-to-start-btn');
        if (returnToStartBtn) {
            returnToStartBtn.addEventListener('click', returnToWelcomePage);
        }

        // Handle shortcuts help button
        const shortcutsHelpBtn = document.getElementById('shortcuts-help-btn');
        if (shortcutsHelpBtn) {
            shortcutsHelpBtn.addEventListener('click', toggleShortcutsHelp);
        }
    }

    // Return to intro page function
    function returnToIntro() {
        // Clear user data
        localStorage.removeItem('userName');
        localStorage.removeItem('hasStartedCourse');
        localStorage.removeItem('hasStartedLearning');

        // Reset and show intro page
        const introPage = document.getElementById('intro-page');
        const mainCourse = document.getElementById('main-course');
        const nameInput = document.getElementById('user-name');
        const startBtn = document.getElementById('start-course-btn');

        if (mainCourse) mainCourse.style.display = 'none';
        if (introPage) introPage.style.display = 'flex';

        // Reset intro form
        if (nameInput) {
            nameInput.value = '';
            nameInput.style.borderColor = '#e5e7eb';
            nameInput.placeholder = 'Wpisz swoje imię...';
        }

        if (startBtn) {
            startBtn.disabled = false;
            startBtn.innerHTML = '<span>Zaczynamy!</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>';
        }
    }

    // Return to welcome page (with video) function
    function returnToWelcomePage() {
        // Reset to welcome content
        const trescRozdzialuElem = document.getElementById('tresc-rozdzialu');
        if (trescRozdzialuElem) {
            trescRozdzialuElem.innerHTML = `
                <div class="welcome-content">
                    <h1>Witaj w kursie!</h1>

                    <p class="welcome-description">
                        Rozpoczynasz podróż ku opanowaniu sztuki negocjacji. Ten kurs składa się z 10 praktycznych modułów, które wyposaże Cię w kompletny zestaw umiejętności negocjacyjnych.
                    </p>

                    <h3 class="video-title">📺 Obejrzyj wprowadzenie do kursu</h3>
                    <p class="video-description">
                        Zanim przejdziesz do pierwszego modułu, obejrzyj krótkie wideo wprowadzające, które podsumowuje główne tematy i cele całego kursu:
                    </p>

                    <!-- Wideo powitalne -->
                    <div class="video-container">
                        <video controls style="width: 100%; max-width: 800px; border-radius: 12px; box-shadow: 0 8px 24px rgba(0,0,0,0.1);">
                            <source src="Opanowanie_Sztuki_Negocjacji.mp4" type="video/mp4">
                            Twoja przeglądarka nie obsługuje odtwarzania wideo.
                        </video>
                    </div>

                    <div class="start-learning">
                        <h3>🚀 Gotowy na start?</h3>
                        <p>Wybierz <strong>Moduł 1</strong> z menu po lewej stronie, aby rozpocząć naukę od podstaw, lub przejdź do dowolnego modułu, który Cię interesuje.</p>
                    </div>
                </div>

                <!-- Navigation buttons będą dodane dynamicznie przez JavaScript -->
                <div id="welcome-navigation"></div>
            `;

            // Przewiń na górę treści
            const contentElement = document.querySelector('.content');
            if (contentElement) {
                contentElement.scrollTop = 0;
                contentElement.scrollLeft = 0;
                if (contentElement.scrollTo) {
                    contentElement.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
                }
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }

            // Dodaj przyciski nawigacyjne z zaktualizowanym tekstem
            addWelcomeNavigation(true); // true oznacza że użytkownik już rozpoczął kurs

            // Usuń zaznaczenia z menu
            document.querySelectorAll('#agenda a').forEach(a => a.classList.remove('aktywny'));
            document.querySelectorAll('.modul-tytul').forEach(div => div.classList.remove('aktywny-modul'));
        }
    }

    function initializeCourse() {
        // Load course data
        fetch('kurs.json')
            .then(response => response.json())
            .then(data => {
                daneKursu = data;
                inicjalizujKurs();
            })
            .catch(error => console.error('Błąd wczytywania pliku kurs.json:', error));
    }

    // Referencje do głównych elementów na stronie
    const tytulKursuElem = document.getElementById('tytul-kursu');
    const agendaElem = document.getElementById('agenda');
    const trescRozdzialuElem = document.getElementById('tresc-rozdzialu');
    
    // Zmienne przechowujące stan aplikacji
    let daneKursu = null;
    let aktywnyModulId = null;
    let ukonczoneModuly = new Set(JSON.parse(localStorage.getItem('ukonczoneModuly')) || []);

    // Dane do naszego quizu (przeniesione z poprzedniej wersji)
    const daneQuizu = {
        pytania: [
            { pytanie: "Gdy w dyskusji pojawia się konflikt interesów, moją pierwszą reakcją jest:", odpowiedzi: { A: "Poszukiwanie kompromisu, który usatysfakcjonuje wszystkich.", B: "Stanowcze przedstawienie i obrona mojego stanowiska.", C: "Zebranie wszystkich faktów i danych, aby znaleźć logiczne rozwiązanie." } },
            { pytanie: "W negocjacjach najważniejsze jest dla mnie:", odpowiedzi: { A: "Utrzymanie dobrych relacji z drugą stroną, nawet kosztem drobnych ustępstw.", B: "Osiągnięcie mojego głównego celu, nawet jeśli atmosfera stanie się napięta.", C: "Przestrzeganie ustalonej procedury i upewnienie się, że wszystko jest sprawiedliwe." } },
            { pytanie: "Kiedy druga strona przedstawia bardzo wygórowaną propozycję:", odpowiedzi: { A: "Staram się zrozumieć, dlaczego mają takie oczekiwania i szukam pola do rozmowy.", B: "Odpowiadam własną, równie stanowczą kontrpropozycją, aby pokazać siłę.", C: "Proszę o uzasadnienie ich propozycji w oparciu o konkretne dane rynkowe lub fakty." } },
            { pytanie: "Uważam, że kluczem do sukcesu w negocjacjach jest:", odpowiedzi: { A: "Zaufanie i otwarta komunikacja.", B: "Siła charakteru i determinacja w dążeniu do celu.", C: "Dobre przygotowanie analityczne i znajomość tematu." } },
            { pytanie: "Jeśli negocjacje utkną w martwym punkcie:", odpowiedzi: { A: "Proponuję przerwę i nieformalną rozmowę, aby rozładować napięcie.", B: "Podkreślam raz jeszcze korzyści mojej oferty i ewentualne negatywne konsekwencje braku porozumienia.", C: "Sugeruję powrót do kluczowych danych i ponowną, obiektywną analizę sytuacji." } },
            { pytanie: "Podczas rozmowy skupiam się głównie na:", odpowiedzi: { A: "Odczytywaniu emocji i intencji drugiej strony.", B: "Argumentach, które najlepiej wesprą moje stanowisko.", C: "Faktach, liczbach i szczegółach umowy." } },
            { pytanie: "Ustępstwa w negocjacjach traktuję jako:", odpowiedzi: { A: "Naturalny element budowania porozumienia.", B: "Oznakę słabości, której należy unikać.", C: "Element wymiany, który musi być precyzyjnie skalkulowany." } },
            { pytanie: "Po zakończeniu negocjacji czuję satysfakcję, gdy:", odpowiedzi: { A: "Obie strony są zadowolone i chcą dalej współpracować.", B: "Udało mi się uzyskać więcej, niż pierwotnie zakładałem.", C: "Porozumienie jest logiczne, sprawiedliwe i precyzyjnie sformułowane." } },
            { pytanie: "W kontakcie z drugą stroną staram się być postrzegany jako:", odpowiedzi: { A: "Partner godny zaufania.", B: "Zdecydowany i pewny siebie profesjonalista.", C: "Ekspert i rzetelny analityk." } },
            { pytanie: "Mój stosunek do ryzyka w negocjacjach to:", odpowiedzi: { A: "Wolę unikać ryzyka, stawiając na bezpieczne i sprawdzone rozwiązania.", B: "Jestem gotów podjąć skalkulowane ryzyko, jeśli potencjalna wygrana jest duża.", C: "Staram się zminimalizować ryzyko poprzez dokładną analizę wszystkich możliwych scenariuszy." } }
        ],
        wyniki: {
            A: { nazwa: "Styl Współpracujący (Kooperant)", charakterystyka: "Jesteś osobą nastawioną na budowanie relacji i szukanie rozwiązań korzystnych dla obu stron (win-win). Cenisz harmonię, zaufanie i otwartą komunikację.", mocneStrony: "Jesteś świetny w budowaniu długoterminowych relacji. Ludzie Ci ufają i lubią z Tobą pracować. Potrafisz kreatywnie \"powiększać tort\" i znajdować nieoczywiste rozwiązania.", pulapki: "Twoja chęć unikania konfliktu może sprawić, że zbyt łatwo idziesz na ustępstwa. Możesz być podatny na presję ze strony bardziej agresywnych negocjatorów." },
            B: { nazwa: "Styl Rywalizacyjny (Wojownik)", charakterystyka: "Jesteś silnie zorientowany na cel i osiągnięcie jak najlepszego wyniku dla siebie. Postrzegasz negocjacje jako grę o sumie zerowej i nie boisz się konfrontacji.", mocneStrony: "Jesteś skuteczny w sytuacjach, gdzie liczy się jednorazowy, maksymalny zysk. Potrafisz twardo bronić swoich interesów i nie ulegasz łatwo presji.", pulapki: "Możesz być postrzegany jako agresywny lub bezkompromisowy, co utrudnia budowanie długotrwałych relacji. Ryzykujesz zerwaniem rozmów, jeśli druga strona poczuje się zdominowana." },
            C: { nazwa: "Styl Analityczny (Ekspert)", charakterystyka: "Twoją główną bronią są fakty, dane, logika i procedury. Podchodzisz do negocjacji w sposób metodyczny i uporządkowany.", mocneStrony: "Jesteś doskonale przygotowany i trudno zbić Twoje argumenty oparte na twardych danych. Wzbudzasz zaufanie swoją rzetelnością i profesjonalizmem.", pulapki: "Możesz czasem ugrzęznąć w \"paraliżu analitycznym\", ignorując czynnik ludzki – emocje i potrzeby drugiej strony." }
        }
    };
    
    let odpowiedziUzytkownika = {};

    // Główna funkcja wczytująca dane kursu
    fetch('kurs.json')
        .then(response => response.json())
        .then(data => {
            daneKursu = data;
            inicjalizujKurs();
        })
        .catch(error => console.error('Błąd wczytywania pliku kurs.json:', error));

    // --- NOWA, POPRAWIONA OBSŁUGA KLIKNIĘĆ ---
    // Ten jeden listener obsługuje teraz wszystkie kliknięcia w obszarze treści
    trescRozdzialuElem.addEventListener('click', (event) => {
        const target = event.target;

        // Sprawdź, czy kliknięto przycisk odpowiedzi w quizie
        if (target.matches('.przycisk-odpowiedz')) {
            zaznaczOdpowiedz(target);
        }
        // Sprawdź, czy kliknięto przycisk "Pokaż wynik"
        if (target.id === 'przycisk-wynik') {
            pokazWynik();
        }
        // Sprawdź, czy kliknięto przycisk "Ukończ moduł"
        if (target.id === 'przycisk-ukoncz') {
            ukonczModul();
        }
    });

    function inicjalizujKurs() {
        tytulKursuElem.textContent = daneKursu.tytul;
        generujAgende();
        // Dodaj wskaźnik łącznego czasu kursu
        addCourseTimeIndicator();
        // Inicjalizuj system zakładek i notatek
        initializeBookmarksPanel();
        // Dodaj przyciski nawigacyjne do strony powitalnej
        addWelcomeNavigation();
        // Inicjalizuj auto-save dla formularzy
        initializeAutoSave();
        // Inicjalizuj theme toggle
        initializeThemeToggle();
        // Inicjalizuj system postępu
        loadUserProgress();
        updateProgressDisplay();
        // Inicjalizuj gesty dotykowe dla urządzeń mobilnych
        initializeTouchGestures();
        // Inicjalizuj funkcjonalność wyszukiwania
        initializeSearch();
        // Inicjalizuj system przypomnień
        initializeReminders();
        // Inicjalizuj eksport do PDF
        initializePDFExport();
        // Inicjalizuj funkcje społecznościowe
        initializeSocialFeatures();
    }

    function generujAgende() {
        agendaElem.innerHTML = '';
        daneKursu.moduly.forEach((modul, indexModulu) => {
            const divModulu = document.createElement('div');
            divModulu.classList.add('modul-tytul');
            if (ukonczoneModuly.has(modul.id)) {
                divModulu.classList.add('modul-ukonczony');
            }

            // Oblicz łączny czas czytania dla modułu
            const moduleTime = calculateModuleReadingTime(modul);
            const moduleTimeFormatted = formatReadingTime(moduleTime);

            divModulu.innerHTML = `
                <span class="module-title-text">${modul.tytul}</span>
                <span class="reading-time module-time">${moduleTimeFormatted}</span>
                <span class="modul-status">✔</span>
                <div class="module-progress" data-module="${indexModulu}"></div>
            `;
            // Dodaj data attribute dla event delegation
            divModulu.setAttribute('data-module-index', indexModulu);
            divModulu.setAttribute('data-action', 'show-module');
            divModulu.setAttribute('data-module', indexModulu);
            agendaElem.appendChild(divModulu);

            const ul = document.createElement('ul');
            modul.rozdzialy.forEach((rozdzial, indexRozdzialu) => {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = '#';

                // Oblicz czas czytania dla rozdziału
                const chapterTime = calculateReadingTime(rozdzial.tresc);
                const chapterTimeFormatted = formatReadingTime(chapterTime);

                a.innerHTML = `
                    <span class="chapter-title-text">${rozdzial.tytul}</span>
                    <span class="reading-time chapter-time">${chapterTimeFormatted}</span>
                `;
                // Dodaj data attributes dla event delegation
                a.setAttribute('data-module-index', indexModulu);
                a.setAttribute('data-chapter-index', indexRozdzialu);
                a.setAttribute('data-action', 'show-chapter');
                li.appendChild(a);
                ul.appendChild(li);
            });
            agendaElem.appendChild(ul);
        });

        // Event delegation dla agenda clicków
        agendaElem.addEventListener('click', (e) => {
            const target = e.target.closest('[data-action]');
            if (!target) return;

            const action = target.getAttribute('data-action');
            const moduleIndex = parseInt(target.getAttribute('data-module-index'));

            if (action === 'show-module') {
                e.preventDefault();
                wyswietlWprowadzenieModulu(moduleIndex);
            } else if (action === 'show-chapter') {
                e.preventDefault();
                const chapterIndex = parseInt(target.getAttribute('data-chapter-index'));
                wyswietlRozdzial(moduleIndex, chapterIndex);
            }
        });
    }
    // --- POCZĄTEK NOWEJ FUNKCJI ---
    function wyswietlWprowadzenieModulu(indexModulu) {
        // Zaznacz że użytkownik rozpoczął naukę
        localStorage.setItem('hasStartedLearning', 'true');

        // Update current position for keyboard shortcuts
        updateCurrentPosition(indexModulu, null);

        const modul = daneKursu.moduly[indexModulu];
        // Użyj pola "wprowadzenie", jeśli istnieje. Jeśli nie, pokaż domyślną treść.
        let content = modul.wprowadzenie || `<h1>${modul.tytul}</h1><p>Wybierz rozdział, aby kontynuować.</p>`;

        // Dodaj bookmark button i notes section
        content = addBookmarkButton(indexModulu, null) + content;
        content += addNotesSection(indexModulu, null);

        // Dodaj przyciski nawigacyjne
        content += createNavigationButtons(indexModulu, -1);

        trescRozdzialuElem.innerHTML = content;

        // Przewiń na górę treści - używamy różnych metod dla kompatybilności
        const contentElement = document.querySelector('.content');
        if (contentElement) {
            // Spróbuj różnych metod przewijania
            contentElement.scrollTop = 0;
            contentElement.scrollLeft = 0;

            // Alternatywna metoda z scrollTo
            if (contentElement.scrollTo) {
                contentElement.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
            }

            // Backup - przewiń całą stronę jeśli content nie działa
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Zdejmij zaznaczenie ze wszystkich aktywnych rozdziałów i modułów
        document.querySelectorAll('#agenda a').forEach(a => a.classList.remove('aktywny'));
        document.querySelectorAll('.modul-tytul').forEach(div => div.classList.remove('aktywny-modul'));

        // Zaznacz kliknięty moduł jako aktywny
        agendaElem.querySelectorAll('.modul-tytul')[indexModulu].classList.add('aktywny-modul');

        // Dodaj event listenery dla przycisków nawigacyjnych
        attachNavigationListeners();

        // Przywróć zapisane dane formularza i ustaw bookmark buttons
        setTimeout(() => {
            restoreFormData();
            const contentKey = generateContentKey(indexModulu, null);
            updateBookmarkButton(contentKey);
        }, 100);
    }
    // --- KONIEC NOWEJ FUNKCJI ---

    function wyswietlRozdzial(indexModulu, indexRozdzialu) {
        // Zaznacz że użytkownik rozpoczął naukę
        localStorage.setItem('hasStartedLearning', 'true');

        // Update current position for keyboard shortcuts
        updateCurrentPosition(indexModulu, indexRozdzialu);

        const modul = daneKursu.moduly[indexModulu];
        const rozdzial = modul.rozdzialy[indexRozdzialu];
        aktywnyModulId = modul.id;

        // Dodaj bookmark button i notes section
        let content = addBookmarkButton(indexModulu, indexRozdzialu) + rozdzial.tresc;
        content += addNotesSection(indexModulu, indexRozdzialu);

        // Dodaj przyciski nawigacyjne do treści rozdziału
        content += createNavigationButtons(indexModulu, indexRozdzialu);

        trescRozdzialuElem.innerHTML = content;

        // Przewiń na górę treści - używamy różnych metod dla kompatybilności
        const contentElement = document.querySelector('.content');
        if (contentElement) {
            // Spróbuj różnych metod przewijania
            contentElement.scrollTop = 0;
            contentElement.scrollLeft = 0;

            // Alternatywna metoda z scrollTo
            if (contentElement.scrollTo) {
                contentElement.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
            }

            // Backup - przewiń całą stronę jeśli content nie działa
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Zaznacza aktywny link w agendzie
        document.querySelectorAll('#agenda a').forEach(a => a.classList.remove('aktywny'));

        // Dodaj event listenery dla przycisków nawigacyjnych
        attachNavigationListeners();
        document.querySelectorAll('.modul-tytul').forEach(div => div.classList.remove('aktywny-modul'));
        agendaElem.querySelectorAll('ul')[indexModulu].querySelectorAll('a')[indexRozdzialu].classList.add('aktywny');

        // Przywróć zapisane dane formularza i ustaw bookmark buttons
        setTimeout(() => {
            restoreFormData();
            const contentKey = generateContentKey(indexModulu, indexRozdzialu);
            updateBookmarkButton(contentKey);
        }, 100);

        // Sprawdza, czy w danym rozdziale jest quiz i go inicjalizuje
        if (document.getElementById('quiz-container')) {
            inicjalizujQuiz();
        }
        
        // Sprawdza, czy jest checklista i ją inicjalizuje
        if (document.getElementById('checklista-form')) {
            inicjalizujCheckliste();
        }

        // Poprawna logika pokazywania przycisku "Ukończ Moduł"
        const czyOstatniRozdzial = indexRozdzialu === modul.rozdzialy.length - 1;
        const przyciskUkoncz = trescRozdzialuElem.querySelector('#przycisk-ukoncz');
        if (przyciskUkoncz) {
            przyciskUkoncz.style.display = (czyOstatniRozdzial && !ukonczoneModuly.has(aktywnyModulId)) ? 'block' : 'none';
        }
    }

    function inicjalizujQuiz() {
        const quizContainer = document.getElementById('quiz-container');
        quizContainer.innerHTML = ''; 
        odpowiedziUzytkownika = {}; 

        daneQuizu.pytania.forEach((pyt, index) => {
            const pytanieElem = document.createElement('div');
            pytanieElem.classList.add('pytanie-quiz');
            pytanieElem.innerHTML = `<p><strong>${index + 1}. ${pyt.pytanie}</strong></p>`;
            
            const odpowiedziContainer = document.createElement('div');
            odpowiedziContainer.classList.add('odpowiedzi-quiz');

            for (const [klucz, wartosc] of Object.entries(pyt.odpowiedzi)) {
                const odpowiedzBtn = document.createElement('button');
                odpowiedzBtn.classList.add('przycisk-odpowiedz');
                odpowiedzBtn.dataset.pytanieIndex = index;
                odpowiedzBtn.dataset.odpowiedzKlucz = klucz;
                odpowiedzBtn.innerHTML = `<strong>${klucz}.</strong> ${wartosc}`;
                odpowiedziContainer.appendChild(odpowiedzBtn);
            }
            pytanieElem.appendChild(odpowiedziContainer);
            quizContainer.appendChild(pytanieElem);
        });

        document.getElementById('quiz-wynik').innerHTML = '';
        const przyciskWynik = document.getElementById('przycisk-wynik');
        if(przyciskWynik) przyciskWynik.style.display = 'none';
    }

    function zaznaczOdpowiedz(przycisk) {
        const { pytanieIndex, odpowiedzKlucz } = przycisk.dataset;
        odpowiedziUzytkownika[pytanieIndex] = odpowiedzKlucz;

        const grupaPrzyciskow = przycisk.parentElement.querySelectorAll('.przycisk-odpowiedz');
        grupaPrzyciskow.forEach(btn => btn.classList.remove('zaznaczony'));
        
        przycisk.classList.add('zaznaczony');
        
        const przyciskWynik = document.getElementById('przycisk-wynik');
        if (przyciskWynik) {
            if (Object.keys(odpowiedziUzytkownika).length === daneQuizu.pytania.length) {
                przyciskWynik.style.display = 'block';
            }
        }
        
    }

    function pokazWynik() {
        const liczniki = { A: 0, B: 0, C: 0 };
        for (const odp of Object.values(odpowiedziUzytkownika)) {
            liczniki[odp]++;
        }

        const dominujacyStyl = Object.keys(liczniki).reduce((a, b) => liczniki[a] > liczniki[b] ? a : b);
        const wynik = daneQuizu.wyniki[dominujacyStyl];

        const wynikContainer = document.getElementById('quiz-wynik');
        wynikContainer.innerHTML = `
            <h2>Twój dominujący styl: ${wynik.nazwa}</h2>
            <p><strong>Charakterystyka:</strong> ${wynik.charakterystyka}</p>
            <p><strong>Mocne strony:</strong> ${wynik.mocneStrony}</p>
            <p><strong>Potencjalne pułapki:</strong> ${wynik.pulapki}</p>
        `;
    }

    // Funkcja do tworzenia przycisków nawigacyjnych
    function createNavigationButtons(currentModuleIndex, currentChapterIndex) {
        const totalModules = daneKursu.moduly.length;
        const currentModule = daneKursu.moduly[currentModuleIndex];
        const totalChapters = currentModule.rozdzialy.length;

        // Oblicz poprzedni i następny element
        let prevModule = null, prevChapter = null;
        let nextModule = null, nextChapter = null;
        let prevText = '', nextText = '';
        let currentProgress = 0, totalItems = 0;

        // Oblicz całkowitą liczbę elementów (wprowadzenia + rozdziały)
        daneKursu.moduly.forEach(modul => {
            totalItems += 1; // wprowadzenie modułu
            totalItems += modul.rozdzialy.length; // rozdziały
        });

        // Oblicz obecną pozycję w kursie
        for (let i = 0; i < currentModuleIndex; i++) {
            currentProgress += 1; // wprowadzenie modułu
            currentProgress += daneKursu.moduly[i].rozdzialy.length;
        }
        currentProgress += 1; // obecne wprowadzenie modułu
        if (currentChapterIndex >= 0) {
            currentProgress += currentChapterIndex;
        }

        // Znajdź poprzedni element
        if (currentChapterIndex === -1) {
            // Jesteśmy we wprowadzeniu modułu
            if (currentModuleIndex > 0) {
                const prevMod = daneKursu.moduly[currentModuleIndex - 1];
                if (prevMod.rozdzialy.length > 0) {
                    prevModule = currentModuleIndex - 1;
                    prevChapter = prevMod.rozdzialy.length - 1;
                    prevText = prevMod.rozdzialy[prevChapter].tytul;
                } else {
                    prevModule = currentModuleIndex - 1;
                    prevChapter = -1;
                    prevText = prevMod.tytul;
                }
            }
        } else {
            // Jesteśmy w rozdziale
            if (currentChapterIndex > 0) {
                prevModule = currentModuleIndex;
                prevChapter = currentChapterIndex - 1;
                prevText = currentModule.rozdzialy[prevChapter].tytul;
            } else {
                prevModule = currentModuleIndex;
                prevChapter = -1;
                prevText = currentModule.tytul;
            }
        }

        // Znajdź następny element
        if (currentChapterIndex === -1) {
            // Jesteśmy we wprowadzeniu modułu
            if (currentModule.rozdzialy.length > 0) {
                nextModule = currentModuleIndex;
                nextChapter = 0;
                nextText = currentModule.rozdzialy[0].tytul;
            } else if (currentModuleIndex < totalModules - 1) {
                nextModule = currentModuleIndex + 1;
                nextChapter = -1;
                nextText = daneKursu.moduly[nextModule].tytul;
            }
        } else {
            // Jesteśmy w rozdziale
            if (currentChapterIndex < totalChapters - 1) {
                nextModule = currentModuleIndex;
                nextChapter = currentChapterIndex + 1;
                nextText = currentModule.rozdzialy[nextChapter].tytul;
            } else if (currentModuleIndex < totalModules - 1) {
                nextModule = currentModuleIndex + 1;
                nextChapter = -1;
                nextText = daneKursu.moduly[nextModule].tytul;
            }
        }

        const progressPercentage = Math.round((currentProgress / totalItems) * 100);

        return `
            <div class="navigation-buttons">
                <button class="nav-btn prev ${prevModule === null ? 'disabled' : ''}"
                        data-module="${prevModule}"
                        data-chapter="${prevChapter}"
                        ${prevModule === null ? 'disabled' : ''}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M15 18l-6-6 6-6"/>
                    </svg>
                    <span>${prevModule !== null ? 'Wstecz' : 'Początek'}</span>
                </button>

                <div class="navigation-progress">
                    <div class="progress-text">Postęp kursu: ${progressPercentage}%</div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${progressPercentage}%"></div>
                    </div>
                </div>

                <button class="nav-btn next ${nextModule === null ? 'disabled' : ''}"
                        data-module="${nextModule}"
                        data-chapter="${nextChapter}"
                        ${nextModule === null ? 'disabled' : ''}>
                    <span>${nextModule !== null ? 'Dalej' : 'Koniec'}</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 18l6-6-6-6"/>
                    </svg>
                </button>
            </div>
        `;
    }

    // Funkcja do obsługi przycisków nawigacyjnych
    function attachNavigationListeners() {
        const prevBtn = document.querySelector('.nav-btn.prev');
        const nextBtn = document.querySelector('.nav-btn.next');

        if (prevBtn && !prevBtn.disabled) {
            prevBtn.addEventListener('click', () => {
                // Mark current chapter as completed before navigating
                if (currentChapterIndex !== null) {
                    completeChapter(currentModuleIndex, currentChapterIndex);
                }

                const moduleIndex = parseInt(prevBtn.dataset.module);
                const chapterIndex = parseInt(prevBtn.dataset.chapter);

                if (chapterIndex === -1) {
                    wyswietlWprowadzenieModulu(moduleIndex);
                } else {
                    wyswietlRozdzial(moduleIndex, chapterIndex);
                }
            });
        }

        if (nextBtn && !nextBtn.disabled) {
            nextBtn.addEventListener('click', () => {
                // Mark current chapter as completed before navigating
                if (currentChapterIndex !== null) {
                    completeChapter(currentModuleIndex, currentChapterIndex);

                    // Check if this was the last chapter of the current module
                    const currentModule = daneKursu.moduly[currentModuleIndex];
                    if (currentModule && currentChapterIndex === currentModule.rozdzialy.length - 1) {
                        completeModule(currentModuleIndex);
                    }
                }

                const moduleIndex = parseInt(nextBtn.dataset.module);
                const chapterIndex = parseInt(nextBtn.dataset.chapter);

                if (chapterIndex === -1) {
                    wyswietlWprowadzenieModulu(moduleIndex);
                } else {
                    wyswietlRozdzial(moduleIndex, chapterIndex);
                }
            });
        }
    }

    // ===== READING TIME FUNCTIONALITY =====

    // Funkcja do obliczania czasu czytania na podstawie tekstu
    function calculateReadingTime(text) {
        if (!text) return 0;

        // Usuń HTML tagi i policz słowa
        const plainText = text.replace(/<[^>]*>/g, ' ');
        const words = plainText.trim().split(/\s+/).length;

        // Standardowe tempo czytania: ~200 słów na minutę
        const wordsPerMinute = 200;
        const minutes = Math.ceil(words / wordsPerMinute);

        return Math.max(1, minutes); // Minimum 1 minuta
    }

    // Funkcja do formatowania czasu czytania
    function formatReadingTime(minutes) {
        if (minutes === 1) {
            return '~1 min';
        } else if (minutes < 60) {
            return `~${minutes} min`;
        } else {
            const hours = Math.floor(minutes / 60);
            const remainingMinutes = minutes % 60;
            if (remainingMinutes === 0) {
                return `~${hours}h`;
            }
            return `~${hours}h ${remainingMinutes}min`;
        }
    }

    // Funkcja do obliczania łącznego czasu czytania dla modułu
    function calculateModuleReadingTime(modul) {
        let totalMinutes = 0;

        // Dodaj czas dla wprowadzenia modułu
        if (modul.wprowadzenie) {
            totalMinutes += calculateReadingTime(modul.wprowadzenie);
        }

        // Dodaj czas dla wszystkich rozdziałów
        modul.rozdzialy.forEach(rozdzial => {
            totalMinutes += calculateReadingTime(rozdzial.tresc);
        });

        return totalMinutes;
    }

    // Funkcja do dodawania wskaźnika całkowitego czasu kursu
    function addCourseTimeIndicator() {
        // Oblicz łączny czas dla całego kursu
        let totalCourseTime = 0;
        daneKursu.moduly.forEach(modul => {
            totalCourseTime += calculateModuleReadingTime(modul);
        });

        const courseTimeFormatted = formatReadingTime(totalCourseTime);

        // Znajdź element tytułu kursu i dodaj wskaźnik czasu
        const courseTitle = document.getElementById('tytul-kursu');
        if (courseTitle) {
            // Dodaj kontener dla czasu kursu jeśli nie istnieje
            let timeIndicator = document.querySelector('.course-time-indicator');
            if (!timeIndicator) {
                timeIndicator = document.createElement('div');
                timeIndicator.className = 'course-time-indicator';
                courseTitle.parentNode.insertBefore(timeIndicator, courseTitle.nextSibling);
            }

            timeIndicator.innerHTML = `
                <div class="course-stats">
                    <div class="course-stat">
                        <span class="stat-icon">⏱️</span>
                        <span class="stat-text">Łączny czas: ${courseTimeFormatted}</span>
                    </div>
                    <div class="course-stat">
                        <span class="stat-icon">📚</span>
                        <span class="stat-text">${daneKursu.moduly.length} modułów</span>
                    </div>
                </div>
            `;
        }
    }

    // ===== BOOKMARKS AND NOTES FUNCTIONALITY =====

    let userBookmarks = new Set();
    let userNotes = {};

    // Load bookmarks and notes from localStorage
    function loadBookmarksAndNotes() {
        const savedBookmarks = localStorage.getItem('userBookmarks');
        const savedNotes = localStorage.getItem('userNotes');

        if (savedBookmarks) {
            try {
                userBookmarks = new Set(JSON.parse(savedBookmarks));
            } catch (error) {
                console.error('Error loading bookmarks:', error);
                userBookmarks = new Set();
            }
        }

        if (savedNotes) {
            try {
                userNotes = JSON.parse(savedNotes);
            } catch (error) {
                console.error('Error loading notes:', error);
                userNotes = {};
            }
        }
    }

    // Save bookmarks and notes to localStorage
    function saveBookmarksAndNotes() {
        localStorage.setItem('userBookmarks', JSON.stringify([...userBookmarks]));
        localStorage.setItem('userNotes', JSON.stringify(userNotes));
    }

    // Generate unique key for bookmark/note
    function generateContentKey(moduleIndex, chapterIndex = null) {
        if (chapterIndex !== null) {
            return `module_${moduleIndex}_chapter_${chapterIndex}`;
        }
        return `module_${moduleIndex}_intro`;
    }

    // Add bookmark button to content
    function addBookmarkButton(moduleIndex, chapterIndex = null) {
        const contentKey = generateContentKey(moduleIndex, chapterIndex);
        const isBookmarked = userBookmarks.has(contentKey);

        return `
            <button class="bookmark-btn ${isBookmarked ? 'bookmarked' : ''}"
                    data-module="${moduleIndex}"
                    data-chapter="${chapterIndex}"
                    data-key="${contentKey}"
                    title="${isBookmarked ? 'Usuń z zakładek' : 'Dodaj do zakładek'}">
                ${isBookmarked ? '⭐' : '☆'}
            </button>
        `;
    }

    // Add notes section to content
    function addNotesSection(moduleIndex, chapterIndex = null) {
        const contentKey = generateContentKey(moduleIndex, chapterIndex);
        const existingNote = userNotes[contentKey] || '';
        const moduleName = daneKursu.moduly[moduleIndex].tytul;
        const chapterName = chapterIndex !== null ?
            daneKursu.moduly[moduleIndex].rozdzialy[chapterIndex].tytul :
            'Wprowadzenie';

        return `
            <div class="notes-section">
                <div class="notes-header">
                    <h3 class="notes-title">📝 Moje notatki</h3>
                </div>
                <textarea
                    class="notes-textarea"
                    placeholder="Zapisz tutaj swoje przemyślenia, pytania lub kluczowe wnioski z tego rozdziału..."
                    data-key="${contentKey}"
                >${existingNote}</textarea>
                <div class="notes-info">
                    💡 Notatki są automatycznie zapisywane • ${moduleName} → ${chapterName}
                </div>
            </div>
        `;
    }

    // Toggle bookmark
    function toggleBookmark(contentKey, moduleIndex, chapterIndex = null) {
        if (userBookmarks.has(contentKey)) {
            userBookmarks.delete(contentKey);
        } else {
            userBookmarks.add(contentKey);
        }

        saveBookmarksAndNotes();
        updateBookmarkButton(contentKey);
        updateBookmarksPanel();
        showBookmarkNotification(userBookmarks.has(contentKey));
    }

    // Update bookmark button appearance
    function updateBookmarkButton(contentKey) {
        const button = document.querySelector(`[data-key="${contentKey}"].bookmark-btn`);
        if (button) {
            const isBookmarked = userBookmarks.has(contentKey);
            button.classList.toggle('bookmarked', isBookmarked);
            button.innerHTML = isBookmarked ? '⭐' : '☆';
            button.title = isBookmarked ? 'Usuń z zakładek' : 'Dodaj do zakładek';
        }
    }

    // Show bookmark notification
    function showBookmarkNotification(added) {
        const message = added ? '⭐ Dodano do zakładek' : '☆ Usunięto z zakładek';
        const color = added ? 'var(--accent-secondary)' : 'var(--text-secondary)';

        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${color};
            color: white;
            padding: 8px 16px;
            border-radius: 8px;
            font-size: 0.875rem;
            font-weight: 500;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => notification.style.opacity = '1', 10);
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }

    // Update bookmarks panel
    function updateBookmarksPanel() {
        const bookmarksList = document.getElementById('bookmarks-list');
        const bookmarksEmpty = document.querySelector('.bookmarks-empty');
        const bookmarksCount = document.getElementById('bookmarks-count');

        if (!bookmarksList) return;

        // Update count
        bookmarksCount.textContent = userBookmarks.size;

        // Clear existing bookmarks
        bookmarksList.innerHTML = '';

        if (userBookmarks.size === 0) {
            bookmarksEmpty.style.display = 'block';
            return;
        }

        bookmarksEmpty.style.display = 'none';

        // Add bookmarks to list
        [...userBookmarks].forEach(contentKey => {
            const [, moduleIndex, , chapterIndex] = contentKey.split('_');
            const moduleIndexInt = parseInt(moduleIndex);
            const chapterIndexInt = chapterIndex === 'intro' ? null : parseInt(chapterIndex);

            const module = daneKursu.moduly[moduleIndexInt];
            if (!module) return;

            const isChapter = chapterIndexInt !== null;
            const title = isChapter ? module.rozdzialy[chapterIndexInt]?.tytul : 'Wprowadzenie';
            const moduleTitle = module.tytul;

            const li = document.createElement('li');
            li.className = 'bookmark-item';
            li.innerHTML = `
                <div class="bookmark-link" data-module="${moduleIndexInt}" data-chapter="${chapterIndexInt}">
                    <span class="bookmark-icon">🔖</span>
                    <div class="bookmark-content">
                        <p class="bookmark-title">${title}</p>
                        <p class="bookmark-module">${moduleTitle}</p>
                    </div>
                    <div class="bookmark-actions">
                        <button class="bookmark-remove" data-key="${contentKey}" title="Usuń zakładkę">
                            ×
                        </button>
                    </div>
                </div>
            `;

            bookmarksList.appendChild(li);
        });
    }

    // Initialize bookmarks panel
    function initializeBookmarksPanel() {
        loadBookmarksAndNotes();
        updateBookmarksPanel();

        // Toggle bookmarks panel
        const bookmarksToggle = document.getElementById('bookmarks-toggle');
        const bookmarksContent = document.getElementById('bookmarks-content');

        if (bookmarksToggle && bookmarksContent) {
            bookmarksToggle.addEventListener('click', () => {
                const isExpanded = bookmarksContent.classList.contains('expanded');
                bookmarksContent.classList.toggle('expanded', !isExpanded);
                bookmarksToggle.classList.toggle('active', !isExpanded);
            });
        }

        // Handle bookmark clicks and remove buttons
        document.addEventListener('click', (e) => {
            // Navigate to bookmark
            if (e.target.closest('.bookmark-link')) {
                const link = e.target.closest('.bookmark-link');
                const moduleIndex = parseInt(link.dataset.module);
                const chapterIndex = link.dataset.chapter === 'null' ? null : parseInt(link.dataset.chapter);

                if (chapterIndex !== null) {
                    wyswietlRozdzial(moduleIndex, chapterIndex);
                } else {
                    wyswietlWprowadzenieModulu(moduleIndex);
                }
            }

            // Remove bookmark
            if (e.target.classList.contains('bookmark-remove')) {
                const contentKey = e.target.dataset.key;
                userBookmarks.delete(contentKey);
                saveBookmarksAndNotes();
                updateBookmarksPanel();
                updateBookmarkButton(contentKey);
                showBookmarkNotification(false);
            }

            // Toggle bookmark
            if (e.target.classList.contains('bookmark-btn')) {
                const contentKey = e.target.dataset.key;
                const moduleIndex = parseInt(e.target.dataset.module);
                const chapterIndex = e.target.dataset.chapter === 'null' ? null : parseInt(e.target.dataset.chapter);
                toggleBookmark(contentKey, moduleIndex, chapterIndex);
            }
        });

        // Handle notes auto-save
        document.addEventListener('input', (e) => {
            if (e.target.classList.contains('notes-textarea')) {
                const contentKey = e.target.dataset.key;
                const noteText = e.target.value.trim();

                if (noteText) {
                    userNotes[contentKey] = noteText;
                } else {
                    delete userNotes[contentKey];
                }

                // Debounce save
                clearTimeout(window.notesSaveTimeout);
                window.notesSaveTimeout = setTimeout(() => {
                    saveBookmarksAndNotes();
                }, 1000);
            }
        });
    }

    // ===== DARK MODE FUNCTIONALITY =====

    // Load theme preference
    function loadTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeButton(savedTheme);
    }

    // Toggle theme
    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeButton(newTheme);

        // Show theme change notification
        showThemeNotification(newTheme);
    }

    // Update theme button text and icons
    function updateThemeButton(theme) {
        const themeBtn = document.getElementById('theme-toggle-btn');
        if (themeBtn) {
            const themeText = themeBtn.querySelector('.theme-text');
            if (theme === 'dark') {
                themeText.textContent = 'Tryb';
            } else {
                themeText.textContent = 'Tryb ciemny';
            }
        }
    }

    // Show theme change notification
    function showThemeNotification(theme) {
        const message = theme === 'dark' ? '🌙 Przełączono na tryb ciemny' : '☀️ Przełączono na tryb jasny';
        const notification = document.createElement('div');

        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--accent-primary);
            color: var(--bg-primary);
            padding: 12px 20px;
            border-radius: 12px;
            font-size: 0.9rem;
            font-weight: 500;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
            box-shadow: 0 8px 24px var(--shadow-heavy);
            backdrop-filter: blur(10px);
        `;

        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => notification.style.opacity = '1', 10);
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 2500);
    }

    // Initialize theme toggle
    function initializeThemeToggle() {
        loadTheme();

        const themeBtn = document.getElementById('theme-toggle-btn');
        if (themeBtn) {
            themeBtn.addEventListener('click', toggleTheme);
        }
    }

    // ===== KEYBOARD SHORTCUTS FUNCTIONALITY =====

    let currentModuleIndex = 0;
    let currentChapterIndex = null; // null means intro page
    let isShortcutsHelpVisible = false;

    // ===== MOBILE GESTURES FUNCTIONALITY =====

    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;
    let isMobile = false;

    // Detect mobile device
    function detectMobile() {
        return window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    }

    // Initialize touch gestures
    function initializeTouchGestures() {
        isMobile = detectMobile();

        if (isMobile) {
            // Add mobile-specific styles
            document.body.classList.add('mobile-device');

            // Touch event listeners for main content area
            const contentArea = document.querySelector('.content');
            if (contentArea) {
                contentArea.addEventListener('touchstart', handleTouchStart, { passive: true });
                contentArea.addEventListener('touchend', handleTouchEnd, { passive: true });
            }

            // Initialize mobile sidebar toggle
            initializeMobileSidebar();
        }

        // Update on resize
        window.addEventListener('resize', () => {
            const wasMobile = isMobile;
            isMobile = detectMobile();

            if (isMobile !== wasMobile) {
                if (isMobile) {
                    document.body.classList.add('mobile-device');
                    initializeMobileSidebar();
                } else {
                    document.body.classList.remove('mobile-device');
                    closeMobileSidebar();
                }
            }
        });
    }

    // Handle touch start
    function handleTouchStart(e) {
        if (e.touches.length === 1) {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        }
    }

    // Handle touch end and detect swipe
    function handleTouchEnd(e) {
        if (e.changedTouches.length === 1) {
            touchEndX = e.changedTouches[0].clientX;
            touchEndY = e.changedTouches[0].clientY;

            handleSwipeGesture();
        }
    }

    // Process swipe gesture
    function handleSwipeGesture() {
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        const minSwipeDistance = 50;

        // Make sure it's a horizontal swipe (not vertical scroll)
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
            if (deltaX > 0) {
                // Swipe right - previous chapter
                navigateToPrevious();
                showSwipeNotification('⬅️ Poprzedni');
            } else {
                // Swipe left - next chapter
                navigateToNext();
                showSwipeNotification('➡️ Następny');
            }
        }
    }

    // Show swipe notification
    function showSwipeNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            bottom: 100px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--accent-primary);
            color: var(--bg-primary);
            padding: 12px 24px;
            border-radius: 25px;
            font-size: 0.9rem;
            font-weight: 600;
            z-index: 10000;
            opacity: 0;
            transition: all 0.3s ease;
            box-shadow: 0 8px 24px var(--shadow-heavy);
            pointer-events: none;
        `;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => notification.style.opacity = '1', 10);
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 1500);
    }

    // Initialize mobile sidebar
    function initializeMobileSidebar() {
        if (!isMobile) return;

        // Add mobile menu button if it doesn't exist
        let mobileMenuBtn = document.getElementById('mobile-menu-btn');
        if (!mobileMenuBtn) {
            mobileMenuBtn = document.createElement('button');
            mobileMenuBtn.id = 'mobile-menu-btn';
            mobileMenuBtn.className = 'mobile-menu-btn';
            mobileMenuBtn.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
            `;

            // Insert at the beginning of main course container
            const mainCourse = document.getElementById('main-course');
            if (mainCourse) {
                mainCourse.insertBefore(mobileMenuBtn, mainCourse.firstChild);
            }
        }

        // Add event listener for mobile menu
        mobileMenuBtn.addEventListener('click', toggleMobileSidebar);

        // Add overlay for closing sidebar
        let overlay = document.getElementById('mobile-sidebar-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'mobile-sidebar-overlay';
            overlay.className = 'mobile-sidebar-overlay';
            document.body.appendChild(overlay);
            overlay.addEventListener('click', closeMobileSidebar);
        }
    }

    // Toggle mobile sidebar
    function toggleMobileSidebar() {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.getElementById('mobile-sidebar-overlay');

        if (sidebar && overlay) {
            const isOpen = sidebar.classList.contains('mobile-open');

            if (isOpen) {
                closeMobileSidebar();
            } else {
                sidebar.classList.add('mobile-open');
                overlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        }
    }

    // Close mobile sidebar
    function closeMobileSidebar() {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.getElementById('mobile-sidebar-overlay');

        if (sidebar) {
            sidebar.classList.remove('mobile-open');
        }
        if (overlay) {
            overlay.classList.remove('active');
        }
        document.body.style.overflow = '';
    }

    // Initialize keyboard shortcuts
    function initializeKeyboardShortcuts() {
        document.addEventListener('keydown', handleKeyboardShortcut);
    }

    // Handle keyboard shortcuts
    function handleKeyboardShortcut(e) {
        // Don't trigger shortcuts when user is typing in input fields
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.contentEditable === 'true') {
            return;
        }

        // Don't trigger if modifier keys are pressed (except for specific combinations)
        if (e.ctrlKey || e.metaKey || e.altKey) {
            return;
        }

        const key = e.key.toLowerCase();
        let handled = true;

        switch (key) {
            case 'arrowleft':
            case 'a':
                e.preventDefault();
                navigateToPrevious();
                break;
            case 'arrowright':
            case 'd':
                e.preventDefault();
                navigateToNext();
                break;
            case 'arrowup':
            case 'w':
                e.preventDefault();
                navigateToPreviousModule();
                break;
            case 'arrowdown':
            case 's':
                e.preventDefault();
                navigateToNextModule();
                break;
            case 'h':
                e.preventDefault();
                returnToWelcomePage();
                break;
            case 'b':
                e.preventDefault();
                toggleCurrentBookmark();
                break;
            case 't':
                e.preventDefault();
                toggleTheme();
                break;
            case '?':
                e.preventDefault();
                toggleShortcutsHelp();
                break;
            case 'escape':
                e.preventDefault();
                handleEscape();
                break;
            case 'enter':
                // Special case for intro page
                if (document.getElementById('intro-page') && document.getElementById('intro-page').style.display !== 'none') {
                    const startBtn = document.getElementById('start-course-btn');
                    if (startBtn) {
                        e.preventDefault();
                        startBtn.click();
                    }
                }
                handled = false; // Don't show notification for Enter
                break;
            default:
                handled = false;
        }

        if (handled) {
            showKeyboardNotification(key);
        }
    }

    // Navigation functions
    function navigateToPrevious() {
        if (!daneKursu || !daneKursu.moduly) return;

        // Mark current chapter as completed before navigating
        if (currentChapterIndex !== null) {
            completeChapter(currentModuleIndex, currentChapterIndex);
        }

        if (currentChapterIndex === null) {
            // On module intro, go to previous module
            if (currentModuleIndex > 0) {
                const prevModule = currentModuleIndex - 1;
                const lastChapterIndex = daneKursu.moduly[prevModule].rozdzialy.length - 1;
                wyswietlRozdzial(prevModule, lastChapterIndex);
            }
        } else if (currentChapterIndex === 0) {
            // On first chapter, go to module intro
            wyswietlWprowadzenieModulu(currentModuleIndex);
        } else {
            // Go to previous chapter
            wyswietlRozdzial(currentModuleIndex, currentChapterIndex - 1);
        }
    }

    function navigateToNext() {
        if (!daneKursu || !daneKursu.moduly) return;

        const currentModule = daneKursu.moduly[currentModuleIndex];
        if (!currentModule) return;

        // Mark current chapter as completed before navigating
        if (currentChapterIndex !== null) {
            completeChapter(currentModuleIndex, currentChapterIndex);

            // Check if this was the last chapter of the module
            if (currentChapterIndex === currentModule.rozdzialy.length - 1) {
                completeModule(currentModuleIndex);
            }
        }

        if (currentChapterIndex === null) {
            // On module intro, go to first chapter
            if (currentModule.rozdzialy.length > 0) {
                wyswietlRozdzial(currentModuleIndex, 0);
            }
        } else if (currentChapterIndex < currentModule.rozdzialy.length - 1) {
            // Go to next chapter in same module
            wyswietlRozdzial(currentModuleIndex, currentChapterIndex + 1);
        } else {
            // Last chapter, go to next module intro
            if (currentModuleIndex < daneKursu.moduly.length - 1) {
                wyswietlWprowadzenieModulu(currentModuleIndex + 1);
            }
        }
    }

    function navigateToPreviousModule() {
        if (!daneKursu || !daneKursu.moduly) return;

        if (currentModuleIndex > 0) {
            wyswietlWprowadzenieModulu(currentModuleIndex - 1);
        }
    }

    function navigateToNextModule() {
        if (!daneKursu || !daneKursu.moduly) return;

        if (currentModuleIndex < daneKursu.moduly.length - 1) {
            wyswietlWprowadzenieModulu(currentModuleIndex + 1);
        }
    }

    function toggleCurrentBookmark() {
        if (!daneKursu) return;

        const contentKey = generateContentKey(currentModuleIndex, currentChapterIndex);
        const moduleIndex = currentModuleIndex;
        const chapterIndex = currentChapterIndex;

        toggleBookmark(contentKey, moduleIndex, chapterIndex);
    }

    function handleEscape() {
        // Close shortcuts help if open
        if (isShortcutsHelpVisible) {
            toggleShortcutsHelp();
            return;
        }

        // Close bookmarks panel if expanded
        const bookmarksContent = document.getElementById('bookmarks-content');
        if (bookmarksContent && bookmarksContent.classList.contains('expanded')) {
            bookmarksContent.classList.remove('expanded');
            document.getElementById('bookmarks-toggle').classList.remove('active');
        }
    }

    // Show keyboard shortcut notification
    function showKeyboardNotification(key) {
        const shortcuts = {
            'arrowleft': '⏪ Poprzedni',
            'a': '⏪ Poprzedni',
            'arrowright': '⏩ Następny',
            'd': '⏩ Następny',
            'arrowup': '⏫ Poprzedni moduł',
            'w': '⏫ Poprzedni moduł',
            'arrowdown': '⏬ Następny moduł',
            's': '⏬ Następny moduł',
            'h': '🏠 Strona główna',
            'b': '🔖 Zakładka',
            't': '🌙 Tryb ciemny',
            '?': '❓ Pomoc',
            'escape': '⎋ Zamknij'
        };

        const message = shortcuts[key];
        if (!message) return;

        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: var(--accent-primary);
            color: var(--bg-primary);
            padding: 8px 16px;
            border-radius: 8px;
            font-size: 0.875rem;
            font-weight: 500;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
            box-shadow: 0 4px 12px var(--shadow-heavy);
        `;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => notification.style.opacity = '1', 10);
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 1500);
    }

    // Toggle shortcuts help modal
    function toggleShortcutsHelp() {
        if (isShortcutsHelpVisible) {
            hideShortcutsHelp();
        } else {
            showShortcutsHelp();
        }
    }

    function showShortcutsHelp() {
        const modal = document.createElement('div');
        modal.id = 'shortcuts-help-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

        const content = document.createElement('div');
        content.style.cssText = `
            background: var(--bg-primary);
            border-radius: 16px;
            padding: 2rem;
            max-width: 500px;
            width: 90%;
            box-shadow: 0 20px 60px var(--shadow-heavy);
            border: 1px solid var(--border-light);
        `;

        content.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem;">
                <h2 style="color: var(--text-primary); margin: 0; font-size: 1.5rem;">⌨️ Skróty klawiaturowe</h2>
                <button id="close-shortcuts" style="background: none; border: none; color: var(--text-secondary); font-size: 1.5rem; cursor: pointer;">×</button>
            </div>
            <div style="display: grid; gap: 0.75rem; color: var(--text-primary);">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span><strong>← / A</strong></span>
                    <span style="color: var(--text-secondary);">Poprzedni rozdział</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span><strong>→ / D</strong></span>
                    <span style="color: var(--text-secondary);">Następny rozdział</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span><strong>↑ / W</strong></span>
                    <span style="color: var(--text-secondary);">Poprzedni moduł</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span><strong>↓ / S</strong></span>
                    <span style="color: var(--text-secondary);">Następny moduł</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span><strong>H</strong></span>
                    <span style="color: var(--text-secondary);">Powrót do strony głównej</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span><strong>B</strong></span>
                    <span style="color: var(--text-secondary);">Dodaj/usuń zakładkę</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span><strong>T</strong></span>
                    <span style="color: var(--text-secondary);">Przełącz tryb ciemny</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span><strong>?</strong></span>
                    <span style="color: var(--text-secondary);">Pokaż tę pomoc</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span><strong>Ctrl+F / Cmd+F</strong></span>
                    <span style="color: var(--text-secondary);">Wyszukaj w kursie</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span><strong>Esc</strong></span>
                    <span style="color: var(--text-secondary);">Zamknij panele</span>
                </div>
            </div>
            ${isMobile ? `
            <div style="margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid var(--border-light);">
                <h3 style="color: var(--text-primary); margin: 0 0 0.75rem 0; font-size: 1.2rem;">📱 Gesty dotykowe</h3>
                <div style="display: grid; gap: 0.5rem; color: var(--text-primary);">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span><strong>Przeciągnij w lewo ←</strong></span>
                        <span style="color: var(--text-secondary);">Następny rozdział</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span><strong>Przeciągnij w prawo →</strong></span>
                        <span style="color: var(--text-secondary);">Poprzedni rozdział</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span><strong>Dotknij menu ☰</strong></span>
                        <span style="color: var(--text-secondary);">Otwórz/zamknij spis treści</span>
                    </div>
                </div>
            </div>
            ` : ''}
            <div style="margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid var(--border-light); text-align: center;">
                <small style="color: var(--text-muted);">Skróty nie działają w polach tekstowych</small>
            </div>
        `;

        modal.appendChild(content);
        document.body.appendChild(modal);

        // Show modal
        setTimeout(() => modal.style.opacity = '1', 10);
        isShortcutsHelpVisible = true;

        // Close handlers
        document.getElementById('close-shortcuts').addEventListener('click', hideShortcutsHelp);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) hideShortcutsHelp();
        });
    }

    function hideShortcutsHelp() {
        const modal = document.getElementById('shortcuts-help-modal');
        if (modal) {
            modal.style.opacity = '0';
            setTimeout(() => modal.remove(), 300);
        }
        isShortcutsHelpVisible = false;
    }

    // Update current position tracking
    function updateCurrentPosition(moduleIndex, chapterIndex = null) {
        currentModuleIndex = moduleIndex;
        currentChapterIndex = chapterIndex;
    }

    // ===== PROGRESS & ACHIEVEMENTS SYSTEM =====

    let userProgress = {
        completedChapters: new Set(),
        completedModules: new Set(),
        totalXP: 0,
        badges: new Set(),
        currentStreak: 0,
        lastStudyDate: null,
        studyDates: new Set(),
        weeklyGoal: 3, // sessions per week
        currentWeekSessions: 0
    };

    // Load user progress
    function loadUserProgress() {
        const saved = localStorage.getItem('userProgress');
        if (saved) {
            const data = JSON.parse(saved);
            userProgress.completedChapters = new Set(data.completedChapters || []);
            userProgress.completedModules = new Set(data.completedModules || []);
            userProgress.totalXP = data.totalXP || 0;
            userProgress.badges = new Set(data.badges || []);
            userProgress.currentStreak = data.currentStreak || 0;
            userProgress.lastStudyDate = data.lastStudyDate;
            userProgress.studyDates = new Set(data.studyDates || []);
            userProgress.weeklyGoal = data.weeklyGoal || 3;
            userProgress.currentWeekSessions = data.currentWeekSessions || 0;
        }
        updateStreakAndGoals();
    }

    // Save user progress
    function saveUserProgress() {
        const data = {
            completedChapters: [...userProgress.completedChapters],
            completedModules: [...userProgress.completedModules],
            totalXP: userProgress.totalXP,
            badges: [...userProgress.badges],
            currentStreak: userProgress.currentStreak,
            lastStudyDate: userProgress.lastStudyDate,
            studyDates: [...userProgress.studyDates],
            weeklyGoal: userProgress.weeklyGoal,
            currentWeekSessions: userProgress.currentWeekSessions
        };
        localStorage.setItem('userProgress', JSON.stringify(data));
    }

    // Update streak and weekly goals
    function updateStreakAndGoals() {
        const today = new Date().toDateString();
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toDateString();

        // Check streak
        if (userProgress.lastStudyDate === yesterdayStr) {
            // Continue streak if studied yesterday
        } else if (userProgress.lastStudyDate !== today) {
            // Reset streak if gap > 1 day
            userProgress.currentStreak = 0;
        }

        // Update weekly sessions (reset on Monday)
        const weekStart = getWeekStart(new Date());
        const savedWeekStart = userProgress.weekStartDate;
        if (weekStart !== savedWeekStart) {
            userProgress.currentWeekSessions = 0;
            userProgress.weekStartDate = weekStart;
        }
    }

    // Get week start date (Monday)
    function getWeekStart(date) {
        const d = new Date(date);
        const day = d.getDay();
        const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday
        d.setDate(diff);
        return d.toDateString();
    }

    // Record study session
    function recordStudySession() {
        const today = new Date().toDateString();

        if (!userProgress.studyDates.has(today)) {
            userProgress.studyDates.add(today);
            userProgress.currentWeekSessions++;

            // Update streak
            if (userProgress.lastStudyDate) {
                const yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);
                if (userProgress.lastStudyDate === yesterday.toDateString() || userProgress.lastStudyDate === today) {
                    userProgress.currentStreak++;
                } else {
                    userProgress.currentStreak = 1;
                }
            } else {
                userProgress.currentStreak = 1;
            }

            userProgress.lastStudyDate = today;
            checkStreakBadges();
            checkWeeklyGoal();
            saveUserProgress();
        }
    }

    // Complete chapter and award XP
    function completeChapter(moduleIndex, chapterIndex) {
        const chapterKey = `${moduleIndex}_${chapterIndex}`;

        if (!userProgress.completedChapters.has(chapterKey)) {
            userProgress.completedChapters.add(chapterKey);

            // Award XP (10 points per chapter)
            const xpEarned = 10;
            userProgress.totalXP += xpEarned;

            recordStudySession();
            showXPNotification(xpEarned);
            checkChapterBadges();
            saveUserProgress();
            updateProgressDisplay();
        }
    }

    // Complete module and award bonus XP
    function completeModule(moduleIndex) {
        const moduleKey = moduleIndex.toString();

        if (!userProgress.completedModules.has(moduleKey)) {
            userProgress.completedModules.add(moduleKey);

            // Award bonus XP (50 points per module)
            const bonusXP = 50;
            userProgress.totalXP += bonusXP;

            showXPNotification(bonusXP, true);
            checkModuleBadges();
            saveUserProgress();
            updateProgressDisplay();
        }
    }

    // Badge checking functions
    function checkChapterBadges() {
        const chapterCount = userProgress.completedChapters.size;

        const chapterBadges = [
            { id: 'first_chapter', threshold: 1, name: '🎯 Pierwszy krok', desc: 'Ukończ pierwszy rozdział' },
            { id: 'chapter_5', threshold: 5, name: '📚 Czytelnik', desc: 'Ukończ 5 rozdziałów' },
            { id: 'chapter_10', threshold: 10, name: '🧠 Mądralik', desc: 'Ukończ 10 rozdziałów' },
            { id: 'chapter_25', threshold: 25, name: '🎓 Ekspert', desc: 'Ukończ 25 rozdziałów' }
        ];

        chapterBadges.forEach(badge => {
            if (chapterCount >= badge.threshold && !userProgress.badges.has(badge.id)) {
                awardBadge(badge);
            }
        });
    }

    function checkModuleBadges() {
        const moduleCount = userProgress.completedModules.size;

        const moduleBadges = [
            { id: 'first_module', threshold: 1, name: '🏆 Debiutant', desc: 'Ukończ pierwszy moduł' },
            { id: 'module_3', threshold: 3, name: '💪 Wytrwały', desc: 'Ukończ 3 moduły' },
            { id: 'module_5', threshold: 5, name: '🌟 Mistrz', desc: 'Ukończ 5 modułów' },
            { id: 'all_modules', threshold: 10, name: '👑 Legenda', desc: 'Ukończ wszystkie moduły' }
        ];

        moduleBadges.forEach(badge => {
            if (moduleCount >= badge.threshold && !userProgress.badges.has(badge.id)) {
                awardBadge(badge);
            }
        });
    }

    function checkStreakBadges() {
        const streak = userProgress.currentStreak;

        const streakBadges = [
            { id: 'streak_3', threshold: 3, name: '🔥 Na fali', desc: '3 dni nauki z rzędu' },
            { id: 'streak_7', threshold: 7, name: '⚡ Nieustępliwy', desc: '7 dni nauki z rzędu' },
            { id: 'streak_14', threshold: 14, name: '🚀 Maszyna do nauki', desc: '14 dni nauki z rzędu' },
            { id: 'streak_30', threshold: 30, name: '🎯 Mistrz dyscypliny', desc: '30 dni nauki z rzędu' }
        ];

        streakBadges.forEach(badge => {
            if (streak >= badge.threshold && !userProgress.badges.has(badge.id)) {
                awardBadge(badge);
            }
        });
    }

    function checkWeeklyGoal() {
        if (userProgress.currentWeekSessions >= userProgress.weeklyGoal) {
            const badge = { id: `weekly_${getWeekStart(new Date())}`, name: '📅 Cel tygodnia', desc: `Ukończ ${userProgress.weeklyGoal} sesji w tym tygodniu` };
            if (!userProgress.badges.has(badge.id)) {
                awardBadge(badge);
            }
        }
    }

    // Award badge with notification
    function awardBadge(badge) {
        userProgress.badges.add(badge.id);
        showBadgeNotification(badge);
        saveUserProgress();
    }

    // Show XP notification
    function showXPNotification(xp, isBonus = false) {
        const message = isBonus ? `🎉 +${xp} XP Bonus za moduł!` : `⭐ +${xp} XP`;
        const notification = document.createElement('div');

        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
            padding: 12px 24px;
            border-radius: 12px;
            font-size: 0.9rem;
            font-weight: 600;
            z-index: 10000;
            opacity: 0;
            transition: all 0.3s ease;
            box-shadow: 0 8px 24px rgba(16, 185, 129, 0.3);
        `;

        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => notification.style.opacity = '1', 10);
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }

    // Show badge notification
    function showBadgeNotification(badge) {
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

        const content = document.createElement('div');
        content.style.cssText = `
            background: var(--bg-primary);
            border-radius: 20px;
            padding: 3rem;
            text-align: center;
            max-width: 400px;
            width: 90%;
            box-shadow: 0 20px 60px var(--shadow-heavy);
            border: 1px solid var(--border-light);
            transform: scale(0.8);
            transition: transform 0.3s ease;
        `;

        content.innerHTML = `
            <div style="font-size: 4rem; margin-bottom: 1rem;">${badge.name.split(' ')[0]}</div>
            <h2 style="color: var(--text-primary); margin: 0 0 0.5rem 0; font-size: 1.5rem;">${badge.name.substring(2)}</h2>
            <p style="color: var(--text-secondary); margin: 0 0 2rem 0;">${badge.desc}</p>
            <button id="close-badge" style="
                background: var(--accent-primary);
                color: var(--bg-primary);
                border: none;
                padding: 12px 24px;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.2s ease;
            ">Świetnie! 🎉</button>
        `;

        modal.appendChild(content);
        document.body.appendChild(modal);

        // Show modal with animation
        setTimeout(() => {
            modal.style.opacity = '1';
            content.style.transform = 'scale(1)';
        }, 10);

        // Close handler
        document.getElementById('close-badge').addEventListener('click', () => {
            modal.style.opacity = '0';
            content.style.transform = 'scale(0.8)';
            setTimeout(() => modal.remove(), 300);
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.opacity = '0';
                content.style.transform = 'scale(0.8)';
                setTimeout(() => modal.remove(), 300);
            }
        });
    }

    // Calculate overall progress percentage
    function calculateOverallProgress() {
        if (!daneKursu || !daneKursu.moduly) return 0;

        const totalChapters = daneKursu.moduly.reduce((sum, module) => sum + module.rozdzialy.length, 0);
        const completedChapters = userProgress.completedChapters.size;

        return Math.round((completedChapters / totalChapters) * 100);
    }

    // Update progress display in UI
    function updateProgressDisplay() {
        updateProgressBar();
        updateXPDisplay();
        updateStreakDisplay();
        updateBadgesDisplay();
        updateModuleProgress();
    }

    function updateProgressBar() {
        const progressBar = document.getElementById('overall-progress-bar');
        const progressText = document.getElementById('overall-progress-text');

        if (progressBar && progressText) {
            const percentage = calculateOverallProgress();
            progressBar.style.width = `${percentage}%`;
            progressText.textContent = `${percentage}% ukończone`;
        }
    }

    function updateXPDisplay() {
        const xpDisplay = document.getElementById('xp-display');
        if (xpDisplay) {
            xpDisplay.textContent = `${userProgress.totalXP} XP`;
        }
    }

    function updateStreakDisplay() {
        const streakDisplay = document.getElementById('streak-display');
        if (streakDisplay) {
            streakDisplay.textContent = `${userProgress.currentStreak}`;
        }
    }

    function updateBadgesDisplay() {
        const badgesCount = document.getElementById('badges-count');
        if (badgesCount) {
            badgesCount.textContent = userProgress.badges.size;
        }
    }

    function updateModuleProgress() {
        if (!daneKursu) return;

        daneKursu.moduly.forEach((module, index) => {
            const moduleElement = document.querySelector(`[data-module="${index}"] .module-progress`);
            if (moduleElement) {
                const totalChapters = module.rozdzialy.length;
                const completedChapters = module.rozdzialy.filter((_, chapterIndex) =>
                    userProgress.completedChapters.has(`${index}_${chapterIndex}`)
                ).length;

                const percentage = Math.round((completedChapters / totalChapters) * 100);
                moduleElement.style.width = `${percentage}%`;
                moduleElement.setAttribute('data-progress', `${completedChapters}/${totalChapters}`);
            }
        });
    }

    // ===== SEARCH FUNCTIONALITY =====

    let searchHistory = JSON.parse(localStorage.getItem('searchHistory')) || [];
    let searchResults = [];

    // Initialize search functionality
    function initializeSearch() {
        const searchInput = document.getElementById('search-input');
        const searchClear = document.getElementById('search-clear');
        const searchClose = document.getElementById('search-close');
        const searchResults = document.getElementById('search-results');

        if (!searchInput) return;

        // Populate module filter
        populateModuleFilter();

        // Search input event listeners
        searchInput.addEventListener('input', debounce(handleSearchInput, 300));
        searchInput.addEventListener('focus', () => {
            if (searchInput.value.trim()) {
                searchResults.style.display = 'block';
            }
        });

        // Clear search
        if (searchClear) {
            searchClear.addEventListener('click', clearSearch);
        }

        // Close search results
        if (searchClose) {
            searchClose.addEventListener('click', () => {
                searchResults.style.display = 'none';
            });
        }

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Ctrl+F or Cmd+F to focus search (prevent default browser search)
            if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
                e.preventDefault();
                searchInput.focus();
                searchInput.select();
            }
            // Escape to close search
            if (e.key === 'Escape' && searchResults.style.display === 'block') {
                searchResults.style.display = 'none';
                searchInput.blur();
            }
        });

        // Click outside to close search results
        document.addEventListener('click', (e) => {
            if (!document.getElementById('search-panel').contains(e.target)) {
                searchResults.style.display = 'none';
            }
        });
    }

    // Populate module filter dropdown
    function populateModuleFilter() {
        const moduleFilter = document.getElementById('search-module-filter');
        if (!moduleFilter || !daneKursu) return;

        // Clear existing options (except "All modules")
        moduleFilter.innerHTML = '<option value="">Wszystkie moduły</option>';

        // Add module options
        daneKursu.moduly.forEach((modul, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = modul.tytul;
            moduleFilter.appendChild(option);
        });
    }

    // Handle search input with debouncing
    function handleSearchInput(e) {
        const query = e.target.value.trim();
        const searchClear = document.getElementById('search-clear');
        const searchResults = document.getElementById('search-results');

        // Show/hide clear button
        searchClear.style.display = query ? 'block' : 'none';

        if (query.length >= 2) {
            performSearch(query);
            searchResults.style.display = 'block';
        } else {
            searchResults.style.display = 'none';
        }
    }

    // Perform the actual search
    function performSearch(query) {
        if (!daneKursu) return;

        const moduleFilter = document.getElementById('search-module-filter');
        const selectedModule = moduleFilter ? moduleFilter.value : '';

        searchResults = [];
        const searchTerms = query.toLowerCase().split(' ').filter(term => term.length > 1);

        // Search through modules
        daneKursu.moduly.forEach((modul, moduleIndex) => {
            // Skip if module filter is active and doesn't match
            if (selectedModule && selectedModule !== moduleIndex.toString()) {
                return;
            }

            // Search in module introduction
            if (modul.wprowadzenie) {
                const score = calculateRelevanceScore(modul.wprowadzenie, searchTerms);
                if (score > 0) {
                    searchResults.push({
                        type: 'module_intro',
                        moduleIndex,
                        chapterIndex: null,
                        title: modul.tytul,
                        subtitle: 'Wprowadzenie',
                        content: modul.wprowadzenie,
                        score,
                        highlights: highlightMatches(modul.wprowadzenie, searchTerms)
                    });
                }
            }

            // Search in chapters
            modul.rozdzialy.forEach((rozdzial, chapterIndex) => {
                const titleScore = calculateRelevanceScore(rozdzial.tytul, searchTerms) * 2; // Title matches are more important
                const contentScore = calculateRelevanceScore(rozdzial.tresc, searchTerms);
                const totalScore = titleScore + contentScore;

                if (totalScore > 0) {
                    searchResults.push({
                        type: 'chapter',
                        moduleIndex,
                        chapterIndex,
                        title: rozdzial.tytul,
                        subtitle: modul.tytul,
                        content: rozdzial.tresc,
                        score: totalScore,
                        highlights: highlightMatches(rozdzial.tresc, searchTerms)
                    });
                }
            });
        });

        // Sort by relevance score
        searchResults.sort((a, b) => b.score - a.score);

        // Add to search history
        addToSearchHistory(query);

        // Display results
        displaySearchResults(query);
    }

    // Calculate relevance score based on term frequency and position
    function calculateRelevanceScore(text, searchTerms) {
        if (!text) return 0;

        const cleanText = stripHtml(text).toLowerCase();
        let score = 0;

        searchTerms.forEach(term => {
            const regex = new RegExp(term, 'gi');
            const matches = cleanText.match(regex);
            if (matches) {
                score += matches.length;

                // Bonus for matches at the beginning
                if (cleanText.indexOf(term) < 100) {
                    score += 0.5;
                }
            }
        });

        return score;
    }

    // Strip HTML tags for clean text search
    function stripHtml(html) {
        const temp = document.createElement('div');
        temp.innerHTML = html;
        return temp.textContent || temp.innerText || '';
    }

    // Highlight search terms in text
    function highlightMatches(text, searchTerms) {
        let highlighted = stripHtml(text);

        searchTerms.forEach(term => {
            const regex = new RegExp(`(${term})`, 'gi');
            highlighted = highlighted.replace(regex, '<mark>$1</mark>');
        });

        // Truncate to show relevant context
        const maxLength = 200;
        if (highlighted.length > maxLength) {
            // Try to find a good truncation point around the first highlight
            const markIndex = highlighted.indexOf('<mark>');
            if (markIndex > 0) {
                const start = Math.max(0, markIndex - 50);
                const end = Math.min(highlighted.length, start + maxLength);
                highlighted = '...' + highlighted.substring(start, end) + '...';
            } else {
                highlighted = highlighted.substring(0, maxLength) + '...';
            }
        }

        return highlighted;
    }

    // Display search results
    function displaySearchResults(query) {
        const resultsContainer = document.getElementById('search-results-list');
        const resultsCount = document.getElementById('search-results-count');

        if (!resultsContainer || !resultsCount) return;

        resultsCount.textContent = `${searchResults.length} ${searchResults.length === 1 ? 'wynik' : 'wyników'}`;

        if (searchResults.length === 0) {
            resultsContainer.innerHTML = `
                <div class="search-no-results">
                    <p>Nie znaleziono wyników dla: "<strong>${query}</strong>"</p>
                    <small>Spróbuj użyć innych słów kluczowych</small>
                </div>
            `;
            return;
        }

        resultsContainer.innerHTML = searchResults.map(result => `
            <div class="search-result-item" data-module="${result.moduleIndex}" data-chapter="${result.chapterIndex}">
                <div class="search-result-header">
                    <h4 class="search-result-title">${result.title}</h4>
                    <span class="search-result-subtitle">${result.subtitle}</span>
                </div>
                <div class="search-result-content">${result.highlights}</div>
                <div class="search-result-meta">
                    ${result.type === 'module_intro' ? 'Wprowadzenie do modułu' : 'Rozdział'}
                </div>
            </div>
        `).join('');

        // Add click handlers to search results
        resultsContainer.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const moduleIndex = parseInt(item.dataset.module);
                const chapterIndex = item.dataset.chapter === 'null' ? null : parseInt(item.dataset.chapter);

                // Hide search results
                document.getElementById('search-results').style.display = 'none';

                // Navigate to the result
                if (chapterIndex !== null) {
                    wyswietlRozdzial(moduleIndex, chapterIndex);
                } else {
                    wyswietlWprowadzenieModulu(moduleIndex);
                }

                // Highlight search terms in the content after navigation
                setTimeout(() => highlightSearchTermsInContent(query), 100);
            });
        });
    }

    // Highlight search terms in the current content
    function highlightSearchTermsInContent(query) {
        const content = document.getElementById('tresc-rozdzialu');
        if (!content) return;

        const searchTerms = query.toLowerCase().split(' ').filter(term => term.length > 1);

        // Remove existing highlights
        content.querySelectorAll('mark.search-highlight').forEach(mark => {
            mark.outerHTML = mark.innerHTML;
        });

        // Add new highlights
        const walker = document.createTreeWalker(
            content,
            NodeFilter.SHOW_TEXT,
            null,
            false
        );

        const textNodes = [];
        let node;
        while (node = walker.nextNode()) {
            textNodes.push(node);
        }

        textNodes.forEach(textNode => {
            let text = textNode.textContent;
            let modified = false;

            searchTerms.forEach(term => {
                const regex = new RegExp(`(${term})`, 'gi');
                if (regex.test(text)) {
                    text = text.replace(regex, '<mark class="search-highlight">$1</mark>');
                    modified = true;
                }
            });

            if (modified) {
                const wrapper = document.createElement('span');
                wrapper.innerHTML = text;
                textNode.parentNode.replaceChild(wrapper, textNode);
            }
        });

        // Scroll to first highlight
        const firstHighlight = content.querySelector('mark.search-highlight');
        if (firstHighlight) {
            firstHighlight.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    // Add search query to history
    function addToSearchHistory(query) {
        if (!searchHistory.includes(query)) {
            searchHistory.unshift(query);
            searchHistory = searchHistory.slice(0, 10); // Keep only last 10 searches
            localStorage.setItem('searchHistory', JSON.stringify(searchHistory));
        }
    }

    // Clear search
    function clearSearch() {
        const searchInput = document.getElementById('search-input');
        const searchClear = document.getElementById('search-clear');
        const searchResults = document.getElementById('search-results');

        searchInput.value = '';
        searchClear.style.display = 'none';
        searchResults.style.display = 'none';

        // Remove highlights from content
        document.querySelectorAll('mark.search-highlight').forEach(mark => {
            mark.outerHTML = mark.innerHTML;
        });
    }

    // Debounce function to limit search frequency
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // ===== REMINDERS SYSTEM =====

    let reminderSettings = {
        dailyReminder: false,
        dailyTime: '18:00',
        breakReminder: false,
        breakInterval: 30,
        completionReminder: true
    };

    let activeReminders = [];
    let studySessionStart = null;
    let breakReminderTimeout = null;
    let dailyReminderTimeout = null;

    // Initialize reminders system
    function initializeReminders() {
        loadReminderSettings();
        setupReminderPanel();
        checkDailyReminder();
        checkCompletionReminders();
        startStudySession();
    }

    // Load reminder settings from localStorage
    function loadReminderSettings() {
        const saved = localStorage.getItem('reminderSettings');
        if (saved) {
            reminderSettings = { ...reminderSettings, ...JSON.parse(saved) };
        }

        // Apply settings to UI
        document.getElementById('daily-reminder').checked = reminderSettings.dailyReminder;
        document.getElementById('daily-time').value = reminderSettings.dailyTime;
        document.getElementById('break-reminder').checked = reminderSettings.breakReminder;
        document.getElementById('break-interval').value = reminderSettings.breakInterval;
        document.getElementById('completion-reminder').checked = reminderSettings.completionReminder;
    }

    // Save reminder settings
    function saveReminderSettings() {
        localStorage.setItem('reminderSettings', JSON.stringify(reminderSettings));
    }

    // Setup reminder panel functionality
    function setupReminderPanel() {
        const reminderToggle = document.getElementById('reminders-toggle');
        const reminderContent = document.getElementById('reminders-content');

        if (reminderToggle && reminderContent) {
            reminderToggle.addEventListener('click', () => {
                const isExpanded = reminderContent.classList.contains('expanded');
                reminderContent.classList.toggle('expanded', !isExpanded);
                reminderToggle.classList.toggle('active', !isExpanded);
            });
        }

        // Setup setting change listeners
        document.getElementById('daily-reminder').addEventListener('change', (e) => {
            reminderSettings.dailyReminder = e.target.checked;
            saveReminderSettings();
            if (e.target.checked) {
                scheduleDailyReminder();
            } else {
                clearDailyReminder();
            }
            updateActiveReminders();
        });

        document.getElementById('daily-time').addEventListener('change', (e) => {
            reminderSettings.dailyTime = e.target.value;
            saveReminderSettings();
            if (reminderSettings.dailyReminder) {
                clearDailyReminder();
                scheduleDailyReminder();
            }
            updateActiveReminders();
        });

        document.getElementById('break-reminder').addEventListener('change', (e) => {
            reminderSettings.breakReminder = e.target.checked;
            saveReminderSettings();
            if (e.target.checked) {
                scheduleBreakReminder();
            } else {
                clearBreakReminder();
            }
            updateActiveReminders();
        });

        document.getElementById('break-interval').addEventListener('change', (e) => {
            reminderSettings.breakInterval = parseInt(e.target.value);
            saveReminderSettings();
            if (reminderSettings.breakReminder) {
                clearBreakReminder();
                scheduleBreakReminder();
            }
            updateActiveReminders();
        });

        document.getElementById('completion-reminder').addEventListener('change', (e) => {
            reminderSettings.completionReminder = e.target.checked;
            saveReminderSettings();
            updateActiveReminders();
        });

        updateActiveReminders();
    }

    // Start study session tracking
    function startStudySession() {
        studySessionStart = Date.now();

        if (reminderSettings.breakReminder) {
            scheduleBreakReminder();
        }
    }

    // Schedule daily reminder
    function scheduleDailyReminder() {
        const now = new Date();
        const [hours, minutes] = reminderSettings.dailyTime.split(':');
        const reminderTime = new Date();
        reminderTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);

        // If the time has passed today, schedule for tomorrow
        if (reminderTime <= now) {
            reminderTime.setDate(reminderTime.getDate() + 1);
        }

        const timeUntilReminder = reminderTime.getTime() - now.getTime();

        dailyReminderTimeout = setTimeout(() => {
            showDailyReminder();
            // Schedule next day
            scheduleDailyReminder();
        }, timeUntilReminder);
    }

    // Clear daily reminder
    function clearDailyReminder() {
        if (dailyReminderTimeout) {
            clearTimeout(dailyReminderTimeout);
            dailyReminderTimeout = null;
        }
    }

    // Schedule break reminder
    function scheduleBreakReminder() {
        if (!studySessionStart) return;

        const intervalMs = reminderSettings.breakInterval * 60 * 1000;

        breakReminderTimeout = setTimeout(() => {
            showBreakReminder();
            // Schedule next break reminder
            scheduleBreakReminder();
        }, intervalMs);
    }

    // Clear break reminder
    function clearBreakReminder() {
        if (breakReminderTimeout) {
            clearTimeout(breakReminderTimeout);
            breakReminderTimeout = null;
        }
    }

    // Check if daily reminder is needed
    function checkDailyReminder() {
        const lastStudy = localStorage.getItem('lastStudyDate');
        const today = new Date().toDateString();

        if (lastStudy !== today && reminderSettings.dailyReminder) {
            // User hasn't studied today, schedule reminder if not already passed
            scheduleDailyReminder();
        }
    }

    // Check for completion reminders
    function checkCompletionReminders() {
        if (!reminderSettings.completionReminder || !daneKursu) return;

        const incompleteModules = [];

        daneKursu.moduly.forEach((modul, index) => {
            const hasStartedChapters = modul.rozdzialy.some((_, chapterIndex) => {
                const chapterKey = `${index}_${chapterIndex}`;
                return userProgress.completedChapters.has(chapterKey);
            });

            const isModuleComplete = userProgress.completedModules.has(index.toString());

            if (hasStartedChapters && !isModuleComplete) {
                incompleteModules.push({
                    index,
                    title: modul.tytul,
                    completedChapters: modul.rozdzialy.filter((_, chapterIndex) => {
                        const chapterKey = `${index}_${chapterIndex}`;
                        return userProgress.completedChapters.has(chapterKey);
                    }).length,
                    totalChapters: modul.rozdzialy.length
                });
            }
        });

        if (incompleteModules.length > 0) {
            setTimeout(() => showCompletionReminder(incompleteModules), 5000);
        }
    }

    // Show daily reminder
    function showDailyReminder() {
        showReminderNotification(
            '📚 Czas na naukę!',
            'Nie zapomnij o codziennej sesji nauki. Kontynuuj swój rozwój!',
            () => {
                // Navigate to course if not already there
                const mainCourse = document.getElementById('main-course');
                const introPage = document.getElementById('intro-page');

                if (introPage && introPage.style.display !== 'none') {
                    // User is on intro page, show main course
                    const userName = localStorage.getItem('userName');
                    if (userName) {
                        showMainCourse(userName);
                    }
                }
            }
        );

        // Mark today as study day
        localStorage.setItem('lastStudyDate', new Date().toDateString());
    }

    // Show break reminder
    function showBreakReminder() {
        const sessionDuration = Math.round((Date.now() - studySessionStart) / (1000 * 60));

        showReminderNotification(
            '☕ Czas na przerwę!',
            `Uczysz się już ${sessionDuration} minut. Zrób krótką przerwę, aby lepiej zapamiętać materiał.`,
            () => {
                // Reset study session
                startStudySession();
            }
        );
    }

    // Show completion reminder
    function showCompletionReminder(incompleteModules) {
        const module = incompleteModules[0]; // Show reminder for first incomplete module

        showReminderNotification(
            '🎯 Ukończ rozpoczęty moduł!',
            `Masz niedokończony moduł "${module.title}" (${module.completedChapters}/${module.totalChapters} rozdziałów). Kontynuuj naukę!`,
            () => {
                // Navigate to the incomplete module
                wyswietlWprowadzenieModulu(module.index);
            }
        );
    }

    // Show reminder notification
    function showReminderNotification(title, message, action = null) {
        // Request notification permission if not granted
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }

        // Show browser notification if permission granted
        if ('Notification' in window && Notification.permission === 'granted') {
            const notification = new Notification(title, {
                body: message,
                icon: 'EduBiz_Logo.png',
                badge: 'EduBiz_Logo.png'
            });

            notification.onclick = () => {
                window.focus();
                if (action) action();
                notification.close();
            };

            setTimeout(() => notification.close(), 10000);
        }

        // Also show in-app notification
        showInAppNotification(title, message, action);
    }

    // Show in-app notification
    function showInAppNotification(title, message, action = null) {
        const notification = document.createElement('div');
        notification.className = 'reminder-notification';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--bg-primary);
            border: 1px solid var(--border-light);
            border-left: 4px solid var(--accent-primary);
            border-radius: 8px;
            padding: 16px;
            max-width: 320px;
            box-shadow: 0 8px 24px var(--shadow-heavy);
            z-index: 10000;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
        `;

        notification.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
                <h4 style="margin: 0; color: var(--text-primary); font-size: 0.9rem;">${title}</h4>
                <button class="notification-close" style="background: none; border: none; color: var(--text-secondary); cursor: pointer; padding: 0;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                </button>
            </div>
            <p style="margin: 0 0 12px 0; color: var(--text-secondary); font-size: 0.85rem; line-height: 1.4;">${message}</p>
            ${action ? '<button class="notification-action" style="background: var(--accent-primary); color: var(--bg-primary); border: none; padding: 8px 12px; border-radius: 4px; font-size: 0.8rem; cursor: pointer;">Przejdź</button>' : ''}
        `;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 10);

        // Add event listeners
        const closeBtn = notification.querySelector('.notification-close');
        const actionBtn = notification.querySelector('.notification-action');

        const closeNotification = () => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        };

        closeBtn.addEventListener('click', closeNotification);

        if (actionBtn && action) {
            actionBtn.addEventListener('click', () => {
                action();
                closeNotification();
            });
        }

        // Auto close after 8 seconds
        setTimeout(closeNotification, 8000);
    }

    // Update active reminders display
    function updateActiveReminders() {
        const container = document.getElementById('active-reminders');
        const count = document.getElementById('reminders-count');

        if (!container) return;

        activeReminders = [];

        if (reminderSettings.dailyReminder) {
            activeReminders.push({
                type: 'daily',
                title: 'Codzienne przypomnienie o nauce',
                time: reminderSettings.dailyTime,
                description: `Codziennie o ${reminderSettings.dailyTime}`
            });
        }

        if (reminderSettings.breakReminder) {
            activeReminders.push({
                type: 'break',
                title: 'Przypomnienia o przerwach',
                description: `Co ${reminderSettings.breakInterval} minut podczas nauki`
            });
        }

        if (reminderSettings.completionReminder) {
            activeReminders.push({
                type: 'completion',
                title: 'Przypomnienia o ukończeniu',
                description: 'Powiadomienia o niedokończonych modułach'
            });
        }

        count.textContent = activeReminders.length;

        if (activeReminders.length === 0) {
            container.innerHTML = `
                <div class="no-reminders">
                    <p>Brak aktywnych przypomnień</p>
                    <small>Włącz przypomnienia powyżej</small>
                </div>
            `;
            return;
        }

        container.innerHTML = activeReminders.map(reminder => `
            <div class="reminder-item">
                <div class="reminder-icon">
                    ${reminder.type === 'daily' ? '📅' : reminder.type === 'break' ? '⏰' : '🎯'}
                </div>
                <div class="reminder-info">
                    <h5>${reminder.title}</h5>
                    <small>${reminder.description}</small>
                </div>
            </div>
        `).join('');
    }

    // Request notification permission on first interaction
    function requestNotificationPermission() {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    showInAppNotification(
                        '🔔 Powiadomienia włączone',
                        'Będziesz otrzymywać przypomnienia o nauce nawet gdy aplikacja nie jest aktywna.'
                    );
                }
            });
        }
    }

    // ===== PDF EXPORT FUNCTIONALITY =====

    // Initialize PDF export functionality
    function initializePDFExport() {
        const pdfExportBtn = document.getElementById('pdf-export-btn');

        if (pdfExportBtn) {
            pdfExportBtn.addEventListener('click', showPDFExportModal);
        }
    }

    // Show PDF export options modal
    function showPDFExportModal() {
        const modal = document.createElement('div');
        modal.className = 'pdf-export-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(4px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

        const content = document.createElement('div');
        content.style.cssText = `
            background: var(--bg-primary);
            border-radius: 16px;
            padding: 2rem;
            max-width: 500px;
            width: 90%;
            box-shadow: 0 20px 60px var(--shadow-heavy);
            border: 1px solid var(--border-light);
            transform: scale(0.9);
            transition: transform 0.3s ease;
        `;

        content.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem;">
                <h2 style="color: var(--text-primary); margin: 0; font-size: 1.5rem;">📄 Eksport do PDF</h2>
                <button id="close-pdf-modal" style="background: none; border: none; color: var(--text-secondary); font-size: 1.5rem; cursor: pointer;">×</button>
            </div>

            <div style="margin-bottom: 1.5rem;">
                <h3 style="color: var(--text-primary); margin: 0 0 1rem 0; font-size: 1.1rem;">Wybierz co chcesz wyeksportować:</h3>

                <div class="pdf-option">
                    <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer; margin-bottom: 0.75rem;">
                        <input type="radio" name="export-type" value="current" checked style="accent-color: var(--accent-primary);">
                        <span style="color: var(--text-primary);">Aktualny rozdział</span>
                    </label>
                </div>

                <div class="pdf-option">
                    <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer; margin-bottom: 0.75rem;">
                        <input type="radio" name="export-type" value="module" style="accent-color: var(--accent-primary);">
                        <span style="color: var(--text-primary);">Cały aktualny moduł</span>
                    </label>
                </div>

                <div class="pdf-option">
                    <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer; margin-bottom: 0.75rem;">
                        <input type="radio" name="export-type" value="all" style="accent-color: var(--accent-primary);">
                        <span style="color: var(--text-primary);">Cały kurs</span>
                    </label>
                </div>

                <div class="pdf-option">
                    <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer; margin-bottom: 0.75rem;">
                        <input type="radio" name="export-type" value="notes" style="accent-color: var(--accent-primary);">
                        <span style="color: var(--text-primary);">Moje notatki i zakładki</span>
                    </label>
                </div>

                <div class="pdf-option">
                    <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer; margin-bottom: 0.75rem;">
                        <input type="radio" name="export-type" value="progress" style="accent-color: var(--accent-primary);">
                        <span style="color: var(--text-primary);">Raport postępu nauki</span>
                    </label>
                </div>
            </div>

            <div style="margin-bottom: 1.5rem;">
                <h4 style="color: var(--text-primary); margin: 0 0 0.5rem 0; font-size: 1rem;">Opcje formatowania:</h4>

                <label style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem; cursor: pointer;">
                    <input type="checkbox" id="include-images" checked style="accent-color: var(--accent-primary);">
                    <span style="color: var(--text-secondary); font-size: 0.9rem;">Dołącz obrazy i diagramy</span>
                </label>

                <label style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem; cursor: pointer;">
                    <input type="checkbox" id="include-toc" checked style="accent-color: var(--accent-primary);">
                    <span style="color: var(--text-secondary); font-size: 0.9rem;">Dołącz spis treści</span>
                </label>

                <label style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem; cursor: pointer;">
                    <input type="checkbox" id="include-page-numbers" checked style="accent-color: var(--accent-primary);">
                    <span style="color: var(--text-secondary); font-size: 0.9rem;">Numeruj strony</span>
                </label>
            </div>

            <div style="display: flex; gap: 1rem; justify-content: flex-end;">
                <button id="cancel-export" style="background: var(--bg-secondary); color: var(--text-primary); border: 1px solid var(--border-light); padding: 0.75rem 1.5rem; border-radius: 8px; cursor: pointer;">
                    Anuluj
                </button>
                <button id="start-export" style="background: var(--accent-primary); color: var(--bg-primary); border: none; padding: 0.75rem 1.5rem; border-radius: 8px; cursor: pointer; font-weight: 600;">
                    <span class="export-text">Eksportuj PDF</span>
                    <span class="export-loader" style="display: none;">Generuję PDF...</span>
                </button>
            </div>
        `;

        modal.appendChild(content);
        document.body.appendChild(modal);

        // Animate in
        setTimeout(() => {
            modal.style.opacity = '1';
            content.style.transform = 'scale(1)';
        }, 10);

        // Event listeners
        const closeModal = () => {
            modal.style.opacity = '0';
            content.style.transform = 'scale(0.9)';
            setTimeout(() => modal.remove(), 300);
        };

        document.getElementById('close-pdf-modal').addEventListener('click', closeModal);
        document.getElementById('cancel-export').addEventListener('click', closeModal);
        document.getElementById('start-export').addEventListener('click', () => startPDFExport(modal));

        // Close on escape
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    }

    // Start PDF export process
    async function startPDFExport(modal) {
        const exportType = document.querySelector('input[name="export-type"]:checked').value;
        const includeImages = document.getElementById('include-images').checked;
        const includeTOC = document.getElementById('include-toc').checked;
        const includePageNumbers = document.getElementById('include-page-numbers').checked;

        const startBtn = document.getElementById('start-export');
        const exportText = startBtn.querySelector('.export-text');
        const exportLoader = startBtn.querySelector('.export-loader');

        // Show loading state
        startBtn.disabled = true;
        exportText.style.display = 'none';
        exportLoader.style.display = 'inline';

        try {
            await generatePDF(exportType, {
                includeImages,
                includeTOC,
                includePageNumbers
            });

            // Close modal on success
            modal.style.opacity = '0';
            setTimeout(() => modal.remove(), 300);

            showPDFSuccessNotification();

        } catch (error) {
            console.error('PDF Export Error:', error);
            showPDFErrorNotification(error.message);
        } finally {
            // Reset button state
            startBtn.disabled = false;
            exportText.style.display = 'inline';
            exportLoader.style.display = 'none';
        }
    }

    // Generate PDF based on export type
    async function generatePDF(exportType, options) {
        if (typeof window.jsPDF === 'undefined') {
            throw new Error('Biblioteka jsPDF nie została załadowana');
        }

        const { jsPDF } = window.jsPDF;
        const pdf = new jsPDF('p', 'mm', 'a4');

        // Set up PDF metadata
        pdf.setCreator('EduBiz Platform');
        pdf.setSubject('Kurs: Skuteczne Negocjacje');

        switch (exportType) {
            case 'current':
                await generateCurrentChapterPDF(pdf, options);
                break;
            case 'module':
                await generateModulePDF(pdf, options);
                break;
            case 'all':
                await generateFullCoursePDF(pdf, options);
                break;
            case 'notes':
                await generateNotesPDF(pdf, options);
                break;
            case 'progress':
                await generateProgressReportPDF(pdf, options);
                break;
            default:
                throw new Error('Nieznany typ eksportu');
        }
    }

    // Generate PDF for current chapter
    async function generateCurrentChapterPDF(pdf, options) {
        if (currentModuleIndex === null || !daneKursu) {
            throw new Error('Nie wybrano rozdziału do eksportu');
        }

        const module = daneKursu.moduly[currentModuleIndex];
        let chapter;
        let fileName;

        if (currentChapterIndex === null) {
            // Export module introduction
            chapter = {
                tytul: 'Wprowadzenie',
                tresc: module.wprowadzenie
            };
            fileName = `${module.tytul} - Wprowadzenie.pdf`;
        } else {
            chapter = module.rozdzialy[currentChapterIndex];
            fileName = `${chapter.tytul}.pdf`;
        }

        pdf.setTitle(chapter.tytul);

        // Add header
        addPDFHeader(pdf, chapter.tytul, module.tytul);

        // Add content
        const cleanContent = stripHtml(chapter.tresc);
        await addContentToPDF(pdf, cleanContent, options);

        // Add footer if page numbers enabled
        if (options.includePageNumbers) {
            addPDFFooter(pdf);
        }

        // Save PDF
        pdf.save(fileName);
    }

    // Generate PDF for entire module
    async function generateModulePDF(pdf, options) {
        if (currentModuleIndex === null || !daneKursu) {
            throw new Error('Nie wybrano modułu do eksportu');
        }

        const module = daneKursu.moduly[currentModuleIndex];
        const fileName = `${module.tytul}.pdf`;

        pdf.setTitle(module.tytul);

        // Add title page
        addModuleTitlePage(pdf, module);

        // Add table of contents if enabled
        if (options.includeTOC) {
            pdf.addPage();
            addTableOfContents(pdf, module);
        }

        // Add introduction
        if (module.wprowadzenie) {
            pdf.addPage();
            addPDFHeader(pdf, 'Wprowadzenie', module.tytul);
            const cleanContent = stripHtml(module.wprowadzenie);
            await addContentToPDF(pdf, cleanContent, options);
        }

        // Add all chapters
        for (let i = 0; i < module.rozdzialy.length; i++) {
            const chapter = module.rozdzialy[i];
            pdf.addPage();
            addPDFHeader(pdf, chapter.tytul, module.tytul);
            const cleanContent = stripHtml(chapter.tresc);
            await addContentToPDF(pdf, cleanContent, options);
        }

        // Add page numbers if enabled
        if (options.includePageNumbers) {
            addPDFPageNumbers(pdf);
        }

        pdf.save(fileName);
    }

    // Generate PDF for full course
    async function generateFullCoursePDF(pdf, options) {
        if (!daneKursu) {
            throw new Error('Dane kursu nie zostały załadowane');
        }

        const fileName = `${daneKursu.tytul}.pdf`;
        pdf.setTitle(daneKursu.tytul);

        // Add course title page
        addCourseTitlePage(pdf);

        // Add full table of contents if enabled
        if (options.includeTOC) {
            pdf.addPage();
            addFullTableOfContents(pdf);
        }

        // Add all modules
        for (let modIndex = 0; modIndex < daneKursu.moduly.length; modIndex++) {
            const module = daneKursu.moduly[modIndex];

            // Module title page
            pdf.addPage();
            addModuleTitlePage(pdf, module, modIndex + 1);

            // Module introduction
            if (module.wprowadzenie) {
                pdf.addPage();
                addPDFHeader(pdf, 'Wprowadzenie', module.tytul);
                const cleanContent = stripHtml(module.wprowadzenie);
                await addContentToPDF(pdf, cleanContent, options);
            }

            // Module chapters
            for (let chapIndex = 0; chapIndex < module.rozdzialy.length; chapIndex++) {
                const chapter = module.rozdzialy[chapIndex];
                pdf.addPage();
                addPDFHeader(pdf, chapter.tytul, module.tytul);
                const cleanContent = stripHtml(chapter.tresc);
                await addContentToPDF(pdf, cleanContent, options);
            }
        }

        // Add page numbers if enabled
        if (options.includePageNumbers) {
            addPDFPageNumbers(pdf);
        }

        pdf.save(fileName);
    }

    // Generate PDF for user notes and bookmarks
    async function generateNotesPDF(pdf, options) {
        const bookmarksData = loadBookmarksAndNotes();
        const fileName = 'Moje notatki i zakładki.pdf';

        pdf.setTitle('Moje notatki i zakładki');

        // Add title page
        addTitlePage(pdf, 'Moje notatki i zakładki', 'Eksport z kursu: Skuteczne Negocjacje');

        let hasContent = false;

        // Add bookmarks section
        if (bookmarksData.bookmarks && bookmarksData.bookmarks.length > 0) {
            pdf.addPage();
            addPDFHeader(pdf, 'Moje zakładki', '');

            pdf.setFontSize(12);
            pdf.setTextColor(60, 60, 60);
            let yPos = 50;

            bookmarksData.bookmarks.forEach((bookmark, index) => {
                if (yPos > 250) {
                    pdf.addPage();
                    yPos = 30;
                }

                pdf.setFont('helvetica', 'bold');
                pdf.text(`${index + 1}. ${bookmark.title}`, 20, yPos);
                yPos += 7;

                pdf.setFont('helvetica', 'normal');
                pdf.setFontSize(10);
                pdf.text(`Moduł: ${bookmark.moduleTitle}`, 25, yPos);
                yPos += 10;

                if (bookmark.note && bookmark.note.trim()) {
                    pdf.setFontSize(11);
                    const noteLines = pdf.splitTextToSize(`Notatka: ${bookmark.note}`, 160);
                    pdf.text(noteLines, 25, yPos);
                    yPos += noteLines.length * 5 + 5;
                }

                yPos += 5;
            });

            hasContent = true;
        }

        // Add notes section
        if (bookmarksData.notes && Object.keys(bookmarksData.notes).length > 0) {
            if (hasContent) pdf.addPage();
            else hasContent = true;

            addPDFHeader(pdf, 'Moje notatki', '');

            pdf.setFontSize(12);
            let yPos = 50;

            Object.entries(bookmarksData.notes).forEach(([key, note]) => {
                if (note && note.trim()) {
                    if (yPos > 240) {
                        pdf.addPage();
                        yPos = 30;
                    }

                    // Try to get chapter title from key
                    const [moduleIndex, chapterIndex] = key.split('_');
                    let chapterTitle = 'Nieznany rozdział';

                    if (daneKursu && daneKursu.moduly[moduleIndex]) {
                        if (chapterIndex && daneKursu.moduly[moduleIndex].rozdzialy[chapterIndex]) {
                            chapterTitle = daneKursu.moduly[moduleIndex].rozdzialy[chapterIndex].tytul;
                        } else {
                            chapterTitle = `${daneKursu.moduly[moduleIndex].tytul} - Wprowadzenie`;
                        }
                    }

                    pdf.setFont('helvetica', 'bold');
                    pdf.text(chapterTitle, 20, yPos);
                    yPos += 10;

                    pdf.setFont('helvetica', 'normal');
                    const noteLines = pdf.splitTextToSize(note, 160);
                    pdf.text(noteLines, 20, yPos);
                    yPos += noteLines.length * 5 + 10;
                }
            });
        }

        if (!hasContent) {
            pdf.addPage();
            addPDFHeader(pdf, 'Brak danych', '');
            pdf.setFontSize(14);
            pdf.text('Nie masz jeszcze żadnych notatek ani zakładek.', 20, 50);
        }

        // Add page numbers if enabled
        if (options.includePageNumbers) {
            addPDFPageNumbers(pdf);
        }

        pdf.save(fileName);
    }

    // Generate progress report PDF
    async function generateProgressReportPDF(pdf, options) {
        const fileName = 'Raport postępu nauki.pdf';
        pdf.setTitle('Raport postępu nauki');

        // Add title page
        addTitlePage(pdf, 'Raport postępu nauki', 'Kurs: Skuteczne Negocjacje');

        pdf.addPage();
        addPDFHeader(pdf, 'Twój postęp w kursie', '');

        // Overall progress
        const overallProgress = calculateOverallProgress();
        pdf.setFontSize(14);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Postęp ogólny:', 20, 50);
        pdf.setFont('helvetica', 'normal');
        pdf.text(`${overallProgress}% ukończone`, 80, 50);

        // XP and stats
        pdf.text('Punkty doświadczenia (XP):', 20, 65);
        pdf.text(`${userProgress.totalXP} XP`, 80, 65);

        pdf.text('Seria (streak):', 20, 80);
        pdf.text(`${userProgress.currentStreak} dni`, 80, 80);

        pdf.text('Zdobyte odznaki:', 20, 95);
        pdf.text(`${userProgress.badges.size} odznak`, 80, 95);

        // Module progress
        let yPos = 120;
        pdf.setFont('helvetica', 'bold');
        pdf.text('Postęp w modułach:', 20, yPos);
        yPos += 15;

        if (daneKursu) {
            daneKursu.moduly.forEach((module, index) => {
                if (yPos > 250) {
                    pdf.addPage();
                    yPos = 30;
                }

                const moduleProgress = calculateModuleProgress(index);
                const isCompleted = userProgress.completedModules.has(index.toString());

                pdf.setFont('helvetica', 'bold');
                pdf.text(`${index + 1}. ${module.tytul}`, 25, yPos);
                pdf.setFont('helvetica', 'normal');

                const status = isCompleted ? '✓ Ukończony' : `${moduleProgress}% ukończone`;
                pdf.text(status, 25, yPos + 7);

                yPos += 20;
            });
        }

        // Add badges section if any
        if (userProgress.badges.size > 0) {
            if (yPos > 200) {
                pdf.addPage();
                yPos = 30;
            }

            yPos += 10;
            pdf.setFont('helvetica', 'bold');
            pdf.text('Zdobyte odznaki:', 20, yPos);
            yPos += 15;

            pdf.setFont('helvetica', 'normal');
            Array.from(userProgress.badges).forEach(badgeId => {
                if (yPos > 260) {
                    pdf.addPage();
                    yPos = 30;
                }

                const badge = availableBadges.find(b => b.id === badgeId);
                if (badge) {
                    pdf.text(`• ${badge.name} - ${badge.description}`, 25, yPos);
                    yPos += 7;
                }
            });
        }

        // Add generation date
        pdf.addPage();
        pdf.setFontSize(10);
        pdf.setTextColor(120, 120, 120);
        pdf.text(`Raport wygenerowany: ${new Date().toLocaleDateString('pl-PL')}`, 20, 280);

        // Add page numbers if enabled
        if (options.includePageNumbers) {
            addPDFPageNumbers(pdf);
        }

        pdf.save(fileName);
    }

    // Helper function to calculate module progress
    function calculateModuleProgress(moduleIndex) {
        if (!daneKursu || !daneKursu.moduly[moduleIndex]) return 0;

        const module = daneKursu.moduly[moduleIndex];
        const totalChapters = module.rozdzialy.length;

        let completedChapters = 0;
        for (let i = 0; i < totalChapters; i++) {
            const chapterKey = `${moduleIndex}_${i}`;
            if (userProgress.completedChapters.has(chapterKey)) {
                completedChapters++;
            }
        }

        return Math.round((completedChapters / totalChapters) * 100);
    }

    // Helper functions for PDF generation
    function addPDFHeader(pdf, title, subtitle) {
        pdf.setFontSize(18);
        pdf.setFont('helvetica', 'bold');
        pdf.setTextColor(0, 0, 0);
        pdf.text(title, 20, 30);

        if (subtitle) {
            pdf.setFontSize(12);
            pdf.setFont('helvetica', 'normal');
            pdf.setTextColor(100, 100, 100);
            pdf.text(subtitle, 20, 40);
        }
    }

    function addTitlePage(pdf, title, subtitle) {
        pdf.setFontSize(24);
        pdf.setFont('helvetica', 'bold');
        pdf.setTextColor(0, 0, 0);

        // Center the title
        const titleWidth = pdf.getStringUnitWidth(title) * pdf.getFontSize() / pdf.internal.scaleFactor;
        const titleX = (pdf.internal.pageSize.width - titleWidth) / 2;
        pdf.text(title, titleX, 100);

        if (subtitle) {
            pdf.setFontSize(16);
            pdf.setFont('helvetica', 'normal');
            pdf.setTextColor(100, 100, 100);

            const subtitleWidth = pdf.getStringUnitWidth(subtitle) * pdf.getFontSize() / pdf.internal.scaleFactor;
            const subtitleX = (pdf.internal.pageSize.width - subtitleWidth) / 2;
            pdf.text(subtitle, subtitleX, 120);
        }

        // Add generation date
        pdf.setFontSize(12);
        pdf.setTextColor(150, 150, 150);
        const date = new Date().toLocaleDateString('pl-PL');
        const dateWidth = pdf.getStringUnitWidth(date) * pdf.getFontSize() / pdf.internal.scaleFactor;
        const dateX = (pdf.internal.pageSize.width - dateWidth) / 2;
        pdf.text(date, dateX, 200);
    }

    function addModuleTitlePage(pdf, module, moduleNumber = null) {
        pdf.setFontSize(20);
        pdf.setFont('helvetica', 'bold');
        pdf.setTextColor(0, 0, 0);

        const title = moduleNumber ? `Moduł ${moduleNumber}` : 'Moduł';
        pdf.text(title, 20, 80);

        pdf.setFontSize(18);
        pdf.text(module.tytul, 20, 100);
    }

    function addCourseTitlePage(pdf) {
        addTitlePage(pdf, daneKursu.tytul, 'Kompletny kurs negocjacji');
    }

    function addTableOfContents(pdf, module) {
        pdf.setFontSize(16);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Spis treści', 20, 30);

        let yPos = 50;
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'normal');

        if (module.wprowadzenie) {
            pdf.text('Wprowadzenie', 25, yPos);
            yPos += 10;
        }

        module.rozdzialy.forEach((chapter, index) => {
            pdf.text(`${index + 1}. ${chapter.tytul}`, 25, yPos);
            yPos += 8;
        });
    }

    function addFullTableOfContents(pdf) {
        pdf.setFontSize(16);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Spis treści', 20, 30);

        let yPos = 50;
        pdf.setFontSize(12);

        daneKursu.moduly.forEach((module, modIndex) => {
            if (yPos > 250) {
                pdf.addPage();
                yPos = 30;
            }

            pdf.setFont('helvetica', 'bold');
            pdf.text(`${modIndex + 1}. ${module.tytul}`, 20, yPos);
            yPos += 10;

            pdf.setFont('helvetica', 'normal');
            if (module.wprowadzenie) {
                pdf.text('    Wprowadzenie', 25, yPos);
                yPos += 7;
            }

            module.rozdzialy.forEach((chapter, chapIndex) => {
                if (yPos > 270) {
                    pdf.addPage();
                    yPos = 30;
                }
                pdf.text(`    ${modIndex + 1}.${chapIndex + 1} ${chapter.tytul}`, 25, yPos);
                yPos += 7;
            });

            yPos += 5;
        });
    }

    async function addContentToPDF(pdf, content, options) {
        pdf.setFontSize(11);
        pdf.setFont('helvetica', 'normal');
        pdf.setTextColor(60, 60, 60);

        const lines = pdf.splitTextToSize(content, 170);
        let yPos = 55;

        lines.forEach(line => {
            if (yPos > 270) {
                pdf.addPage();
                yPos = 30;
            }
            pdf.text(line, 20, yPos);
            yPos += 6;
        });
    }

    function addPDFPageNumbers(pdf) {
        const pageCount = pdf.internal.getNumberOfPages();

        for (let i = 1; i <= pageCount; i++) {
            pdf.setPage(i);
            pdf.setFontSize(10);
            pdf.setTextColor(150, 150, 150);
            pdf.text(`Strona ${i} z ${pageCount}`, 170, 285);
        }
    }

    function addPDFFooter(pdf) {
        pdf.setFontSize(10);
        pdf.setTextColor(150, 150, 150);
        pdf.text('Strona 1', 170, 285);
    }

    // Show success notification
    function showPDFSuccessNotification() {
        showInAppNotification(
            '✅ PDF został pobrany',
            'Twój plik PDF został pomyślnie wygenerowany i pobrany.'
        );
    }

    // Show error notification
    function showPDFErrorNotification(message) {
        showInAppNotification(
            '❌ Błąd eksportu PDF',
            `Wystąpił problem podczas generowania PDF: ${message}`
        );
    }

    // ===== SOCIAL FEATURES FUNCTIONALITY =====

    // Initialize social features
    function initializeSocialFeatures() {
        const socialShareBtn = document.getElementById('social-share-btn');

        if (socialShareBtn) {
            socialShareBtn.addEventListener('click', showSocialShareModal);
        }
    }

    // Show social sharing modal
    function showSocialShareModal() {
        const modal = document.createElement('div');
        modal.className = 'social-share-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(4px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

        const content = document.createElement('div');
        content.style.cssText = `
            background: var(--bg-primary);
            border-radius: 16px;
            padding: 2rem;
            max-width: 550px;
            width: 90%;
            box-shadow: 0 20px 60px var(--shadow-heavy);
            border: 1px solid var(--border-light);
            transform: scale(0.9);
            transition: transform 0.3s ease;
            max-height: 90vh;
            overflow-y: auto;
        `;

        const overallProgress = calculateOverallProgress();
        const completedModules = userProgress.completedModules.size;
        const totalModules = daneKursu ? daneKursu.moduly.length : 0;
        const userName = localStorage.getItem('userName') || 'Kursant';

        content.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem;">
                <h2 style="color: var(--text-primary); margin: 0; font-size: 1.5rem;">🌟 Udostępnij osiągnięcia</h2>
                <button id="close-social-modal" style="background: none; border: none; color: var(--text-secondary); font-size: 1.5rem; cursor: pointer;">×</button>
            </div>

            <div style="margin-bottom: 2rem;">
                <h3 style="color: var(--text-primary); margin: 0 0 1rem 0; font-size: 1.1rem;">Co chcesz udostępnić?</h3>

                <div class="social-option" data-type="progress">
                    <div class="social-option-icon">📊</div>
                    <div class="social-option-content">
                        <h4>Mój postęp w kursie</h4>
                        <p>Ukończyłem ${overallProgress}% kursu negocjacji (${completedModules}/${totalModules} modułów)</p>
                    </div>
                </div>

                <div class="social-option" data-type="achievement">
                    <div class="social-option-icon">🏆</div>
                    <div class="social-option-content">
                        <h4>Moje osiągnięcia</h4>
                        <p>${userProgress.badges.size} odznak • ${userProgress.totalXP} XP • ${userProgress.currentStreak} dni streak</p>
                    </div>
                </div>

                <div class="social-option" data-type="completion">
                    <div class="social-option-icon">🎓</div>
                    <div class="social-option-content">
                        <h4>Ukończenie modułu</h4>
                        <p>Certyfikat ukończenia aktualnego modułu</p>
                    </div>
                </div>

                <div class="social-option" data-type="quote">
                    <div class="social-option-icon">💡</div>
                    <div class="social-option-content">
                        <h4>Ciekawy fragment</h4>
                        <p>Udostępnij inspirującą treść z kursu</p>
                    </div>
                </div>
            </div>

            <div id="social-platforms" style="display: none; margin-bottom: 1.5rem;">
                <h4 style="color: var(--text-primary); margin: 0 0 1rem 0; font-size: 1rem;">Wybierz platformę:</h4>

                <div class="social-platforms-grid">
                    <button class="social-platform" data-platform="facebook">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                        Facebook
                    </button>

                    <button class="social-platform" data-platform="twitter">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="#1DA1F2">
                            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                        </svg>
                        Twitter
                    </button>

                    <button class="social-platform" data-platform="linkedin">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="#0A66C2">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                        LinkedIn
                    </button>

                    <button class="social-platform" data-platform="whatsapp">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.56-.01-.188 0-.494.074-.752.372-.257.297-.982.96-.982 2.341 0 1.381.983 2.717 1.119 2.906.136.188 1.885 2.878 4.568 4.035.639.275 1.138.439 1.528.563.642.204 1.227.175 1.69.106.515-.077 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                            <path d="M12 0C5.372 0 0 5.373 0 12s5.372 12 12 12 12-5.373 12-12S18.628 0 12 0zm0 21.6c-1.75 0-3.45-.45-4.95-1.3L2.4 21.6l1.35-4.65C2.85 15.45 2.4 13.75 2.4 12c0-5.3 4.3-9.6 9.6-9.6s9.6 4.3 9.6 9.6-4.3 9.6-9.6 9.6z"/>
                        </svg>
                        WhatsApp
                    </button>

                    <button class="social-platform" data-platform="copy">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="#666">
                            <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                        </svg>
                        Kopiuj link
                    </button>
                </div>
            </div>

            <div id="share-preview" style="display: none; margin-bottom: 1.5rem;">
                <h4 style="color: var(--text-primary); margin: 0 0 1rem 0; font-size: 1rem;">Podgląd:</h4>
                <div id="share-content" class="share-preview-content"></div>
            </div>

            <div style="display: flex; gap: 1rem; justify-content: flex-end;">
                <button id="cancel-share" style="background: var(--bg-secondary); color: var(--text-primary); border: 1px solid var(--border-light); padding: 0.75rem 1.5rem; border-radius: 8px; cursor: pointer;">
                    Anuluj
                </button>
                <button id="generate-image" style="background: var(--accent-primary); color: var(--bg-primary); border: none; padding: 0.75rem 1.5rem; border-radius: 8px; cursor: pointer; font-weight: 600; display: none;">
                    Generuj grafikę
                </button>
            </div>
        `;

        modal.appendChild(content);
        document.body.appendChild(modal);

        // Animate in
        setTimeout(() => {
            modal.style.opacity = '1';
            content.style.transform = 'scale(1)';
        }, 10);

        // Setup event listeners
        setupSocialModalListeners(modal);
    }

    // Setup social modal event listeners
    function setupSocialModalListeners(modal) {
        const closeModal = () => {
            modal.style.opacity = '0';
            setTimeout(() => modal.remove(), 300);
        };

        // Close button
        modal.querySelector('#close-social-modal').addEventListener('click', closeModal);
        modal.querySelector('#cancel-share').addEventListener('click', closeModal);

        // Social option selection
        modal.querySelectorAll('.social-option').forEach(option => {
            option.addEventListener('click', () => {
                // Remove active class from all options
                modal.querySelectorAll('.social-option').forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');

                const type = option.dataset.type;
                showSocialPlatforms(modal, type);
            });
        });

        // Platform selection
        modal.addEventListener('click', (e) => {
            if (e.target.closest('.social-platform')) {
                const platform = e.target.closest('.social-platform').dataset.platform;
                const activeOption = modal.querySelector('.social-option.active');

                if (activeOption) {
                    const type = activeOption.dataset.type;
                    handleSocialShare(platform, type, modal);
                }
            }
        });

        // Generate image button
        modal.querySelector('#generate-image').addEventListener('click', () => {
            const activeOption = modal.querySelector('.social-option.active');
            if (activeOption) {
                generateSocialImage(activeOption.dataset.type);
            }
        });

        // Close on escape
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    }

    // Show social platforms after selection
    function showSocialPlatforms(modal, type) {
        const platformsDiv = modal.querySelector('#social-platforms');
        const previewDiv = modal.querySelector('#share-preview');
        const generateBtn = modal.querySelector('#generate-image');

        platformsDiv.style.display = 'block';
        previewDiv.style.display = 'block';
        generateBtn.style.display = 'inline-block';

        // Generate preview content
        generateSharePreview(modal, type);
    }

    // Generate share preview
    function generateSharePreview(modal, type) {
        const shareContent = modal.querySelector('#share-content');
        const userName = localStorage.getItem('userName') || 'Kursant';
        const overallProgress = calculateOverallProgress();
        const completedModules = userProgress.completedModules.size;
        const totalModules = daneKursu ? daneKursu.moduly.length : 0;

        let content = '';

        switch (type) {
            case 'progress':
                content = `
                    <div class="share-card">
                        <div class="share-header">
                            <h3>🎯 Mój postęp w nauce</h3>
                        </div>
                        <div class="share-body">
                            <p><strong>${userName}</strong> osiągnął/osiągnęła:</p>
                            <ul>
                                <li>📈 ${overallProgress}% kursu ukończone</li>
                                <li>📚 ${completedModules} z ${totalModules} modułów</li>
                                <li>⭐ ${userProgress.totalXP} punktów XP</li>
                                <li>🔥 ${userProgress.currentStreak} dni nauki z rzędu</li>
                            </ul>
                            <p class="course-name">Kurs: "Skuteczne Negocjacje – Praktyczny Trening"</p>
                        </div>
                    </div>
                `;
                break;

            case 'achievement':
                const latestBadges = Array.from(userProgress.badges).slice(-3);
                const badgeNames = latestBadges.map(badgeId => {
                    const badge = availableBadges.find(b => b.id === badgeId);
                    return badge ? badge.name : badgeId;
                });

                content = `
                    <div class="share-card">
                        <div class="share-header">
                            <h3>🏆 Moje osiągnięcia</h3>
                        </div>
                        <div class="share-body">
                            <p><strong>${userName}</strong> zdobył/zdobyła nowe osiągnięcia!</p>
                            <div class="achievements-grid">
                                <div class="achievement-item">
                                    <span class="achievement-icon">🎯</span>
                                    <span>${userProgress.badges.size} odznak</span>
                                </div>
                                <div class="achievement-item">
                                    <span class="achievement-icon">⭐</span>
                                    <span>${userProgress.totalXP} XP</span>
                                </div>
                                <div class="achievement-item">
                                    <span class="achievement-icon">🔥</span>
                                    <span>${userProgress.currentStreak} dni streak</span>
                                </div>
                            </div>
                            ${badgeNames.length > 0 ? `<p>Najnowsze odznaki: ${badgeNames.join(', ')}</p>` : ''}
                            <p class="course-name">Kurs: "Skuteczne Negocjacje – Praktyczny Trening"</p>
                        </div>
                    </div>
                `;
                break;

            case 'completion':
                const currentModule = daneKursu && currentModuleIndex !== null ? daneKursu.moduly[currentModuleIndex] : null;
                const moduleName = currentModule ? currentModule.tytul : 'Moduł kursu';

                content = `
                    <div class="share-card certificate">
                        <div class="certificate-header">
                            <h3>🎓 Certyfikat ukończenia</h3>
                        </div>
                        <div class="certificate-body">
                            <p class="certificate-text">Niniejszym potwierdzam, że</p>
                            <p class="certificate-name"><strong>${userName}</strong></p>
                            <p class="certificate-text">pomyślnie ukończył/ukończyła</p>
                            <p class="module-name"><strong>${moduleName}</strong></p>
                            <p class="certificate-text">w ramach kursu</p>
                            <p class="course-name">"Skuteczne Negocjacje – Praktyczny Trening"</p>
                            <p class="certificate-date">${new Date().toLocaleDateString('pl-PL')}</p>
                        </div>
                    </div>
                `;
                break;

            case 'quote':
                // Get random inspiring quote from course content
                const quotes = [
                    "Negocjacje to sztuka osiągania porozumienia, w którym wszyscy wygrywają.",
                    "Najlepszą strategią w negocjacjach jest przygotowanie i zrozumienie drugiej strony.",
                    "Skuteczne komunikowanie to fundament każdej udanej negocjacji.",
                    "W negocjacjach słuchanie jest równie ważne jak mówienie.",
                    "Kreatywność w negocjacjach otwiera nowe możliwości rozwiązań."
                ];
                const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

                content = `
                    <div class="share-card quote">
                        <div class="quote-header">
                            <h3>💡 Inspirująca myśl z kursu</h3>
                        </div>
                        <div class="quote-body">
                            <blockquote class="quote-text">"${randomQuote}"</blockquote>
                            <p class="shared-by">Udostępnione przez: <strong>${userName}</strong></p>
                            <p class="course-name">Kurs: "Skuteczne Negocjacje – Praktyczny Trening"</p>
                        </div>
                    </div>
                `;
                break;
        }

        shareContent.innerHTML = content;
    }

    // Handle social sharing
    function handleSocialShare(platform, type, modal) {
        const shareData = generateShareData(type);

        switch (platform) {
            case 'facebook':
                shareFacebook(shareData);
                break;
            case 'twitter':
                shareTwitter(shareData);
                break;
            case 'linkedin':
                shareLinkedIn(shareData);
                break;
            case 'whatsapp':
                shareWhatsApp(shareData);
                break;
            case 'copy':
                copyToClipboard(shareData.url + '\n\n' + shareData.text);
                showInAppNotification('📋 Skopiowano', 'Link został skopiowany do schowka');
                break;
        }

        // Close modal after sharing
        setTimeout(() => {
            modal.style.opacity = '0';
            setTimeout(() => modal.remove(), 300);
        }, 500);
    }

    // Generate share data
    function generateShareData(type) {
        const userName = localStorage.getItem('userName') || 'Kursant';
        const baseUrl = window.location.origin + window.location.pathname;
        const overallProgress = calculateOverallProgress();
        const courseName = 'Skuteczne Negocjacje – Praktyczny Trening';

        let text = '';
        let hashtags = '#negocjacje #edukacja #rozwój #EduBiz';

        switch (type) {
            case 'progress':
                text = `🎯 Właśnie osiągnąłem ${overallProgress}% postępu w kursie "${courseName}"! 📚 ${userProgress.completedModules.size} modułów ukończonych, ${userProgress.totalXP} XP zdobytych! 💪`;
                break;
            case 'achievement':
                text = `🏆 Nowe osiągnięcia w nauce! ${userProgress.badges.size} odznak, ${userProgress.totalXP} XP i ${userProgress.currentStreak} dni nauki z rzędu w kursie "${courseName}"! 🔥`;
                break;
            case 'completion':
                const currentModule = daneKursu && currentModuleIndex !== null ? daneKursu.moduly[currentModuleIndex] : null;
                const moduleName = currentModule ? currentModule.tytul : 'moduł kursu';
                text = `🎓 Właśnie ukończyłem "${moduleName}" w ramach kursu "${courseName}"! Kolejny krok w mojym rozwoju zawodowym! 📈`;
                break;
            case 'quote':
                text = `💡 "Negocjacje to sztuka osiągania porozumienia, w którym wszyscy wygrywają." - inspirująca myśl z kursu "${courseName}" 🎯`;
                break;
        }

        return {
            text: text + ' ' + hashtags,
            url: baseUrl,
            title: courseName
        };
    }

    // Social platform sharing functions
    function shareFacebook(shareData) {
        const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareData.url)}&quote=${encodeURIComponent(shareData.text)}`;
        openShareWindow(url);
    }

    function shareTwitter(shareData) {
        const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareData.text)}&url=${encodeURIComponent(shareData.url)}`;
        openShareWindow(url);
    }

    function shareLinkedIn(shareData) {
        const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareData.url)}&title=${encodeURIComponent(shareData.title)}&summary=${encodeURIComponent(shareData.text)}`;
        openShareWindow(url);
    }

    function shareWhatsApp(shareData) {
        const url = `https://wa.me/?text=${encodeURIComponent(shareData.text + ' ' + shareData.url)}`;
        openShareWindow(url);
    }

    function openShareWindow(url) {
        window.open(url, 'share', 'width=600,height=400,scrollbars=yes,resizable=yes');
    }

    function copyToClipboard(text) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text);
        } else {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
        }
    }

    // Generate social media image
    function generateSocialImage(type) {
        // This would integrate with Canvas API or similar service
        // For now, we'll show a placeholder notification
        showInAppNotification(
            '🎨 Funkcja w przygotowaniu',
            'Generowanie grafik do mediów społecznościowych będzie dostępne wkrótce!'
        );
    }

    // ===== AUTO-SAVE FUNCTIONALITY =====

    // Funkcja do zapisywania danych formularza
    function saveFormData() {
        const formElements = document.querySelectorAll('input, textarea, select');
        const currentPageKey = getCurrentPageKey();

        if (!currentPageKey) return;

        const formData = {};
        let hasData = false;

        formElements.forEach(element => {
            if (element.id && element.value.trim() !== '') {
                formData[element.id] = element.value;
                hasData = true;
            }
        });

        if (hasData) {
            localStorage.setItem(`formData_${currentPageKey}`, JSON.stringify(formData));
            showSaveIndicator();
        }
    }

    // Funkcja do przywracania danych formularza
    function restoreFormData() {
        const currentPageKey = getCurrentPageKey();
        if (!currentPageKey) return;

        const savedData = localStorage.getItem(`formData_${currentPageKey}`);
        if (!savedData) return;

        try {
            const formData = JSON.parse(savedData);

            Object.keys(formData).forEach(elementId => {
                const element = document.getElementById(elementId);
                if (element && element.value.trim() === '') {
                    element.value = formData[elementId];
                    // Dodaj wizualną wskazówkę że dane zostały przywrócone
                    element.style.backgroundColor = 'rgba(99, 102, 241, 0.1)';
                    setTimeout(() => {
                        element.style.backgroundColor = '';
                    }, 2000);
                }
            });

            if (Object.keys(formData).length > 0) {
                showRestoreIndicator();
            }
        } catch (error) {
            console.error('Error restoring form data:', error);
        }
    }

    // Funkcja do usuwania danych formularza (gdy użytkownik kończy rozdział)
    function clearFormData() {
        const currentPageKey = getCurrentPageKey();
        if (currentPageKey) {
            localStorage.removeItem(`formData_${currentPageKey}`);
        }
    }

    // Funkcja do generowania klucza dla aktualnej strony
    function getCurrentPageKey() {
        // Sprawdź aktywny moduł i rozdział
        const activeModule = document.querySelector('.modul-tytul.aktywny-modul');
        const activeChapter = document.querySelector('#agenda a.aktywny');

        if (activeModule && activeChapter) {
            const moduleIndex = Array.from(document.querySelectorAll('.modul-tytul')).indexOf(activeModule);
            const chapterIndex = Array.from(activeChapter.parentElement.parentElement.querySelectorAll('a')).indexOf(activeChapter);
            return `module_${moduleIndex}_chapter_${chapterIndex}`;
        } else if (activeModule) {
            const moduleIndex = Array.from(document.querySelectorAll('.modul-tytul')).indexOf(activeModule);
            return `module_${moduleIndex}_intro`;
        }

        return null;
    }

    // Funkcja do inicjalizacji auto-save dla wszystkich elementów formularza
    function initializeAutoSave() {
        // Dodaj event listenery dla wszystkich pól formularza
        document.addEventListener('input', (e) => {
            if (e.target.matches('input, textarea, select')) {
                // Debounce - zapisuj po 1 sekundzie od ostatniej zmiany
                clearTimeout(window.autoSaveTimeout);
                window.autoSaveTimeout = setTimeout(() => {
                    saveFormData();
                }, 1000);
            }
        });

        // Zapisz dane gdy użytkownik opuszcza pole
        document.addEventListener('blur', (e) => {
            if (e.target.matches('input, textarea, select')) {
                saveFormData();
            }
        }, true);

        // Zapisz dane przed opuszczeniem strony
        window.addEventListener('beforeunload', () => {
            saveFormData();
        });
    }

    // Funkcja pokazująca wskaźnik zapisywania
    function showSaveIndicator() {
        // Usuń poprzedni wskaźnik jeśli istnieje
        const existingIndicator = document.querySelector('.save-indicator');
        if (existingIndicator) {
            existingIndicator.remove();
        }

        const indicator = document.createElement('div');
        indicator.className = 'save-indicator';
        indicator.innerHTML = '💾 Zapisano automatycznie';
        indicator.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--accent-primary);
            color: white;
            padding: 8px 16px;
            border-radius: 8px;
            font-size: 0.875rem;
            font-weight: 500;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;

        document.body.appendChild(indicator);

        // Animacja pojawiania i znikania
        setTimeout(() => indicator.style.opacity = '1', 10);
        setTimeout(() => {
            indicator.style.opacity = '0';
            setTimeout(() => indicator.remove(), 300);
        }, 2000);
    }

    // Funkcja pokazująca wskaźnik przywracania danych
    function showRestoreIndicator() {
        const indicator = document.createElement('div');
        indicator.className = 'restore-indicator';
        indicator.innerHTML = '🔄 Przywrócono zapisane dane';
        indicator.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--accent-secondary);
            color: white;
            padding: 8px 16px;
            border-radius: 8px;
            font-size: 0.875rem;
            font-weight: 500;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;

        document.body.appendChild(indicator);

        setTimeout(() => indicator.style.opacity = '1', 10);
        setTimeout(() => {
            indicator.style.opacity = '0';
            setTimeout(() => indicator.remove(), 300);
        }, 3000);
    }

    // Funkcja do dodawania nawigacji na stronie powitalnej
    function addWelcomeNavigation(hasStartedLearning = false) {
        const welcomeNavContainer = document.getElementById('welcome-navigation');
        if (welcomeNavContainer && daneKursu && daneKursu.moduly.length > 0) {
            // Sprawdź czy użytkownik już rozpoczął naukę
            const hasStarted = hasStartedLearning || localStorage.getItem('hasStartedLearning');
            const buttonText = hasStarted ? 'Kontynuuj kurs' : 'Rozpocznij kurs';

            // Strona powitalna to pozycja "przed" pierwszym modułem
            const navigationHTML = `
                <div class="navigation-buttons">
                    <button class="nav-btn prev disabled" disabled>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M15 18l-6-6 6-6"/>
                        </svg>
                        <span>Początek</span>
                    </button>

                    <div class="navigation-progress">
                        <div class="progress-text">Postęp kursu: 0%</div>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: 0%"></div>
                        </div>
                    </div>

                    <button class="nav-btn next" data-module="0" data-chapter="-1">
                        <span>${buttonText}</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M9 18l6-6-6-6"/>
                        </svg>
                    </button>
                </div>
            `;

            welcomeNavContainer.innerHTML = navigationHTML;

            // Dodaj event listener dla przycisku start/kontynuuj
            const startBtn = welcomeNavContainer.querySelector('.nav-btn.next');
            if (startBtn) {
                startBtn.addEventListener('click', () => {
                    // Zaznacz że użytkownik rozpoczął naukę
                    localStorage.setItem('hasStartedLearning', 'true');
                    wyswietlWprowadzenieModulu(0);
                });
            }
        }
    }

    function inicjalizujCheckliste() {
        // This function handles initialization of checklist forms
        // Auto-save functionality is already handled globally by initializeAutoSave()
        console.log('Checklist form initialized');
    }

    function ukonczModul() {
        if (aktywnyModulId && !ukonczoneModuly.has(aktywnyModulId)) {
            // Ten fragment jest kluczowy do ukrycia przycisku po kliknięciu
            const przyciskUkoncz = trescRozdzialuElem.querySelector('#przycisk-ukoncz');
            if (przyciskUkoncz) przyciskUkoncz.style.display = 'none';

            // Complete current chapter and module in progress system
            if (currentChapterIndex !== null) {
                completeChapter(currentModuleIndex, currentChapterIndex);
            }
            completeModule(currentModuleIndex);

            ukonczoneModuly.add(aktywnyModulId);
            localStorage.setItem('ukonczoneModuly', JSON.stringify([...ukonczoneModuly]));
            generujAgende();

            // Opcjonalnie wyczyść dane formularza po ukończeniu modułu
            // clearFormData();

            alert(`Gratulacje! Ukończyłeś moduł: ${daneKursu.moduly.find(m => m.id === aktywnyModulId).tytul}`);
        }
    }

    // ===== POINT 12: ADVANCED ANALYTICS =====

    // Analytics data structure
    let analyticsData = {
        sessions: [],
        interactions: [],
        learning: {
            timeSpent: {},
            visits: {},
            completions: {},
            scores: {}
        },
        behavior: {
            navigationPatterns: [],
            searchQueries: [],
            bookmarks: [],
            preferredTheme: 'light',
            activeHours: {}
        }
    };

    // Initialize analytics system
    function initializeAnalytics() {
        loadAnalyticsData();
        startSession();
        trackPageView();
        initializeInteractionTracking();
        initializeTimeTracking();
        scheduleAnalyticsReports();

        // Add analytics button to sidebar
        addAnalyticsButton();

        console.log('Advanced Analytics initialized');
    }

    // Load existing analytics data
    function loadAnalyticsData() {
        const savedData = localStorage.getItem('analyticsData');
        if (savedData) {
            try {
                const parsed = JSON.parse(savedData);
                analyticsData = { ...analyticsData, ...parsed };
            } catch (error) {
                console.warn('Error loading analytics data:', error);
            }
        }
    }

    // Save analytics data
    function saveAnalyticsData() {
        try {
            localStorage.setItem('analyticsData', JSON.stringify(analyticsData));
        } catch (error) {
            console.warn('Error saving analytics data:', error);
        }
    }

    // Start a new learning session
    function startSession() {
        const sessionId = generateSessionId();
        const session = {
            id: sessionId,
            startTime: new Date().toISOString(),
            endTime: null,
            duration: 0,
            pagesVisited: [],
            interactions: 0,
            device: getDeviceInfo(),
            userAgent: navigator.userAgent
        };

        analyticsData.sessions.push(session);

        // Store current session ID
        localStorage.setItem('currentSessionId', sessionId);

        // Track session end on page unload
        window.addEventListener('beforeunload', endSession);

        saveAnalyticsData();
    }

    // End current session
    function endSession() {
        const sessionId = localStorage.getItem('currentSessionId');
        if (!sessionId) return;

        const session = analyticsData.sessions.find(s => s.id === sessionId);
        if (session) {
            session.endTime = new Date().toISOString();
            session.duration = new Date(session.endTime) - new Date(session.startTime);
            saveAnalyticsData();
        }
    }

    // Track page/module views
    function trackPageView(moduleId = null, chapterId = null) {
        const sessionId = localStorage.getItem('currentSessionId');
        const pageKey = moduleId ? `module_${moduleId}${chapterId ? `_chapter_${chapterId}` : ''}` : 'welcome';

        // Update session data
        const session = analyticsData.sessions.find(s => s.id === sessionId);
        if (session && !session.pagesVisited.includes(pageKey)) {
            session.pagesVisited.push(pageKey);
        }

        // Track learning progress
        if (!analyticsData.learning.visits[pageKey]) {
            analyticsData.learning.visits[pageKey] = 0;
        }
        analyticsData.learning.visits[pageKey]++;

        // Track time spent
        if (!analyticsData.learning.timeSpent[pageKey]) {
            analyticsData.learning.timeSpent[pageKey] = 0;
        }

        // Start time tracking for this page
        localStorage.setItem('pageStartTime', new Date().toISOString());
        localStorage.setItem('currentPageKey', pageKey);

        saveAnalyticsData();
    }

    // Track time spent on pages
    function initializeTimeTracking() {
        // Track time when switching pages or closing
        let timeTrackingInterval;

        function updateTimeSpent() {
            const pageStartTime = localStorage.getItem('pageStartTime');
            const pageKey = localStorage.getItem('currentPageKey');

            if (pageStartTime && pageKey) {
                const timeSpent = new Date() - new Date(pageStartTime);
                analyticsData.learning.timeSpent[pageKey] =
                    (analyticsData.learning.timeSpent[pageKey] || 0) + timeSpent;

                localStorage.setItem('pageStartTime', new Date().toISOString());
                saveAnalyticsData();
            }
        }

        // Update time spent every 30 seconds
        timeTrackingInterval = setInterval(updateTimeSpent, 30000);

        // Update on page visibility change
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                updateTimeSpent();
            } else {
                localStorage.setItem('pageStartTime', new Date().toISOString());
            }
        });
    }

    // Track user interactions
    function initializeInteractionTracking() {
        // Track clicks, form interactions, etc.
        document.addEventListener('click', (e) => {
            trackInteraction('click', {
                element: e.target.tagName,
                id: e.target.id,
                className: e.target.className,
                text: e.target.textContent?.substring(0, 50)
            });
        });

        // Track form submissions
        document.addEventListener('submit', (e) => {
            trackInteraction('form_submit', {
                formId: e.target.id,
                elements: e.target.elements.length
            });
        });

        // Track search queries
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('input', debounce((e) => {
                if (e.target.value.length > 2) {
                    analyticsData.behavior.searchQueries.push({
                        query: e.target.value,
                        timestamp: new Date().toISOString(),
                        results: document.querySelectorAll('.search-result').length
                    });
                    saveAnalyticsData();
                }
            }, 1000));
        }
    }

    // Track individual interactions
    function trackInteraction(type, data) {
        const sessionId = localStorage.getItem('currentSessionId');
        const interaction = {
            id: generateInteractionId(),
            sessionId,
            type,
            data,
            timestamp: new Date().toISOString(),
            page: localStorage.getItem('currentPageKey')
        };

        analyticsData.interactions.push(interaction);

        // Update session interaction count
        const session = analyticsData.sessions.find(s => s.id === sessionId);
        if (session) {
            session.interactions++;
        }

        // Keep only last 1000 interactions to manage storage
        if (analyticsData.interactions.length > 1000) {
            analyticsData.interactions = analyticsData.interactions.slice(-1000);
        }

        saveAnalyticsData();
    }

    // Track module/chapter completions
    function trackCompletion(type, moduleId, chapterId = null) {
        const completionKey = type === 'module' ? `module_${moduleId}` : `chapter_${moduleId}_${chapterId}`;

        analyticsData.learning.completions[completionKey] = {
            timestamp: new Date().toISOString(),
            timeSpent: analyticsData.learning.timeSpent[completionKey] || 0,
            attempts: (analyticsData.learning.completions[completionKey]?.attempts || 0) + 1
        };

        trackInteraction('completion', { type, moduleId, chapterId });
        saveAnalyticsData();
    }

    // Generate analytics reports
    function generateAnalyticsReport() {
        const report = {
            overview: generateOverviewReport(),
            learning: generateLearningReport(),
            behavior: generateBehaviorReport(),
            engagement: generateEngagementReport(),
            recommendations: generateRecommendations()
        };

        return report;
    }

    // Overview report
    function generateOverviewReport() {
        const totalSessions = analyticsData.sessions.length;
        const totalTime = analyticsData.sessions.reduce((sum, session) => sum + (session.duration || 0), 0);
        const avgSessionTime = totalSessions > 0 ? totalTime / totalSessions : 0;
        const totalInteractions = analyticsData.interactions.length;

        return {
            totalSessions,
            totalTime: Math.round(totalTime / 1000 / 60), // minutes
            avgSessionTime: Math.round(avgSessionTime / 1000 / 60), // minutes
            totalInteractions,
            completedModules: Object.keys(analyticsData.learning.completions).filter(k => k.startsWith('module_')).length
        };
    }

    // Learning progress report
    function generateLearningReport() {
        const moduleStats = {};

        // Analyze time spent per module
        Object.keys(analyticsData.learning.timeSpent).forEach(pageKey => {
            if (pageKey.startsWith('module_')) {
                const moduleId = pageKey.split('_')[1];
                if (!moduleStats[moduleId]) {
                    moduleStats[moduleId] = {
                        timeSpent: 0,
                        visits: 0,
                        completed: false
                    };
                }
                moduleStats[moduleId].timeSpent += analyticsData.learning.timeSpent[pageKey];
            }
        });

        // Add visit counts
        Object.keys(analyticsData.learning.visits).forEach(pageKey => {
            if (pageKey.startsWith('module_')) {
                const moduleId = pageKey.split('_')[1];
                if (moduleStats[moduleId]) {
                    moduleStats[moduleId].visits += analyticsData.learning.visits[pageKey];
                }
            }
        });

        // Mark completed modules
        Object.keys(analyticsData.learning.completions).forEach(completionKey => {
            if (completionKey.startsWith('module_')) {
                const moduleId = completionKey.split('_')[1];
                if (moduleStats[moduleId]) {
                    moduleStats[moduleId].completed = true;
                }
            }
        });

        return moduleStats;
    }

    // Behavior analysis report
    function generateBehaviorReport() {
        const searchStats = {
            totalQueries: analyticsData.behavior.searchQueries.length,
            uniqueQueries: new Set(analyticsData.behavior.searchQueries.map(q => q.query.toLowerCase())).size,
            avgResultsPerQuery: analyticsData.behavior.searchQueries.length > 0
                ? analyticsData.behavior.searchQueries.reduce((sum, q) => sum + q.results, 0) / analyticsData.behavior.searchQueries.length
                : 0
        };

        const interactionTypes = {};
        analyticsData.interactions.forEach(interaction => {
            interactionTypes[interaction.type] = (interactionTypes[interaction.type] || 0) + 1;
        });

        return {
            searchStats,
            interactionTypes,
            bookmarkCount: analyticsData.behavior.bookmarks.length
        };
    }

    // Engagement metrics
    function generateEngagementReport() {
        const sessions = analyticsData.sessions;
        const now = new Date();
        const last7Days = sessions.filter(s => {
            const sessionDate = new Date(s.startTime);
            const daysDiff = (now - sessionDate) / (1000 * 60 * 60 * 24);
            return daysDiff <= 7;
        });

        const last30Days = sessions.filter(s => {
            const sessionDate = new Date(s.startTime);
            const daysDiff = (now - sessionDate) / (1000 * 60 * 60 * 24);
            return daysDiff <= 30;
        });

        return {
            sessionsLast7Days: last7Days.length,
            sessionsLast30Days: last30Days.length,
            avgSessionsPerWeek: last30Days.length / 4,
            returnRate: sessions.length > 1 ? ((sessions.length - 1) / sessions.length * 100).toFixed(1) : 0
        };
    }

    // Generate personalized recommendations
    function generateRecommendations() {
        const recommendations = [];
        const overview = generateOverviewReport();
        const learning = generateLearningReport();
        const engagement = generateEngagementReport();

        // Learning time recommendations
        if (overview.avgSessionTime < 15) {
            recommendations.push({
                type: 'learning_time',
                title: 'Zwiększ czas nauki',
                description: 'Spróbuj wydłużyć sesje nauki do 20-30 minut dla lepszych rezultatów.',
                priority: 'medium'
            });
        }

        // Consistency recommendations
        if (engagement.sessionsLast7Days < 3) {
            recommendations.push({
                type: 'consistency',
                title: 'Regularność nauki',
                description: 'Staraj się uczyć regularnie - zalecamy minimum 3 sesje tygodniowo.',
                priority: 'high'
            });
        }

        // Module completion recommendations
        const completedCount = overview.completedModules;
        const totalModules = daneKursu?.moduly?.length || 10;
        if (completedCount < totalModules / 2) {
            recommendations.push({
                type: 'completion',
                title: 'Ukończ więcej modułów',
                description: `Ukończyłeś ${completedCount} z ${totalModules} modułów. Kontynuuj naukę!`,
                priority: 'medium'
            });
        }

        return recommendations;
    }

    // Display analytics dashboard
    function showAnalyticsDashboard() {
        const report = generateAnalyticsReport();

        const modalHTML = `
            <div class="analytics-modal-overlay">
                <div class="analytics-modal">
                    <div class="analytics-header">
                        <h2>📊 Analityka Nauki</h2>
                        <button class="analytics-close">&times;</button>
                    </div>

                    <div class="analytics-content">
                        <div class="analytics-tabs">
                            <button class="analytics-tab active" data-tab="overview">Przegląd</button>
                            <button class="analytics-tab" data-tab="learning">Postępy</button>
                            <button class="analytics-tab" data-tab="behavior">Zachowanie</button>
                            <button class="analytics-tab" data-tab="recommendations">Rekomendacje</button>
                        </div>

                        <div class="analytics-tab-content">
                            <div class="analytics-panel active" data-panel="overview">
                                <div class="analytics-stats-grid">
                                    <div class="analytics-stat">
                                        <div class="stat-icon">📚</div>
                                        <div class="stat-info">
                                            <span class="stat-value">${report.overview.totalSessions}</span>
                                            <span class="stat-label">Sesji nauki</span>
                                        </div>
                                    </div>
                                    <div class="analytics-stat">
                                        <div class="stat-icon">⏱️</div>
                                        <div class="stat-info">
                                            <span class="stat-value">${report.overview.totalTime} min</span>
                                            <span class="stat-label">Łączny czas</span>
                                        </div>
                                    </div>
                                    <div class="analytics-stat">
                                        <div class="stat-icon">📈</div>
                                        <div class="stat-info">
                                            <span class="stat-value">${report.overview.avgSessionTime} min</span>
                                            <span class="stat-label">Średnia sesja</span>
                                        </div>
                                    </div>
                                    <div class="analytics-stat">
                                        <div class="stat-icon">🎯</div>
                                        <div class="stat-info">
                                            <span class="stat-value">${report.overview.completedModules}</span>
                                            <span class="stat-label">Ukończone moduły</span>
                                        </div>
                                    </div>
                                </div>

                                <div class="analytics-chart">
                                    <h3>Aktywność w ostatnich dniach</h3>
                                    <div class="activity-chart">
                                        ${generateActivityChart()}
                                    </div>
                                </div>
                            </div>

                            <div class="analytics-panel" data-panel="learning">
                                <h3>Postępy w nauce</h3>
                                <div class="learning-progress">
                                    ${generateLearningProgressHTML(report.learning)}
                                </div>
                            </div>

                            <div class="analytics-panel" data-panel="behavior">
                                <h3>Analiza zachowania</h3>
                                <div class="behavior-stats">
                                    <div class="behavior-section">
                                        <h4>🔍 Wyszukiwanie</h4>
                                        <p>Zapytań: ${report.behavior.searchStats.totalQueries}</p>
                                        <p>Unikalnych: ${report.behavior.searchStats.uniqueQueries}</p>
                                    </div>
                                    <div class="behavior-section">
                                        <h4>📑 Interakcje</h4>
                                        ${generateInteractionStatsHTML(report.behavior.interactionTypes)}
                                    </div>
                                </div>
                            </div>

                            <div class="analytics-panel" data-panel="recommendations">
                                <h3>Personalne rekomendacje</h3>
                                <div class="recommendations-list">
                                    ${generateRecommendationsHTML(report.recommendations)}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="analytics-footer">
                        <button class="btn btn-primary" onclick="exportAnalyticsData()">Eksportuj dane</button>
                        <button class="btn btn-secondary" onclick="clearAnalyticsData()">Wyczyść historię</button>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);

        // Handle modal interactions
        const modal = document.querySelector('.analytics-modal-overlay');
        const closeBtn = modal.querySelector('.analytics-close');
        const tabs = modal.querySelectorAll('.analytics-tab');
        const panels = modal.querySelectorAll('.analytics-panel');

        closeBtn.addEventListener('click', () => modal.remove());
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                panels.forEach(p => p.classList.remove('active'));

                tab.classList.add('active');
                const panelName = tab.dataset.tab;
                modal.querySelector(`[data-panel="${panelName}"]`).classList.add('active');
            });
        });
    }

    // Generate activity chart HTML
    function generateActivityChart() {
        const last14Days = [];
        const now = new Date();

        for (let i = 13; i >= 0; i--) {
            const date = new Date(now);
            date.setDate(date.getDate() - i);

            const dayStr = date.toISOString().split('T')[0];
            const sessions = analyticsData.sessions.filter(s =>
                s.startTime.split('T')[0] === dayStr
            ).length;

            last14Days.push({ date: dayStr, sessions });
        }

        const maxSessions = Math.max(...last14Days.map(d => d.sessions), 1);

        return last14Days.map(day => `
            <div class="activity-bar">
                <div class="activity-fill" style="height: ${(day.sessions / maxSessions) * 100}%"
                     title="${day.date}: ${day.sessions} sesji"></div>
                <span class="activity-date">${day.date.split('-')[2]}</span>
            </div>
        `).join('');
    }

    // Generate learning progress HTML
    function generateLearningProgressHTML(learningData) {
        return Object.entries(learningData).map(([moduleId, stats]) => {
            const moduleTitle = daneKursu?.moduly?.find(m => m.id == moduleId)?.tytul || `Moduł ${moduleId}`;
            const timeMinutes = Math.round(stats.timeSpent / 1000 / 60);

            return `
                <div class="learning-module">
                    <div class="module-header">
                        <span class="module-title">${moduleTitle}</span>
                        <span class="module-status ${stats.completed ? 'completed' : 'in-progress'}">
                            ${stats.completed ? '✅ Ukończony' : '📚 W trakcie'}
                        </span>
                    </div>
                    <div class="module-stats">
                        <span>⏱️ ${timeMinutes} min</span>
                        <span>👁️ ${stats.visits} odwiedzin</span>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Generate interaction stats HTML
    function generateInteractionStatsHTML(interactionTypes) {
        return Object.entries(interactionTypes).map(([type, count]) => `
            <div class="interaction-stat">
                <span class="interaction-type">${type}</span>
                <span class="interaction-count">${count}</span>
            </div>
        `).join('');
    }

    // Generate recommendations HTML
    function generateRecommendationsHTML(recommendations) {
        if (recommendations.length === 0) {
            return '<div class="no-recommendations">🎉 Świetnie! Nie mamy żadnych rekomendacji - kontynuuj dobrą pracę!</div>';
        }

        return recommendations.map(rec => `
            <div class="recommendation ${rec.priority}">
                <div class="recommendation-header">
                    <span class="recommendation-title">${rec.title}</span>
                    <span class="recommendation-priority priority-${rec.priority}">
                        ${rec.priority === 'high' ? '🔴' : rec.priority === 'medium' ? '🟡' : '🟢'}
                    </span>
                </div>
                <p class="recommendation-description">${rec.description}</p>
            </div>
        `).join('');
    }

    // Add analytics button to sidebar
    function addAnalyticsButton() {
        const sidebar = document.querySelector('.sidebar');
        if (!sidebar) return;

        const analyticsBtn = document.createElement('button');
        analyticsBtn.id = 'analytics-btn';
        analyticsBtn.className = 'analytics-btn';
        analyticsBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 3v18h18"/>
                <path d="M9 9l4 4 4-4"/>
                <circle cx="9" cy="9" r="2"/>
                <circle cx="13" cy="13" r="2"/>
                <circle cx="17" cy="9" r="2"/>
            </svg>
            Analityka nauki
        `;

        // Find the position to insert (before theme toggle)
        const themeBtn = sidebar.querySelector('#theme-toggle-btn');
        if (themeBtn) {
            sidebar.insertBefore(analyticsBtn, themeBtn);
        } else {
            sidebar.appendChild(analyticsBtn);
        }

        analyticsBtn.addEventListener('click', showAnalyticsDashboard);
    }

    // Export analytics data
    function exportAnalyticsData() {
        const report = generateAnalyticsReport();
        const exportData = {
            generatedAt: new Date().toISOString(),
            userData: {
                name: localStorage.getItem('userName'),
                totalSessions: analyticsData.sessions.length,
                firstSession: analyticsData.sessions[0]?.startTime
            },
            report,
            rawData: analyticsData
        };

        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `analityka-nauki-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        showInAppNotification('📊 Eksport zakończony', 'Dane analityczne zostały wyeksportowane do pliku JSON');
    }

    // Clear analytics data
    function clearAnalyticsData() {
        if (confirm('Czy na pewno chcesz wyczyścić wszystkie dane analityczne? Ta operacja jest nieodwracalna.')) {
            analyticsData = {
                sessions: [],
                interactions: [],
                learning: { timeSpent: {}, visits: {}, completions: {}, scores: {} },
                behavior: { navigationPatterns: [], searchQueries: [], bookmarks: [], preferredTheme: 'light', activeHours: {} }
            };

            localStorage.removeItem('analyticsData');
            localStorage.removeItem('currentSessionId');
            localStorage.removeItem('pageStartTime');
            localStorage.removeItem('currentPageKey');

            showInAppNotification('🗑️ Dane wyczyszczone', 'Wszystkie dane analityczne zostały usunięte');

            // Close modal if open
            const modal = document.querySelector('.analytics-modal-overlay');
            if (modal) modal.remove();

            // Restart analytics
            initializeAnalytics();
        }
    }

    // Helper functions
    function generateSessionId() {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    function generateInteractionId() {
        return 'interaction_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    function getDeviceInfo() {
        return {
            type: /Mobi|Android/i.test(navigator.userAgent) ? 'mobile' : 'desktop',
            screen: {
                width: screen.width,
                height: screen.height
            },
            viewport: {
                width: window.innerWidth,
                height: window.innerHeight
            }
        };
    }

    function scheduleAnalyticsReports() {
        // Schedule weekly summary (every 7 days)
        const lastReportDate = localStorage.getItem('lastAnalyticsReport');
        const now = new Date();

        if (!lastReportDate || (now - new Date(lastReportDate)) > 7 * 24 * 60 * 60 * 1000) {
            setTimeout(() => {
                showWeeklySummary();
                localStorage.setItem('lastAnalyticsReport', now.toISOString());
            }, 5000); // Show after 5 seconds
        }
    }

    function showWeeklySummary() {
        const report = generateAnalyticsReport();
        const engagement = report.engagement;

        showInAppNotification(
            '📊 Tygodniowe podsumowanie',
            `W ostatnim tygodniu odbyłeś ${engagement.sessionsLast7Days} sesji nauki. ${
                engagement.sessionsLast7Days >= 3 ? 'Świetna regularność!' : 'Spróbuj uczyć się częściej.'
            }`
        );
    }

    // Override existing functions to include analytics tracking
    const originalWyswietlRozdzial = wyswietlRozdzial;
    window.wyswietlRozdzial = function(modulIndex, rozdzialIndex) {
        trackPageView(modulIndex, rozdzialIndex);
        return originalWyswietlRozdzial.call(this, modulIndex, rozdzialIndex);
    };

    const originalCompleteChapter = completeChapter;
    window.completeChapter = function(moduleIndex, chapterIndex) {
        trackCompletion('chapter', moduleIndex, chapterIndex);
        return originalCompleteChapter.call(this, moduleIndex, chapterIndex);
    };

    const originalCompleteModule = completeModule;
    window.completeModule = function(moduleIndex) {
        trackCompletion('module', moduleIndex);
        return originalCompleteModule.call(this, moduleIndex);
    };

    // Initialize analytics when the app starts
    initializeAnalytics();

    // Make analytics functions globally available for HTML onclick handlers
    window.exportAnalyticsData = exportAnalyticsData;
    window.clearAnalyticsData = clearAnalyticsData;
});