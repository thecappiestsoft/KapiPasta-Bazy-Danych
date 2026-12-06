// Dział 6: INSERT – wstawianie rekordów
CH({
  id: 'insert', icon: { neutral: '➕', bibliotekarz: '📥', recepcjonista: '🛎️', skryba: '🪶' },
  name: { neutral: T('INSERT – dodawanie danych', 'INSERT – adding data'), bibliotekarz: T('Nowe nabytki', 'New acquisitions'), recepcjonista: T('Meldunek gości', 'Checking guests in'), skryba: T('Nowe karty kroniki', 'New pages of the chronicle') },
  topic: T('INSERT INTO … VALUES, lista kolumn, wiele wierszy, AUTO_INCREMENT, DEFAULT, NULL, INSERT … SELECT, błędy', 'INSERT INTO … VALUES, column list, many rows, AUTO_INCREMENT, DEFAULT, NULL, INSERT … SELECT, errors'),
  ek: ['4.2', '4.5', '4.7'],
  lessons: [
    LES('ins1', T('INSERT INTO … VALUES', 'INSERT INTO … VALUES'), {
      theory: T(`
<p>${C('INSERT')} dodaje do tabeli <b>nowy wiersz</b>. Najbezpieczniej podać listę kolumn i odpowiadające im wartości:</p>
${SNIP("INSERT INTO autorzy (imie, nazwisko, kraj)\nVALUES ('Bolesław', 'Leśmian', 'Polska');", { db: 'biblioteka' })}
<ul><li>wartości podajesz <b>w tej samej kolejności</b> co kolumny,</li>
<li>pominięte kolumny dostają wartość <b>domyślną</b> (${C('DEFAULT')}), <code>NULL</code> albo kolejny numer <code>AUTO_INCREMENT</code>,</li>
<li>bez listy kolumn trzeba podać wartości <b>wszystkich</b> kolumn w kolejności z tabeli (dla id wpisz <code>NULL</code>),</li>
<li>napisy i daty w apostrofach, liczby bez nich, brak wartości – <code>NULL</code>.</li></ul>
${SNIP("INSERT INTO autorzy VALUES (NULL, 'Jan', 'Brzechwa', 'Polska');\nSELECT * FROM autorzy ORDER BY id DESC LIMIT 2;", { db: 'biblioteka' })}
${KEY('Po wstawieniu numer nadany przez AUTO_INCREMENT pokaże funkcja <code>LAST_INSERT_ID()</code>.')}
${EXAM('W INF.03 polecenie brzmi zwykle: „Dodaj do tabeli … rekord z danymi: …” – zapisz jedno zapytanie INSERT z listą kolumn.')}`,
      `<p>${C('INSERT')} adds a <b>new row</b>. The safest form names the columns and gives matching values:</p>
${SNIP("INSERT INTO autorzy (imie, nazwisko, kraj)\nVALUES ('Bolesław', 'Leśmian', 'Polska');", { db: 'biblioteka' })}
<ul><li>values go <b>in the same order</b> as the columns,</li>
<li>omitted columns get their <b>default</b> (${C('DEFAULT')}), <code>NULL</code> or the next <code>AUTO_INCREMENT</code> number,</li>
<li>without a column list you must give <b>all</b> columns in table order (use <code>NULL</code> for id),</li>
<li>strings and dates in quotes, numbers without, missing values – <code>NULL</code>.</li></ul>
${SNIP("INSERT INTO autorzy VALUES (NULL, 'Jan', 'Brzechwa', 'Polska');\nSELECT * FROM autorzy ORDER BY id DESC LIMIT 2;", { db: 'biblioteka' })}
${KEY('After an insert, <code>LAST_INSERT_ID()</code> shows the number given by AUTO_INCREMENT.')}
${EXAM('INF.03 usually says: "Add a record with data … to table …" – write one INSERT with a column list.')}`),
      ex: [EX(T('Nowy gość i sprawdzenie', 'A new guest and a check'), "INSERT INTO goscie (imie, nazwisko, miasto) VALUES ('Kapi', 'Bara', 'Kraków');\nSELECT LAST_INSERT_ID();\nSELECT * FROM goscie WHERE nazwisko = 'Bara';", { db: 'hotel' })],
      tasks: [
        QZ(1, T('Które polecenie dodaje nowy wiersz do tabeli?', 'Which statement adds a new row?'), ['INSERT INTO', 'ADD ROW', 'UPDATE', 'CREATE ROW'], T('INSERT INTO tabela (kolumny) VALUES (wartości).', 'INSERT INTO table (columns) VALUES (values).')),
        QZ(1, T('Co dostanie kolumna z <code>AUTO_INCREMENT</code>, jeśli pominiesz ją w INSERT?', 'What does an <code>AUTO_INCREMENT</code> column get if omitted?'), [T('Kolejny wolny numer', 'The next free number'), T('Zero', 'Zero'), 'NULL', T('Błąd 1364', 'Error 1364')], T('Serwer nadaje kolejny numer – dlatego id zwykle się pomija.', 'The server assigns the next number – that is why id is usually omitted.')),
        QZ(2, T('Jak wstawić wiersz <b>bez</b> listy kolumn do tabeli <code>kategorie(id, nazwa)</code>?', 'How do you insert <b>without</b> a column list into <code>kategorie(id, nazwa)</code>?'), ["INSERT INTO kategorie VALUES (NULL, 'Reportaż');", "INSERT INTO kategorie VALUES ('Reportaż');", "INSERT kategorie = 'Reportaż';", "INSERT INTO kategorie (nazwa) = 'Reportaż';"], T('Bez listy kolumn trzeba podać wartości wszystkich kolumn – NULL dla id z AUTO_INCREMENT.', 'Without a list you give every column – NULL for the AUTO_INCREMENT id.')),
        OUT(1, T('Co pokaże serwer?', 'What does the server show?'), "INSERT INTO uslugi (nazwa, cena) VALUES ('Sauna', 60.00);", ['Query OK, 0 rows affected', 'Query OK, 2 rows affected', 'Empty set'], T('Wstawiono jeden wiersz.', 'One row was inserted.'), { db: 'hotel' }),
        OUT(2, T('Jaki numer nada AUTO_INCREMENT?', 'Which number will AUTO_INCREMENT give?'), "INSERT INTO kategorie (nazwa) VALUES ('Reportaż');\nSELECT LAST_INSERT_ID();", ['1', '6', '0'], T('W tabeli są kategorie 1–6, więc kolejna dostaje 7.', 'There are categories 1–6, the next one gets 7.'), { db: 'biblioteka' }),
        CODE(1, T('Dodaj do tabeli <code>uslugi</code> usługę <code>Sauna</code> w cenie <code>60.00</code> (id nada serwer).', 'Add service <code>Sauna</code> priced <code>60.00</code> to <code>uslugi</code> (the server assigns id).'), "INSERT INTO uslugi (nazwa, cena) VALUES ('Sauna', 60.00);", { db: 'hotel', must: ['insert'] }),
        CODE(1, T('Dodaj autora <b>Jan Brzechwa</b> z Polski do tabeli <code>autorzy</code>.', 'Add author <b>Jan Brzechwa</b> from Poland to <code>autorzy</code>.'), "INSERT INTO autorzy (imie, nazwisko, kraj) VALUES ('Jan', 'Brzechwa', 'Polska');", { db: 'biblioteka', must: ['insert'] }),
        CODE(2, T('Dodaj klasztor <b>Opactwo w Sulejowie</b> (miasto Sulejów, zakon cystersi, założony w 1176).', 'Add the monastery <b>Opactwo w Sulejowie</b> (city Sulejów, order cystersi, founded 1176).'), "INSERT INTO klasztory (nazwa, miasto, zakon, zalozony) VALUES ('Opactwo w Sulejowie', 'Sulejów', 'cystersi', 1176);", { db: 'skryptorium', must: ['insert'] }),
        CODE(2, T('Zarejestruj nowego czytelnika: <b>Kapi Bara</b> z Krakowa, e-mail <code>kapi@poczta.pl</code>, urodzony 2009-04-01, zapisany <b>dziś</b> (użyj funkcji <code>CURDATE()</code>).', 'Register reader <b>Kapi Bara</b> from Kraków, e-mail <code>kapi@poczta.pl</code>, born 2009-04-01, joined <b>today</b> (use <code>CURDATE()</code>).'), "INSERT INTO czytelnicy (imie, nazwisko, miasto, email, data_urodzenia, data_zapisu) VALUES ('Kapi', 'Bara', 'Kraków', 'kapi@poczta.pl', '2009-04-01', CURDATE());", { db: 'biblioteka', must: ['curdate|now'] }),
        FILL(1, T('Uzupełnij polecenie dodające kategorię „Komiks”.', 'Fill in the statement adding category "Komiks".'), "__{INSERT}__ INTO kategorie (nazwa) __{VALUES}__ ('Komiks');", T('INSERT INTO … VALUES (…).', 'INSERT INTO … VALUES (…).'), { db: 'biblioteka' }),
        BUG(1, T('INSERT kończy się błędem 1054. Kliknij linię z błędem.', 'The INSERT fails with error 1054. Click the wrong line.'), "INSERT INTO uslugi (nazwa, cena)\nVALUES ('Masaż', 120.00);", ["VALUES ('Masaż', 120.00);", 'VALUES (Masaż, 120.00);'], T('Napis bez apostrofów serwer bierze za nazwę kolumny.', 'An unquoted string is taken for a column name.'), { db: 'hotel' }),
      ],
    }),
    LES('ins2', T('Wiele wierszy, DEFAULT i NULL', 'Many rows, DEFAULT and NULL'), {
      theory: T(`
<p>Jednym poleceniem możesz wstawić <b>wiele wierszy</b> – kolejne nawiasy oddzielasz przecinkami:</p>
${SNIP("INSERT INTO uslugi (nazwa, cena) VALUES\n  ('Sauna', 60.00),\n  ('Masaż', 120.00),\n  ('Kajak', 50.00);", { db: 'hotel' })}
<ul><li>serwer odpowie <code>Records: 3  Duplicates: 0  Warnings: 0</code>,</li>
<li>jeśli którykolwiek wiersz jest błędny, <b>nie wstawi się żaden</b> (tabele InnoDB),</li>
<li>${C('DEFAULT')} w miejscu wartości = „użyj wartości domyślnej”, ${C('NULL')} = brak wartości (o ile kolumna na to pozwala).</li></ul>
${SNIP("INSERT INTO goscie (imie, nazwisko, miasto, kraj, telefon)\nVALUES ('Ola', 'Kapi', NULL, DEFAULT, NULL);\nSELECT * FROM goscie ORDER BY id DESC LIMIT 1;", { db: 'hotel' })}`,
      `<p>One statement can insert <b>many rows</b> – separate the parentheses with commas:</p>
${SNIP("INSERT INTO uslugi (nazwa, cena) VALUES\n  ('Sauna', 60.00),\n  ('Masaż', 120.00),\n  ('Kajak', 50.00);", { db: 'hotel' })}
<ul><li>the server answers <code>Records: 3  Duplicates: 0  Warnings: 0</code>,</li>
<li>if any row is wrong, <b>none is inserted</b> (InnoDB tables),</li>
<li>${C('DEFAULT')} as a value = "use the default", ${C('NULL')} = no value (if the column allows it).</li></ul>
${SNIP("INSERT INTO goscie (imie, nazwisko, miasto, kraj, telefon)\nVALUES ('Ola', 'Kapi', NULL, DEFAULT, NULL);\nSELECT * FROM goscie ORDER BY id DESC LIMIT 1;", { db: 'hotel' })}`),
      tasks: [
        QZ(1, T('Jak wstawić trzy wiersze jednym poleceniem?', 'How do you insert three rows in one statement?'), ["VALUES (…), (…), (…);", "VALUES (…); (…); (…);", T('Trzy razy VALUES w jednym poleceniu', 'Three VALUES in one statement'), T('Nie da się', 'Impossible')], T('Kolejne krotki oddzielamy przecinkami.', 'Separate the tuples with commas.')),
        QZ(2, T('Co się stanie, gdy w wielowierszowym INSERT trzeci wiersz zawiera błąd?', 'What happens if the third row of a multi-row INSERT is wrong?'), [T('Nie wstawi się żaden wiersz', 'No row is inserted'), T('Wstawią się dwa pierwsze', 'The first two are inserted'), T('Wstawią się wszystkie poza trzecim', 'All but the third are inserted'), T('Serwer poprawi błąd', 'The server fixes it')], T('Instrukcja jest atomowa – wykonuje się w całości albo wcale.', 'The statement is atomic – all or nothing.')),
        OUT(2, T('Jaki kraj zapisze się dla nowego gościa?', 'Which country is saved for the new guest?'), "INSERT INTO goscie (imie, nazwisko) VALUES ('Ola', 'Kapi');\nSELECT kraj FROM goscie WHERE nazwisko = 'Kapi';", ['NULL', "''", 'Kraków'], T('Kolumna kraj ma DEFAULT \'Polska\'.', 'Column kraj has DEFAULT \'Polska\'.'), { db: 'hotel' }),
        OUT(3, T('Co pokaże serwer?', 'What does the server show?'), "INSERT INTO goscie (imie, nazwisko) VALUES ('Ola', 'Kapi'), ('Jan', NULL);", ['Query OK, 1 row affected', 'Query OK, 2 rows affected', "ERROR 1364 (HY000): Field 'nazwisko' doesn't have a default value"], T('nazwisko jest NOT NULL – drugi wiersz jest błędny, więc nie wstawi się żaden (błąd 1048).', 'nazwisko is NOT NULL – the second row is invalid, so none is inserted (error 1048).'), { db: 'hotel' }),
        CODE(1, T('Dodaj jednym poleceniem trzy usługi: <b>Sauna</b> 60.00, <b>Masaż</b> 120.00, <b>Kajak</b> 50.00.', 'In one statement add three services: <b>Sauna</b> 60.00, <b>Masaż</b> 120.00, <b>Kajak</b> 50.00.'), "INSERT INTO uslugi (nazwa, cena) VALUES ('Sauna', 60.00), ('Masaż', 120.00), ('Kajak', 50.00);", { db: 'hotel', must: ['\\),\\s*\\('] }),
        CODE(2, T('Dodaj dwie kategorie produktów: <b>Nabiał</b> i <b>Mrożonki</b>.', 'Add two product categories: <b>Nabiał</b> and <b>Mrożonki</b>.'), "INSERT INTO kategorie (nazwa) VALUES ('Nabiał'), ('Mrożonki');", { db: 'sklep' }),
        CODE(2, T('Dodaj skrybę <b>Marcin</b> bez przydomka (NULL) do klasztoru nr 4, ze stażem 2 lata.', 'Add scribe <b>Marcin</b> without a nickname (NULL) to monastery 4, 2 years active.'), "INSERT INTO skrybowie (imie, przydomek, klasztor_id, staz) VALUES ('Marcin', NULL, 4, 2);", { db: 'skryptorium' }),
        CODE(3, T('Dodaj gościa <b>Anna Kapibara</b> z Poznania; kraj ma być wartością <b>domyślną</b> (użyj słowa DEFAULT), a telefon i e-mail – nieznane.', 'Add guest <b>Anna Kapibara</b> from Poznań; country must be the <b>default</b> (use DEFAULT), phone and e-mail unknown.'), "INSERT INTO goscie (imie, nazwisko, miasto, kraj, telefon, email) VALUES ('Anna', 'Kapibara', 'Poznań', DEFAULT, NULL, NULL);", { db: 'hotel', must: ['default'] }),
        BUG(2, T('Polecenie ma dodać dwa produkty, a serwer zgłasza błąd składni. Kliknij linię z błędem.', 'The statement should add two products but there is a syntax error. Click the wrong line.'), "INSERT INTO produkty (nazwa, kategoria_id, cena, stan) VALUES\n('Gruszki', 1, 4.99, 80),\n('Kiwi', 1, 1.20, 150);", ["('Gruszki', 1, 4.99, 80),", "('Gruszki', 1, 4.99, 80);"], T('Średnik kończy polecenie po pierwszym wierszu – drugi nawias zostaje bez INSERT.', 'The semicolon ends the statement after the first row.'), { db: 'sklep' }),
      ],
    }),
    LES('ins3', T('Błędy przy INSERT i INSERT … SELECT', 'INSERT errors and INSERT … SELECT'), {
      theory: T(`
<p>Serwer w trybie ścisłym (jak w XAMPP) <b>odrzuca</b> niepoprawne dane:</p>
${TABLE(['Błąd', 'Przyczyna'], [
  ['<code>1062 Duplicate entry … for key \'PRIMARY\'</code>', 'taki klucz główny (albo wartość UNIQUE) już istnieje'],
  ['<code>1048 Column … cannot be null</code>', 'NULL w kolumnie NOT NULL'],
  ['<code>1364 Field … doesn\'t have a default value</code>', 'pominięto kolumnę NOT NULL bez wartości domyślnej'],
  ['<code>1452 Cannot add or update a child row</code>', 'klucz obcy wskazuje nieistniejący wiersz'],
  ['<code>1136 Column count doesn\'t match value count</code>', 'inna liczba wartości niż kolumn'],
  ['<code>1406 Data too long</code> / <code>1264 Out of range</code>', 'napis za długi / liczba spoza zakresu typu'],
])}
<p>${C('INSERT … SELECT')} wstawia wiersze <b>pobrane zapytaniem</b> z innej tabeli:</p>
${SNIP("INSERT INTO zamowione_uslugi (rezerwacja_id, usluga_id, ilosc)\nSELECT id, 3, DATEDIFF(wyjazd, przyjazd) FROM rezerwacje WHERE pokoj_nr = 301;", { db: 'hotel' })}`,
      `<p>In strict mode (as in XAMPP) the server <b>rejects</b> invalid data:</p>
${TABLE(['Error', 'Cause'], [
  ['<code>1062 Duplicate entry … for key \'PRIMARY\'</code>', 'that primary key (or UNIQUE value) already exists'],
  ['<code>1048 Column … cannot be null</code>', 'NULL in a NOT NULL column'],
  ['<code>1364 Field … doesn\'t have a default value</code>', 'a NOT NULL column without a default was omitted'],
  ['<code>1452 Cannot add or update a child row</code>', 'a foreign key points at a missing row'],
  ['<code>1136 Column count doesn\'t match value count</code>', 'a different number of values than columns'],
  ['<code>1406 Data too long</code> / <code>1264 Out of range</code>', 'text too long / number out of range'],
])}
<p>${C('INSERT … SELECT')} inserts rows <b>read by a query</b> from another table:</p>
${SNIP("INSERT INTO zamowione_uslugi (rezerwacja_id, usluga_id, ilosc)\nSELECT id, 3, DATEDIFF(wyjazd, przyjazd) FROM rezerwacje WHERE pokoj_nr = 301;", { db: 'hotel' })}`),
      tasks: [
        OUT(1, T('Co pokaże serwer?', 'What does the server show?'), "INSERT INTO pokoje VALUES (101, 1, 'jedynka', 1, 200.00, 'parking');", ['Query OK, 1 row affected', "ERROR 1048 (23000): Column 'numer' cannot be null", 'ERROR 1136 (21S01): Column count doesn\'t match value count at row 1'], T('Pokój 101 już istnieje – zduplikowany klucz główny.', 'Room 101 already exists – duplicate primary key.'), { db: 'hotel' }),
        OUT(2, T('Co pokaże serwer?', 'What does the server show?'), "INSERT INTO uslugi (nazwa, cena) VALUES ('Sauna');", ['Query OK, 1 row affected', "ERROR 1364 (HY000): Field 'cena' doesn't have a default value", 'ERROR 1062 (23000): Duplicate entry'], T('Dwie kolumny, jedna wartość.', 'Two columns, one value.'), { db: 'hotel' }),
        OUT(2, T('Co pokaże serwer?', 'What does the server show?'), "INSERT INTO uslugi (nazwa) VALUES ('Sauna');", ['Query OK, 1 row affected', "ERROR 1048 (23000): Column 'cena' cannot be null", 'ERROR 1136 (21S01): Column count doesn\'t match value count at row 1'], T('cena jest NOT NULL i nie ma wartości domyślnej.', 'cena is NOT NULL with no default.'), { db: 'hotel' }),
        OUT(3, T('Co pokaże serwer?', 'What does the server show?'), "INSERT INTO pokoje VALUES (501, 5, 'jedynka', 300, 200.00, 'dach');", ['Query OK, 1 row affected', "ERROR 1406 (22001): Data too long for column 'widok' at row 1", "ERROR 1265 (01000): Data truncated for column 'typ' at row 1"], T('liczba_osob to TINYINT UNSIGNED (0–255) – 300 się nie zmieści.', 'liczba_osob is TINYINT UNSIGNED (0–255) – 300 doesn\'t fit.'), { db: 'hotel' }),
        QZ(2, T('Co oznacza błąd <code>1452 Cannot add or update a child row</code>?', 'What does error <code>1452 Cannot add or update a child row</code> mean?'), [T('Klucz obcy wskazuje wiersz, którego nie ma w tabeli nadrzędnej', 'The foreign key points at a row missing in the parent table'), T('Tabela jest pełna', 'The table is full'), T('Brak uprawnień', 'No privileges'), T('Za długi napis', 'The string is too long')], T('Np. książka z autor_id = 99, gdy nie ma autora 99.', 'E.g. a book with autor_id = 99 when author 99 doesn\'t exist.')),
        CODE(2, T('Zamów usługę <b>Parking</b> (id 3) dla rezerwacji nr 2, w ilości 1 sztuki.', 'Order the <b>Parking</b> service (id 3) for booking 2, quantity 1.'), 'INSERT INTO zamowione_uslugi (rezerwacja_id, usluga_id, ilosc) VALUES (2, 3, 1);', { db: 'hotel' }),
        CODE(3, T('Dla <b>każdej</b> rezerwacji pokoju 202 dopisz usługę <b>Śniadanie</b> (id 1) w ilości równej liczbie nocy – użyj <code>INSERT … SELECT</code>. (Rezerwacja nr 4 ma już śniadanie – pomiń ją warunkiem <code>id &lt;&gt; 4</code>.)', 'For <b>every</b> booking of room 202 add <b>Śniadanie</b> (id 1) with quantity = nights – use <code>INSERT … SELECT</code>. (Booking 4 already has it – skip it with <code>id &lt;&gt; 4</code>.)'), "INSERT INTO zamowione_uslugi (rezerwacja_id, usluga_id, ilosc) SELECT id, 1, DATEDIFF(wyjazd, przyjazd) FROM rezerwacje WHERE pokoj_nr = 202 AND id <> 4;", { db: 'hotel', must: ['insert[\\s\\S]*select'] }),
        CODE(3, T('Wypożycz książkę nr 6 czytelniczce o e-mailu <code>maja.k@poczta.pl</code> z dzisiejszą datą – id czytelnika pobierz podzapytaniem albo przez <code>INSERT … SELECT</code>.', 'Lend book 6 to the reader with e-mail <code>maja.k@poczta.pl</code> with today\'s date – get her id with a subquery or <code>INSERT … SELECT</code>.'), "INSERT INTO wypozyczenia (ksiazka_id, czytelnik_id, data_wypozyczenia) SELECT 6, id, CURDATE() FROM czytelnicy WHERE email = 'maja.k@poczta.pl';", { db: 'biblioteka', mustNot: ['\\b5\\s*,\\s*curdate'] }),
        CODE(1, T('Dodaj do bazy <code>szkola</code> przedmiot <b>Informatyka</b>.', 'Add the subject <b>Informatyka</b> to the <code>szkola</code> database.'), "INSERT INTO przedmioty (nazwa) VALUES ('Informatyka');", { db: 'szkola' }),
        CODE(2, T('Uczniowi nr <b>9</b> wystaw ocenę <b>5</b> z przedmiotu nr <b>1</b> z dzisiejszą datą.', 'Give student <b>9</b> a grade <b>5</b> in subject <b>1</b> dated today.'), 'INSERT INTO oceny (uczen_id, przedmiot_id, ocena, data_oceny) VALUES (9, 1, 5, CURDATE());', { db: 'szkola' }),
        OUT(3, T('Co pokaże serwer?', 'What does the server show?'), "INSERT INTO oceny (uczen_id, przedmiot_id, ocena, data_oceny) VALUES (1, 1, 7, '2026-06-01');", ['Query OK, 1 row affected', "ERROR 1264 (22003): Out of range value for column 'ocena' at row 1", "ERROR 1452 (23000): Cannot add or update a child row"], T('Ograniczenie CHECK (ocena BETWEEN 1 AND 6) odrzuca ocenę 7 (błąd 4025).', 'The CHECK (ocena BETWEEN 1 AND 6) constraint rejects 7 (error 4025).'), { db: 'szkola' }),
        BUG(2, T('Dodanie książki kończy się błędem 1452. Kliknij linię z błędem.', 'Adding a book fails with error 1452. Click the wrong line.'), "INSERT INTO ksiazki (tytul, autor_id, kategoria_id, cena)\nVALUES ('Opowieści z Ziemiomorza', 12, 2, 35.00);", ["('Opowieści z Ziemiomorza', 12, 2, 35.00)", "('Opowieści z Ziemiomorza', 21, 2, 35.00)"], T('Nie ma autora o id 21 – klucz obcy odrzuca wiersz.', 'There is no author 21 – the foreign key rejects the row.'), { db: 'biblioteka' }),
      ],
    }),
  ],
});
