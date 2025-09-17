document.addEventListener('DOMContentLoaded', () => {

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

        // Handle start button click
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                const name = nameInput.value.trim();
                if (name.length > 0) {
                    // Validate name (basic check)
                    if (name.length < 2) {
                        nameInput.style.borderColor = '#ef4444';
                        nameInput.focus();
                        return;
                    }

                    // Save user data
                    localStorage.setItem('userName', name);
                    localStorage.setItem('hasStartedCourse', 'true');

                    // Show transition animation and start course
                    startBtn.disabled = true;
                    startBtn.innerHTML = '<span>Ładujemy kurs...</span>';

                    setTimeout(() => {
                        showMainCourse(name);
                    }, 800);
                } else {
                    // Show error state
                    nameInput.style.borderColor = '#ef4444';
                    nameInput.placeholder = 'Proszę wpisać imię';
                    nameInput.focus();
                }
            });
        }

        // Handle Enter key in name input
        if (nameInput) {
            nameInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    startBtn.click();
                }
            });

            // Reset error state on input
            nameInput.addEventListener('input', () => {
                nameInput.style.borderColor = '#e5e7eb';
                nameInput.placeholder = 'Wpisz swoje imię...';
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

        // Initialize course
        setTimeout(() => {
            initializeCourse();
        }, 600);

        // Handle logout button
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', returnToIntro);
        }
    }

    // Return to intro page function
    function returnToIntro() {
        // Clear user data
        localStorage.removeItem('userName');
        localStorage.removeItem('hasStartedCourse');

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
    }

    function generujAgende() {
        agendaElem.innerHTML = '';
        daneKursu.moduly.forEach((modul, indexModulu) => {
            const divModulu = document.createElement('div');
            divModulu.classList.add('modul-tytul');
            if (ukonczoneModuly.has(modul.id)) {
                divModulu.classList.add('modul-ukonczony');
            }
            divModulu.innerHTML = `<span>${modul.tytul}</span><span class="modul-status">✔</span>`;
            divModulu.addEventListener('click', () => wyswietlWprowadzenieModulu(indexModulu));
            agendaElem.appendChild(divModulu);
            const ul = document.createElement('ul');
            modul.rozdzialy.forEach((rozdzial, indexRozdzialu) => {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = '#';
                a.textContent = rozdzial.tytul;
                a.addEventListener('click', (e) => {
                    e.preventDefault();
                    wyswietlRozdzial(indexModulu, indexRozdzialu);
                });
                li.appendChild(a);
                ul.appendChild(li);
            });
            agendaElem.appendChild(ul);
        });
    }
    // --- POCZĄTEK NOWEJ FUNKCJI ---
    function wyswietlWprowadzenieModulu(indexModulu) {
        const modul = daneKursu.moduly[indexModulu];
        // Użyj pola "wprowadzenie", jeśli istnieje. Jeśli nie, pokaż domyślną treść.
        trescRozdzialuElem.innerHTML = modul.wprowadzenie || `<h1>${modul.tytul}</h1><p>Wybierz rozdział, aby kontynuować.</p>`;

        // Przewiń na górę treści
        const contentElement = document.querySelector('.content');
        if (contentElement) {
            contentElement.scrollTop = 0;
            contentElement.scrollLeft = 0;
        }

        // Zdejmij zaznaczenie ze wszystkich aktywnych rozdziałów i modułów
        document.querySelectorAll('#agenda a').forEach(a => a.classList.remove('aktywny'));
        document.querySelectorAll('.modul-tytul').forEach(div => div.classList.remove('aktywny-modul'));

        // Zaznacz kliknięty moduł jako aktywny
        agendaElem.querySelectorAll('.modul-tytul')[indexModulu].classList.add('aktywny-modul');
    }
    // --- KONIEC NOWEJ FUNKCJI ---

    function wyswietlRozdzial(indexModulu, indexRozdzialu) {
        const modul = daneKursu.moduly[indexModulu];
        const rozdzial = modul.rozdzialy[indexRozdzialu];
        aktywnyModulId = modul.id;
        trescRozdzialuElem.innerHTML = rozdzial.tresc;

        // Przewiń na górę treści
        const contentElement = document.querySelector('.content');
        if (contentElement) {
            contentElement.scrollTop = 0;
            contentElement.scrollLeft = 0;
        }

        // Zaznacza aktywny link w agendzie
        document.querySelectorAll('#agenda a').forEach(a => a.classList.remove('aktywny'));
        document.querySelectorAll('.modul-tytul').forEach(div => div.classList.remove('aktywny-modul'));
        agendaElem.querySelectorAll('ul')[indexModulu].querySelectorAll('a')[indexRozdzialu].classList.add('aktywny');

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

    function ukonczModul() {
        if (aktywnyModulId && !ukonczoneModuly.has(aktywnyModulId)) {
            // Ten fragment jest kluczowy do ukrycia przycisku po kliknięciu
            const przyciskUkoncz = trescRozdzialuElem.querySelector('#przycisk-ukoncz');
            if (przyciskUkoncz) przyciskUkoncz.style.display = 'none';
            
            ukonczoneModuly.add(aktywnyModulId);
            localStorage.setItem('ukonczoneModuly', JSON.stringify([...ukonczoneModuly]));
            generujAgende();
            alert(`Gratulacje! Ukończyłeś moduł: ${daneKursu.moduly.find(m => m.id === aktywnyModulId).tytul}`);
        }
    }
});