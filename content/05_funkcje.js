// Dział 5: Funkcje w zapytaniach – tekstowe, liczbowe, daty, warunkowe
CH({
  id: 'funkcje', icon: { neutral: '🧮', bibliotekarz: '🖋️', recepcjonista: '🧮', skryba: '✒️' },
  name: { neutral: T('Funkcje w zapytaniach', 'Functions in queries'), bibliotekarz: T('Karty i daty zwrotów', 'Cards and due dates'), recepcjonista: T('Rachunki i terminy', 'Bills and dates'), skryba: T('Kaligrafia i kalendarz', 'Calligraphy and calendar') },
  topic: T('CONCAT, UPPER, LENGTH, SUBSTRING, ROUND, YEAR, DATEDIFF, DATE_ADD, DATE_FORMAT, IF, IFNULL, CASE', 'CONCAT, UPPER, LENGTH, SUBSTRING, ROUND, YEAR, DATEDIFF, DATE_ADD, DATE_FORMAT, IF, IFNULL, CASE'),
  ek: ['4.2', '4.4'],
  lessons: [
    LES('tekst', T('Funkcje tekstowe', 'String functions'), {
      theory: T(`
${TABLE(['Funkcja', 'Wynik', 'Przykład → wynik'], [
  ['<code>CONCAT(a, b, …)</code>', 'sklejenie napisów', "<code>CONCAT(imie, ' ', nazwisko)</code> → Anna Nowak"],
  ['<code>UPPER(s)</code>, <code>LOWER(s)</code>', 'wielkie / małe litery', "<code>UPPER('kapi')</code> → KAPI"],
  ['<code>CHAR_LENGTH(s)</code>', 'liczba znaków', "<code>CHAR_LENGTH('Łódź')</code> → 4"],
  ['<code>LENGTH(s)</code>', 'liczba <b>bajtów</b> (polskie litery to 2 bajty!)', "<code>LENGTH('Łódź')</code> → 7"],
  ['<code>LEFT(s, n)</code>, <code>RIGHT(s, n)</code>', 'n znaków z lewej / prawej', "<code>LEFT('Kraków', 3)</code> → Kra"],
  ['<code>SUBSTRING(s, start, ile)</code>', 'fragment od pozycji (liczonej od 1)', "<code>SUBSTRING('Solaris', 2, 3)</code> → ola"],
  ['<code>REPLACE(s, co, na_co)</code>', 'zamiana fragmentów', "<code>REPLACE('a-b-c', '-', '/')</code> → a/b/c"],
  ['<code>TRIM(s)</code>', 'usunięcie spacji z początku i końca', "<code>TRIM('  Kapi ')</code> → Kapi"],
])}
${SNIP("SELECT CONCAT(imie, ' ', nazwisko) AS czytelnik, UPPER(miasto) AS miasto\nFROM czytelnicy\nORDER BY nazwisko;", { db: 'biblioteka' })}
${SNIP("SELECT CONCAT(LEFT(imie, 1), '. ', nazwisko) AS podpis, CHAR_LENGTH(nazwisko) AS litery\nFROM goscie;", { db: 'hotel' })}
${WARN('<code>CONCAT</code> z <code>NULL</code> daje <code>NULL</code> – cały wynik znika. Użyj <code>CONCAT_WS(\' \', …)</code> albo <code>IFNULL</code>.')}`,
      `${TABLE(['Function', 'Result', 'Example → result'], [
  ['<code>CONCAT(a, b, …)</code>', 'joins strings', "<code>CONCAT(imie, ' ', nazwisko)</code> → Anna Nowak"],
  ['<code>UPPER(s)</code>, <code>LOWER(s)</code>', 'upper / lower case', "<code>UPPER('kapi')</code> → KAPI"],
  ['<code>CHAR_LENGTH(s)</code>', 'number of characters', "<code>CHAR_LENGTH('Łódź')</code> → 4"],
  ['<code>LENGTH(s)</code>', 'number of <b>bytes</b> (Polish letters take 2!)', "<code>LENGTH('Łódź')</code> → 7"],
  ['<code>LEFT(s, n)</code>, <code>RIGHT(s, n)</code>', 'n chars from the left / right', "<code>LEFT('Kraków', 3)</code> → Kra"],
  ['<code>SUBSTRING(s, start, len)</code>', 'a part from a position (counted from 1)', "<code>SUBSTRING('Solaris', 2, 3)</code> → ola"],
  ['<code>REPLACE(s, what, with)</code>', 'replaces parts', "<code>REPLACE('a-b-c', '-', '/')</code> → a/b/c"],
  ['<code>TRIM(s)</code>', 'removes leading/trailing spaces', "<code>TRIM('  Kapi ')</code> → Kapi"],
])}
${SNIP("SELECT CONCAT(imie, ' ', nazwisko) AS reader, UPPER(miasto) AS city\nFROM czytelnicy\nORDER BY nazwisko;", { db: 'biblioteka' })}
${SNIP("SELECT CONCAT(LEFT(imie, 1), '. ', nazwisko) AS signature, CHAR_LENGTH(nazwisko) AS letters\nFROM goscie;", { db: 'hotel' })}
${WARN('<code>CONCAT</code> with <code>NULL</code> gives <code>NULL</code> – the whole value disappears. Use <code>CONCAT_WS(\' \', …)</code> or <code>IFNULL</code>.')}`),
      ex: [EX(T('Inicjały gości', 'Guest initials'), "SELECT CONCAT(LEFT(imie, 1), LEFT(nazwisko, 1)) AS inicjaly, nazwisko FROM goscie ORDER BY nazwisko;", { db: 'hotel' })],
      tasks: [
        OUT(1, T('Co zwróci zapytanie?', 'What does it return?'), "SELECT CONCAT('Kapi', ' ', 'Pasta');", ['KapiPasta', "Kapi ' ' Pasta", 'Kapi+Pasta'], T('CONCAT skleja wszystkie argumenty, także spację w środku.', 'CONCAT joins all arguments, including the space.')),
        OUT(1, T('Co zwróci zapytanie?', 'What does it return?'), "SELECT UPPER('Kraków');", ['kraków', 'Kraków', 'KRAKOW'], T('UPPER zamienia wszystkie litery, także polskie, na wielkie.', 'UPPER upper-cases all letters, Polish ones too.')),
        OUT(2, T('Co zwróci zapytanie?', 'What does it return?'), "SELECT LENGTH('Łódź'), CHAR_LENGTH('Łódź');", ['+----------------+---------------------+\n| LENGTH(\'Łódź\') | CHAR_LENGTH(\'Łódź\') |\n+----------------+---------------------+\n|              4 |                   4 |\n+----------------+---------------------+', '+----------------+---------------------+\n| LENGTH(\'Łódź\') | CHAR_LENGTH(\'Łódź\') |\n+----------------+---------------------+\n|              4 |                   7 |\n+----------------+---------------------+'], T('W kodowaniu UTF-8 litery Ł, ó, ź zajmują po 2 bajty: LENGTH liczy bajty (7), CHAR_LENGTH – znaki (4).', 'In UTF-8 Ł, ó, ź take 2 bytes each: LENGTH counts bytes (7), CHAR_LENGTH characters (4).')),
        OUT(1, T('Co zwróci zapytanie?', 'What does it return?'), "SELECT SUBSTRING('Opactwo', 3, 4);", ['Opac', 'pactw', 'pact'], T('Od 3. znaku (a) 4 znaki: a-c-t-w.', 'From the 3rd char (a), 4 chars: a-c-t-w.')),
        OUT(2, T('Co zwróci zapytanie?', 'What does it return?'), "SELECT CONCAT(imie, ' ', email) FROM goscie WHERE id = 2;", ['Paweł', 'Paweł NULL', "Paweł ''"], T('Gość nr 2 nie ma e-maila – CONCAT z NULL daje NULL.', 'Guest 2 has no e-mail – CONCAT with NULL is NULL.'), { db: 'hotel' }),
        CODE(1, T('Pokaż imię i nazwisko autorów w <b>jednej kolumnie</b> o nazwie <code>autor</code> (ze spacją pomiędzy).', 'Show authors\' first and last names in <b>one column</b> named <code>autor</code> (space between).'), "SELECT CONCAT(imie, ' ', nazwisko) AS autor FROM autorzy;", { db: 'biblioteka', names: true, must: ['concat'] }),
        CODE(1, T('Pokaż <code>nazwisko</code> gości zapisane <b>wielkimi literami</b> w kolumnie <code>NAZWISKO</code>.', 'Show guests\' <code>nazwisko</code> in <b>capitals</b> in a column named <code>NAZWISKO</code>.'), 'SELECT UPPER(nazwisko) AS NAZWISKO FROM goscie;', { db: 'hotel', names: true, must: ['upper'] }),
        CODE(2, T('Pokaż <code>tytul</code> rękopisów i liczbę <b>znaków</b> tytułu jako <code>dlugosc</code>, od najdłuższego tytułu.', 'Show <code>tytul</code> and its number of <b>characters</b> as <code>dlugosc</code>, longest first.'), 'SELECT tytul, CHAR_LENGTH(tytul) AS dlugosc FROM rekopisy ORDER BY dlugosc DESC;', { db: 'skryptorium', names: true, must: ['char_length'] }),
        CODE(2, T('Pokaż <code>nazwisko</code> i trzy pierwsze litery miasta czytelnika (kolumna <code>skrot</code>).', 'Show <code>nazwisko</code> and the first three letters of the city (column <code>skrot</code>).'), 'SELECT nazwisko, LEFT(miasto, 3) AS skrot FROM czytelnicy;', { db: 'biblioteka', names: true }),
        CODE(3, T('Utwórz podpisy gości w formie <code>N. Nowicka</code> (pierwsza litera imienia, kropka, spacja, nazwisko) w kolumnie <code>podpis</code>, posortowane alfabetycznie po podpisie.', 'Build guest signatures like <code>N. Nowicka</code> (initial, dot, space, surname) in column <code>podpis</code>, sorted by it.'), "SELECT CONCAT(LEFT(imie, 1), '. ', nazwisko) AS podpis FROM goscie ORDER BY podpis;", { db: 'hotel', names: true }),
        FILL(1, T('Uzupełnij: e-mail czytelnika małymi literami.', 'Fill in: the reader\'s e-mail in lower case.'), 'SELECT __{LOWER}__(email) FROM czytelnicy;', T('LOWER – małe litery.', 'LOWER – lower case.'), { db: 'biblioteka' }),
        BUG(2, T('Kolumna ma zawierać pełne imię i nazwisko ze spacją. Kliknij linię z błędem.', 'The column should hold the full name with a space. Click the wrong line.'), "SELECT CONCAT(imie, ' ', nazwisko) AS osoba\nFROM czytelnicy;", ["CONCAT(imie, ' ', nazwisko)", 'CONCAT(imie, nazwisko)'], T('Bez środkowego argumentu \' \' imię i nazwisko się skleją: AnnaNowak.', "Without ' ' the names glue together: AnnaNowak."), { db: 'biblioteka' }),
      ],
    }),
    LES('liczby', T('Funkcje liczbowe', 'Numeric functions'), {
      theory: T(`
${TABLE(['Funkcja', 'Działanie', 'Przykład → wynik'], [
  ['<code>ROUND(x, n)</code>', 'zaokrąglenie do n miejsc', '<code>ROUND(2.567, 2)</code> → 2.57'],
  ['<code>CEIL(x)</code> / <code>FLOOR(x)</code>', 'w górę / w dół do całości', '<code>CEIL(2.1)</code> → 3, <code>FLOOR(2.9)</code> → 2'],
  ['<code>TRUNCATE(x, n)</code>', 'obcięcie (bez zaokrąglania)', '<code>TRUNCATE(2.567, 1)</code> → 2.5'],
  ['<code>ABS(x)</code>', 'wartość bezwzględna', '<code>ABS(-5)</code> → 5'],
  ['<code>MOD(a, b)</code>, <code>a % b</code>', 'reszta z dzielenia', '<code>MOD(10, 3)</code> → 1'],
  ['<code>POW(a, b)</code>, <code>SQRT(x)</code>', 'potęga, pierwiastek', '<code>POW(2, 10)</code> → 1024'],
  ['<code>RAND()</code>', 'losowa liczba 0…1', '<code>ORDER BY RAND()</code> – losowa kolejność'],
])}
${SNIP("SELECT nazwa, cena, ROUND(cena * 1.23, 2) AS brutto, CEIL(cena) AS w_gore\nFROM produkty;", { db: 'sklep' })}`,
      `${TABLE(['Function', 'Does', 'Example → result'], [
  ['<code>ROUND(x, n)</code>', 'rounds to n places', '<code>ROUND(2.567, 2)</code> → 2.57'],
  ['<code>CEIL(x)</code> / <code>FLOOR(x)</code>', 'up / down to a whole number', '<code>CEIL(2.1)</code> → 3, <code>FLOOR(2.9)</code> → 2'],
  ['<code>TRUNCATE(x, n)</code>', 'cuts off (no rounding)', '<code>TRUNCATE(2.567, 1)</code> → 2.5'],
  ['<code>ABS(x)</code>', 'absolute value', '<code>ABS(-5)</code> → 5'],
  ['<code>MOD(a, b)</code>, <code>a % b</code>', 'remainder', '<code>MOD(10, 3)</code> → 1'],
  ['<code>POW(a, b)</code>, <code>SQRT(x)</code>', 'power, square root', '<code>POW(2, 10)</code> → 1024'],
  ['<code>RAND()</code>', 'random number 0…1', '<code>ORDER BY RAND()</code> – random order'],
])}
${SNIP("SELECT nazwa, cena, ROUND(cena * 1.23, 2) AS gross, CEIL(cena) AS up\nFROM produkty;", { db: 'sklep' })}`),
      tasks: [
        OUT(1, T('Co zwróci zapytanie?', 'What does it return?'), 'SELECT ROUND(3.14159, 2);', ['3.14159', '3.15', '3'], T('Dwa miejsca po przecinku: 3.14.', 'Two decimal places: 3.14.')),
        OUT(1, T('Co zwróci zapytanie?', 'What does it return?'), 'SELECT CEIL(4.01);', ['4', '4.01', '4.1'], T('CEIL zawsze w górę: 5.', 'CEIL always goes up: 5.')),
        OUT(2, T('Co zwróci zapytanie?', 'What does it return?'), 'SELECT FLOOR(-2.5);', ['-2', '2', '-2.5'], T('FLOOR w dół – dla liczb ujemnych to -3.', 'FLOOR goes down – for negatives that is -3.')),
        OUT(2, T('Co zwróci zapytanie?', 'What does it return?'), 'SELECT TRUNCATE(9.99, 1);', ['10.0', '10', '9.99'], T('TRUNCATE obcina bez zaokrąglania: 9.9.', 'TRUNCATE cuts without rounding: 9.9.')),
        OUT(1, T('Co zwróci zapytanie?', 'What does it return?'), 'SELECT MOD(17, 4);', ['4', '4.25', '0'], T('17 = 4·4 + 1.', '17 = 4·4 + 1.')),
        CODE(1, T('Pokaż <code>nazwa</code> produktów i cenę zaokrągloną do <b>pełnych złotych</b> jako <code>okragla</code>.', 'Show product <code>nazwa</code> and the price rounded to <b>whole zloty</b> as <code>okragla</code>.'), 'SELECT nazwa, ROUND(cena) AS okragla FROM produkty;', { db: 'sklep', names: true, must: ['round'] }),
        CODE(2, T('Pokaż <code>numer</code> pokoju i cenę doby powiększoną o 8% VAT, zaokrągloną do 2 miejsc, jako <code>z_vat</code>.', 'Show room <code>numer</code> and the nightly price plus 8% VAT, rounded to 2 places, as <code>z_vat</code>.'), 'SELECT numer, ROUND(cena_doba * 1.08, 2) AS z_vat FROM pokoje;', { db: 'hotel', names: true, must: ['round'] }),
        CODE(2, T('Pokaż <code>tytul</code> książek i liczbę potrzebnych <b>dni czytania</b> przy 50 stronach dziennie (zaokrąglij w górę) jako <code>dni</code>.', 'Show book <code>tytul</code> and <b>days of reading</b> at 50 pages a day (rounded up) as <code>dni</code>.'), 'SELECT tytul, CEIL(strony / 50) AS dni FROM ksiazki;', { db: 'biblioteka', names: true, must: ['ceil'] }),
        CODE(3, T('Pokaż <code>numer</code> pokoi o <b>parzystym</b> numerze (użyj reszty z dzielenia).', 'Show <code>numer</code> of rooms with an <b>even</b> number (use the remainder).'), 'SELECT numer FROM pokoje WHERE numer % 2 = 0;', { db: 'hotel', must: ['%|mod'] }),
        FILL(2, T('Uzupełnij: cena w euro (kurs 4.30) zaokrąglona do 2 miejsc.', 'Fill in: price in euro (rate 4.30) rounded to 2 places.'), 'SELECT nazwa, __{ROUND}__(cena / 4.30, __{2}__) AS euro FROM produkty;', T('ROUND(x, 2).', 'ROUND(x, 2).'), { db: 'sklep' }),
      ],
    }),
    LES('daty', T('Funkcje daty i czasu', 'Date and time functions'), {
      theory: T(`
${TABLE(['Funkcja', 'Wynik'], [
  ['<code>NOW()</code>, <code>CURDATE()</code>, <code>CURTIME()</code>', 'bieżąca data i czas / data / czas'],
  ['<code>YEAR(d)</code>, <code>MONTH(d)</code>, <code>DAY(d)</code>', 'rok, miesiąc, dzień z daty'],
  ['<code>DAYNAME(d)</code>, <code>MONTHNAME(d)</code>', 'nazwa dnia / miesiąca (po angielsku; po <code>SET lc_time_names = \'pl_PL\'</code> – po polsku)'],
  ['<code>DATEDIFF(d1, d2)</code>', 'liczba dni między datami (d1 − d2)'],
  ['<code>DATE_ADD(d, INTERVAL n DAY)</code>, <code>DATE_SUB</code>', 'dodanie / odjęcie dni, miesięcy (MONTH), lat (YEAR)…'],
  ['<code>TIMESTAMPDIFF(YEAR, d1, d2)</code>', 'pełne lata (albo MONTH, DAY…) między datami – np. wiek'],
  ['<code>DATE_FORMAT(d, \'%d.%m.%Y\')</code>', 'data w wybranym formacie: %d dzień, %m miesiąc, %Y rok, %H:%i godzina'],
])}
${SNIP("SELECT nazwisko, przyjazd, wyjazd, DATEDIFF(wyjazd, przyjazd) AS noce\nFROM rezerwacje JOIN goscie ON goscie.id = rezerwacje.gosc_id;", { db: 'hotel' })}
${SNIP("SELECT imie, nazwisko, TIMESTAMPDIFF(YEAR, data_urodzenia, CURDATE()) AS wiek,\n       DATE_FORMAT(data_zapisu, '%d.%m.%Y') AS zapisany\nFROM czytelnicy;", { db: 'biblioteka' })}
${KEY('W aplikacji zegar serwera ustawiony jest na <b>15 czerwca 2026, 10:00</b> – dzięki temu wyniki z <code>CURDATE()</code> i <code>NOW()</code> są w zadaniach zawsze takie same.')}`,
      `${TABLE(['Function', 'Result'], [
  ['<code>NOW()</code>, <code>CURDATE()</code>, <code>CURTIME()</code>', 'current date & time / date / time'],
  ['<code>YEAR(d)</code>, <code>MONTH(d)</code>, <code>DAY(d)</code>', 'year, month, day of a date'],
  ['<code>DAYNAME(d)</code>, <code>MONTHNAME(d)</code>', 'name of the day / month'],
  ['<code>DATEDIFF(d1, d2)</code>', 'number of days between dates (d1 − d2)'],
  ['<code>DATE_ADD(d, INTERVAL n DAY)</code>, <code>DATE_SUB</code>', 'add / subtract days, months (MONTH), years (YEAR)…'],
  ['<code>TIMESTAMPDIFF(YEAR, d1, d2)</code>', 'whole years (or MONTH, DAY…) between dates – e.g. age'],
  ['<code>DATE_FORMAT(d, \'%d.%m.%Y\')</code>', 'a date in a chosen format: %d day, %m month, %Y year, %H:%i time'],
])}
${SNIP("SELECT nazwisko, przyjazd, wyjazd, DATEDIFF(wyjazd, przyjazd) AS nights\nFROM rezerwacje JOIN goscie ON goscie.id = rezerwacje.gosc_id;", { db: 'hotel' })}
${SNIP("SELECT imie, nazwisko, TIMESTAMPDIFF(YEAR, data_urodzenia, CURDATE()) AS age,\n       DATE_FORMAT(data_zapisu, '%d.%m.%Y') AS joined\nFROM czytelnicy;", { db: 'biblioteka' })}
${KEY('In the app the server clock is set to <b>15 June 2026, 10:00</b> – so <code>CURDATE()</code> and <code>NOW()</code> always give the same task results.')}`),
      ex: [EX(T('Termin zwrotu: 30 dni', 'Due date: 30 days'), "SELECT ksiazka_id, data_wypozyczenia, DATE_ADD(data_wypozyczenia, INTERVAL 30 DAY) AS termin\nFROM wypozyczenia WHERE data_zwrotu IS NULL;", { db: 'biblioteka' })],
      tasks: [
        OUT(1, T('Co zwróci zapytanie?', 'What does it return?'), "SELECT YEAR('2026-06-15');", ['06', '15', '2026-06'], T('YEAR wyciąga rok z daty.', 'YEAR extracts the year.')),
        OUT(1, T('Co zwróci zapytanie?', 'What does it return?'), "SELECT DATEDIFF('2026-06-20', '2026-06-15');", ['-5', '6', '20'], T('Od 15 do 20 czerwca jest 5 dni (pierwsza data minus druga).', 'From 15 to 20 June there are 5 days.')),
        OUT(2, T('Co zwróci zapytanie?', 'What does it return?'), "SELECT DATE_ADD('2026-01-31', INTERVAL 1 MONTH);", ['2026-03-03', '2026-02-31', '2026-03-01'], T('Luty 2026 ma 28 dni – MariaDB przycina datę do ostatniego dnia miesiąca: 2026-02-28.', 'Feb 2026 has 28 days – MariaDB clamps to the last day: 2026-02-28.')),
        OUT(2, T('Co zwróci zapytanie?', 'What does it return?'), "SELECT DATE_FORMAT('2026-06-05', '%d.%m.%Y');", ['2026.06.05', '5.6.2026', '05-06-2026'], T('%d – dzień 2-cyfrowo, %m – miesiąc, %Y – rok 4-cyfrowo.', '%d – 2-digit day, %m – month, %Y – 4-digit year.')),
        OUT(2, T('Co zwróci zapytanie? (zegar: 15.06.2026)', 'What does it return? (clock: 15.06.2026)'), "SELECT TIMESTAMPDIFF(YEAR, '2008-06-16', CURDATE());", ['18', '17.99', '19'], T('Urodziny wypadają dopiero 16 czerwca – osoba ma jeszcze pełne 17 lat.', 'The birthday is on 16 June – the person is still 17.')),
        CODE(1, T('Pokaż <code>imie</code>, <code>nazwisko</code> i <b>rok urodzenia</b> czytelników (kolumna <code>rok</code>).', 'Show <code>imie</code>, <code>nazwisko</code> and the <b>birth year</b> (column <code>rok</code>).'), 'SELECT imie, nazwisko, YEAR(data_urodzenia) AS rok FROM czytelnicy;', { db: 'biblioteka', names: true, must: ['year'] }),
        CODE(1, T('Pokaż <code>id</code> rezerwacji i liczbę nocy pobytu (<code>noce</code>) – różnica między wyjazdem a przyjazdem.', 'Show booking <code>id</code> and the number of nights (<code>noce</code>) – departure minus arrival.'), 'SELECT id, DATEDIFF(wyjazd, przyjazd) AS noce FROM rezerwacje;', { db: 'hotel', names: true, must: ['datediff'] }),
        CODE(2, T('Pokaż <code>imie</code>, <code>nazwisko</code> i <b>wiek</b> (pełne lata na dziś) czytelników jako <code>wiek</code>, od najmłodszego.', 'Show <code>imie</code>, <code>nazwisko</code> and <b>age</b> (whole years today) as <code>wiek</code>, youngest first.'), 'SELECT imie, nazwisko, TIMESTAMPDIFF(YEAR, data_urodzenia, CURDATE()) AS wiek FROM czytelnicy ORDER BY wiek;', { db: 'biblioteka', names: true, must: ['timestampdiff|datediff'] }),
        CODE(2, T('Pokaż <code>ksiazka_id</code> i <b>termin zwrotu</b> (data wypożyczenia + 21 dni) jako <code>termin</code> dla wypożyczeń, które nie zostały zwrócone.', 'Show <code>ksiazka_id</code> and the <b>due date</b> (loan date + 21 days) as <code>termin</code> for unreturned loans.'), 'SELECT ksiazka_id, DATE_ADD(data_wypozyczenia, INTERVAL 21 DAY) AS termin FROM wypozyczenia WHERE data_zwrotu IS NULL;', { db: 'biblioteka', names: true, must: ['date_add|interval'] }),
        CODE(2, T('Pokaż wszystkie kolumny rezerwacji z przyjazdem w <b>czerwcu</b> (dowolnego roku) – użyj funkcji MONTH.', 'Show all booking columns arriving in <b>June</b> (any year) – use MONTH.'), 'SELECT * FROM rezerwacje WHERE MONTH(przyjazd) = 6;', { db: 'hotel', must: ['month'] }),
        CODE(3, T('Pokaż <code>id</code> rezerwacji i datę przyjazdu w formacie <b>DD.MM.RRRR</b> jako <code>data</code>, tylko dla rezerwacji, które <b>jeszcze się nie rozpoczęły</b> (przyjazd po dzisiejszej dacie).', 'Show booking <code>id</code> and arrival as <b>DD.MM.YYYY</b> named <code>data</code>, only for bookings that <b>haven\'t started</b> (arrival after today).'), "SELECT id, DATE_FORMAT(przyjazd, '%d.%m.%Y') AS data FROM rezerwacje WHERE przyjazd > CURDATE();", { db: 'hotel', names: true, must: ['date_format', 'curdate|now'] }),
        FILL(1, T('Uzupełnij: miesiąc rozpoczęcia przepisywania.', 'Fill in: the month the copying started.'), 'SELECT rekopis_id, __{MONTH}__(data_rozpoczecia) FROM przepisania;', T('MONTH wyciąga numer miesiąca.', 'MONTH extracts the month number.'), { db: 'skryptorium' }),
        BUG(2, T('Kolumna <code>noce</code> pokazuje wartości ujemne. Kliknij linię z błędem.', 'Column <code>noce</code> shows negative values. Click the wrong line.'), 'SELECT id,\n       DATEDIFF(wyjazd, przyjazd) AS noce\nFROM rezerwacje;', ['DATEDIFF(wyjazd, przyjazd)', 'DATEDIFF(przyjazd, wyjazd)'], T('DATEDIFF(a, b) = a − b. Najpierw późniejsza data (wyjazd).', 'DATEDIFF(a, b) = a − b. Put the later date (departure) first.'), { db: 'hotel' }),
      ],
    }),
    LES('warunkowe', T('IF, IFNULL, CASE', 'IF, IFNULL, CASE'), {
      theory: T(`
${TABLE(['Funkcja', 'Działanie'], [
  ['<code>IF(warunek, a, b)</code>', 'a, gdy warunek prawdziwy, inaczej b'],
  ['<code>IFNULL(x, zamiennik)</code>', 'x, a gdy x jest NULL – zamiennik'],
  ['<code>COALESCE(a, b, c…)</code>', 'pierwsza wartość różna od NULL'],
  ['<code>CASE WHEN … THEN … ELSE … END</code>', 'wiele przypadków (jak „jeżeli – w przeciwnym razie jeżeli”)'],
])}
${SNIP("SELECT nazwisko, IFNULL(email, 'brak e-maila') AS kontakt,\n       IF(miasto = 'Kraków', 'miejscowy', 'przyjezdny') AS skad\nFROM czytelnicy;", { db: 'biblioteka' })}
${SNIP("SELECT numer, cena_doba,\n  CASE\n    WHEN cena_doba < 250 THEN 'ekonomiczny'\n    WHEN cena_doba < 500 THEN 'standard'\n    ELSE 'premium'\n  END AS klasa\nFROM pokoje;", { db: 'hotel' })}`,
      `${TABLE(['Function', 'Does'], [
  ['<code>IF(condition, a, b)</code>', 'a when the condition is true, otherwise b'],
  ['<code>IFNULL(x, replacement)</code>', 'x, or the replacement when x is NULL'],
  ['<code>COALESCE(a, b, c…)</code>', 'the first non-NULL value'],
  ['<code>CASE WHEN … THEN … ELSE … END</code>', 'several cases ("if – else if")'],
])}
${SNIP("SELECT nazwisko, IFNULL(email, 'no e-mail') AS contact,\n       IF(miasto = 'Kraków', 'local', 'visitor') AS origin\nFROM czytelnicy;", { db: 'biblioteka' })}
${SNIP("SELECT numer, cena_doba,\n  CASE\n    WHEN cena_doba < 250 THEN 'economy'\n    WHEN cena_doba < 500 THEN 'standard'\n    ELSE 'premium'\n  END AS class\nFROM pokoje;", { db: 'hotel' })}`),
      tasks: [
        OUT(1, T('Co zwróci zapytanie?', 'What does it return?'), "SELECT IF(5 > 3, 'tak', 'nie');", ['nie', '1', '5'], T('5 > 3 jest prawdą – zwracany jest drugi argument.', '5 > 3 is true – the second argument is returned.')),
        OUT(1, T('Co zwróci zapytanie?', 'What does it return?'), "SELECT IFNULL(NULL, 'zastępstwo');", ['NULL', "''", '0'], T('Pierwszy argument to NULL, więc wynikiem jest zamiennik.', 'The first argument is NULL, so the replacement is returned.')),
        OUT(2, T('Co zwróci zapytanie?', 'What does it return?'), 'SELECT COALESCE(NULL, NULL, 7, 9);', ['NULL', '9', '16'], T('COALESCE zwraca pierwszą wartość różną od NULL.', 'COALESCE returns the first non-NULL value.')),
        CODE(1, T('Pokaż <code>nazwisko</code> gości i telefon, a gdy go brak – napis <code>brak</code>. Kolumna: <code>telefon</code>.', 'Show guests\' <code>nazwisko</code> and phone, or <code>brak</code> when missing. Column: <code>telefon</code>.'), "SELECT nazwisko, IFNULL(telefon, 'brak') AS telefon FROM goscie;", { db: 'hotel', names: true, must: ['ifnull|coalesce'] }),
        CODE(2, T('Pokaż <code>id</code> rezerwacji i kolumnę <code>platnosc</code> z tekstem <code>opłacona</code> albo <code>do zapłaty</code> (na podstawie <code>zaplacono</code>).', 'Show booking <code>id</code> and column <code>platnosc</code> with <code>opłacona</code> or <code>do zapłaty</code> (based on <code>zaplacono</code>).'), "SELECT id, IF(zaplacono, 'opłacona', 'do zapłaty') AS platnosc FROM rezerwacje;", { db: 'hotel', names: true }),
        CODE(3, T('Pokaż <code>tytul</code> książek i kolumnę <code>grubosc</code>: <code>cienka</code> (poniżej 300 stron), <code>średnia</code> (300–599) i <code>gruba</code> (od 600).', 'Show book <code>tytul</code> and column <code>grubosc</code>: <code>cienka</code> (under 300 pages), <code>średnia</code> (300–599) and <code>gruba</code> (600+).'), "SELECT tytul, CASE WHEN strony < 300 THEN 'cienka' WHEN strony < 600 THEN 'średnia' ELSE 'gruba' END AS grubosc FROM ksiazki;", { db: 'biblioteka', names: true, must: ['case'] }),
        FILL(2, T('Uzupełnij: przydomek skryby albo napis „—”.', 'Fill in: the scribe\'s nickname or "—".'), "SELECT imie, __{IFNULL}__(przydomek, '—') FROM skrybowie;", T('IFNULL podmienia NULL.', 'IFNULL replaces NULL.'), { db: 'skryptorium' }),
        BUG(3, T('Pokoje od 500 zł mają być „premium”. Kliknij linię z błędem.', 'Rooms from 500 should be "premium". Click the wrong line.'), "SELECT numer,\n  CASE\n    WHEN cena_doba < 500 THEN 'standard'\n    ELSE 'premium'\n  END AS klasa\nFROM pokoje;", ["WHEN cena_doba < 500 THEN 'standard'", "WHEN cena_doba > 500 THEN 'standard'"], T('Odwrócony warunek – drogie pokoje dostałyby etykietę standard.', 'Reversed condition – expensive rooms would be labelled standard.'), { db: 'hotel' }),
      ],
    }),
  ],
});
