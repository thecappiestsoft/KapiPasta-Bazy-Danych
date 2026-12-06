// Dział 2: Relacyjna baza danych – pojęcia, typy danych, klucze
CH({
  id: 'pojecia', icon: { neutral: '🧱', bibliotekarz: '🗂️', recepcjonista: '📋', skryba: '📚' },
  name: { neutral: T('Relacyjna baza danych', 'The relational database'), bibliotekarz: T('Karty katalogowe', 'Catalogue cards'), recepcjonista: T('Rejestr hotelu', 'The hotel register'), skryba: T('Porządek ksiąg', 'Order of the books') },
  topic: T('tabela, wiersz, kolumna, encja, atrybut, klucz główny i obcy, typy danych, cechy relacyjnej bazy', 'table, row, column, entity, attribute, primary and foreign key, data types, relational database features'),
  ek: ['1.1', '1.2', '1.5', '4.1'],
  lessons: [
    LES('tabela', T('Tabela, wiersz, kolumna', 'Table, row, column'), {
      theory: T(`
<p><b>Relacyjna baza danych</b> przechowuje dane w <b>tabelach</b> (relacjach). Każda tabela opisuje jeden rodzaj obiektów – książki, gości, rękopisy.</p>
${TABLE(['Pojęcie', 'Inna nazwa', 'Przykład w tabeli ksiazki'], [['<b>tabela</b>', 'relacja, encja (w projekcie)', 'cała tabela <code>ksiazki</code>'], ['<b>wiersz</b>', 'rekord, krotka', 'jedna książka: <i>Lalka, Prus, 1890…</i>'], ['<b>kolumna</b>', 'pole, atrybut', '<code>tytul</code>, <code>cena</code>'], ['<b>wartość</b>', 'dana', '<code>32.00</code>'], ['<b>schemat tabeli</b>', 'struktura', 'nazwy kolumn i ich typy']])}
${SNIP('SELECT * FROM ksiazki LIMIT 3;', { db: 'biblioteka' })}
<ul><li>wszystkie wartości w kolumnie mają ten sam <b>typ</b> (np. liczby całkowite albo tekst),</li>
<li>kolejność wierszy w tabeli nie ma znaczenia – porządek ustala dopiero ${C('ORDER BY')},</li>
<li>brak wartości zapisujemy jako ${C('NULL')} (to nie jest zero ani pusty napis!).</li></ul>`,
      `<p>A <b>relational database</b> stores data in <b>tables</b> (relations). Each table describes one kind of object – books, guests, manuscripts.</p>
${TABLE(['Term', 'Other name', 'Example in the books table'], [['<b>table</b>', 'relation, entity (in design)', 'the whole <code>ksiazki</code> table'], ['<b>row</b>', 'record, tuple', 'one book: <i>Lalka, Prus, 1890…</i>'], ['<b>column</b>', 'field, attribute', '<code>tytul</code>, <code>cena</code>'], ['<b>value</b>', 'datum', '<code>32.00</code>'], ['<b>table schema</b>', 'structure', 'column names and types']])}
${SNIP('SELECT * FROM ksiazki LIMIT 3;', { db: 'biblioteka' })}
<ul><li>all values in a column have the same <b>type</b> (e.g. integers or text),</li>
<li>row order in a table does not matter – only ${C('ORDER BY')} sets it,</li>
<li>a missing value is ${C('NULL')} (not zero, not an empty string!).</li></ul>`),
      ex: [EX(T('Struktura i dane tabeli', 'Structure and data of a table'), 'DESCRIBE goscie;\nSELECT * FROM goscie LIMIT 4;', { db: 'hotel' })],
      tasks: [
        QZ(1, T('Jak inaczej nazywa się <b>wiersz</b> tabeli?', 'Another name for a table <b>row</b>?'), [T('Rekord (krotka)', 'Record (tuple)'), T('Atrybut', 'Attribute'), T('Klucz', 'Key'), T('Relacja', 'Relation')], T('Wiersz = rekord = krotka; kolumna = pole = atrybut.', 'Row = record = tuple; column = field = attribute.')),
        QZ(1, T('Jak inaczej nazywa się <b>kolumna</b> tabeli?', 'Another name for a table <b>column</b>?'), [T('Atrybut (pole)', 'Attribute (field)'), T('Krotka', 'Tuple'), T('Indeks', 'Index'), T('Rekord', 'Record')], T('Kolumna opisuje jedną cechę obiektu, np. tytuł albo cenę.', 'A column describes one property, e.g. title or price.')),
        QZ(1, T('W modelu relacyjnym tabelę nazywa się także…', 'In the relational model a table is also called…'), [T('relacją', 'a relation'), T('krotką', 'a tuple'), T('zapytaniem', 'a query'), T('kursorem', 'a cursor')], T('Stąd nazwa „relacyjna baza danych” – dane są w relacjach (tabelach).', 'Hence "relational database" – data lives in relations (tables).')),
        QZ(1, T('Co oznacza <code>NULL</code> w komórce tabeli?', 'What does <code>NULL</code> in a cell mean?'), [T('Brak wartości (wartość nieznana)', 'No value (unknown)'), T('Liczbę zero', 'The number zero'), T('Pusty napis \'\'', 'An empty string \'\''), T('Błąd zapisu', 'A write error')], T('NULL to osobny „znacznik braku wartości” – różny od 0 i od \'\'.', 'NULL is a separate "no value" marker – different from 0 and \'\'.')),
        QZ(2, T('Czy kolejność wierszy w tabeli relacyjnej ma znaczenie?', 'Does row order matter in a relational table?'), [T('Nie – porządek wyniku ustala ORDER BY', 'No – ORDER BY sets the result order'), T('Tak – wiersze zawsze są w kolejności wstawiania', 'Yes – rows are always in insertion order'), T('Tak – wiersze są posortowane alfabetycznie', 'Yes – rows are sorted alphabetically'), T('Tylko w MySQL', 'Only in MySQL')], T('Relacja to zbiór krotek – zbiór nie ma kolejności.', 'A relation is a set of tuples – a set has no order.')),
        OUT(1, T('Ile wierszy (rekordów) ma tabela autorzy?', 'How many rows does autorzy have?'), 'SELECT COUNT(*) FROM autorzy;', ['10', '4', '18'], T('COUNT(*) liczy wiersze tabeli.', 'COUNT(*) counts rows.'), { db: 'biblioteka' }),
        OUT(1, T('Ile kolumn (atrybutów) ma tabela pokoje?', 'How many columns does pokoje have?'), 'SELECT * FROM pokoje;', ['10', '4', '5'], T('Tabela pokoje ma kolumny: numer, pietro, typ, liczba_osob, cena_doba, widok.', 'pokoje has: numer, pietro, typ, liczba_osob, cena_doba, widok.'), { db: 'hotel', show: 'ncols' }),
        CODE(1, T('Wyświetl strukturę tabeli <code>rekopisy</code> (kolumny i typy).', 'Show the structure of <code>rekopisy</code> (columns and types).'), 'DESCRIBE rekopisy;', { db: 'skryptorium' }),
      ],
    }),
    LES('klucze', T('Klucz główny i klucz obcy', 'Primary key and foreign key'), {
      theory: T(`
<p><b>Klucz główny</b> (${C('PRIMARY KEY')}) jednoznacznie identyfikuje każdy wiersz tabeli:</p>
<ul><li>wartości są <b>unikalne</b> – nie ma dwóch wierszy z tym samym kluczem,</li>
<li>nie może być ${C('NULL')},</li>
<li>zwykle to kolumna ${C('id')} z ${C('AUTO_INCREMENT')} – serwer sam nadaje kolejne numery,</li>
<li>klucz może składać się z kilku kolumn (<b>klucz złożony</b>), np. <code>(rezerwacja_id, usluga_id)</code>.</li></ul>
<p><b>Klucz obcy</b> (${C('FOREIGN KEY')}) to kolumna, która wskazuje klucz główny <b>innej</b> tabeli i tworzy <b>związek</b> (relację) między tabelami:</p>
${TABLE(['ksiazki.id', 'ksiazki.tytul', 'ksiazki.autor_id → autorzy.id'], [['4', 'Lalka', '3 → <i>Bolesław Prus</i>'], ['5', 'Solaris', '4 → <i>Stanisław Lem</i>']])}
${SNIP('DESCRIBE ksiazki;', { db: 'biblioteka' })}
${KEY('W kolumnie <b>Key</b> wyniku DESCRIBE: <code>PRI</code> – klucz główny, <code>UNI</code> – wartość unikalna, <code>MUL</code> – indeks (np. klucz obcy).')}
${WARN('Serwer pilnuje <b>integralności referencyjnej</b>: nie dodasz książki z <code>autor_id = 99</code>, jeśli nie ma autora 99, i nie usuniesz autora, który ma książki.')}`,
      `<p>A <b>primary key</b> (${C('PRIMARY KEY')}) identifies every row uniquely:</p>
<ul><li>values are <b>unique</b> – no two rows share a key,</li>
<li>it cannot be ${C('NULL')},</li>
<li>usually it is an ${C('id')} column with ${C('AUTO_INCREMENT')} – the server numbers rows itself,</li>
<li>a key can have several columns (a <b>composite key</b>), e.g. <code>(rezerwacja_id, usluga_id)</code>.</li></ul>
<p>A <b>foreign key</b> (${C('FOREIGN KEY')}) is a column pointing at the primary key of <b>another</b> table; it creates a <b>relationship</b> between tables:</p>
${TABLE(['ksiazki.id', 'ksiazki.tytul', 'ksiazki.autor_id → autorzy.id'], [['4', 'Lalka', '3 → <i>Bolesław Prus</i>'], ['5', 'Solaris', '4 → <i>Stanisław Lem</i>']])}
${SNIP('DESCRIBE ksiazki;', { db: 'biblioteka' })}
${KEY('In the <b>Key</b> column of DESCRIBE: <code>PRI</code> – primary key, <code>UNI</code> – unique, <code>MUL</code> – index (e.g. a foreign key).')}
${WARN('The server enforces <b>referential integrity</b>: you cannot add a book with <code>autor_id = 99</code> if author 99 doesn\'t exist, nor delete an author who has books.')}`),
      ex: [EX(T('Klucz obcy w praktyce', 'A foreign key in practice'), 'SELECT id, tytul, autor_id FROM ksiazki WHERE autor_id = 2;\nSELECT id, imie, nazwisko FROM autorzy WHERE id = 2;', { db: 'biblioteka' }), EX(T('Serwer pilnuje klucza obcego', 'The server guards the foreign key'), "INSERT INTO ksiazki (tytul, autor_id) VALUES ('Nieistniejący autor', 99);", { db: 'biblioteka', err: true })],
      tasks: [
        QZ(1, T('Jaka jest najważniejsza cecha klucza głównego?', 'The most important property of a primary key?'), [T('Jednoznacznie identyfikuje wiersz – wartości są unikalne i różne od NULL', 'Identifies a row uniquely – values are unique and not NULL'), T('Zawsze jest tekstem', 'It is always text'), T('Może się powtarzać', 'It may repeat'), T('Wskazuje inną tabelę', 'It points at another table')], T('PK = unikalny + NOT NULL.', 'PK = unique + NOT NULL.')),
        QZ(1, T('Co to jest klucz obcy?', 'What is a foreign key?'), [T('Kolumna wskazująca klucz główny innej tabeli', 'A column pointing at another table\'s primary key'), T('Klucz importowany z innego serwera', 'A key imported from another server'), T('Hasło użytkownika bazy', 'A database user password'), T('Klucz główny złożony z dwóch kolumn', 'A two-column primary key')], T('Klucz obcy tworzy związek między tabelami.', 'A foreign key creates a relationship between tables.')),
        QZ(1, T('Co robi <code>AUTO_INCREMENT</code>?', 'What does <code>AUTO_INCREMENT</code> do?'), [T('Serwer sam nadaje kolejne numery nowym wierszom', 'The server numbers new rows automatically'), T('Zwiększa wszystkie wartości o 1 przy każdym SELECT', 'Increases all values by 1 on every SELECT'), T('Sortuje tabelę', 'Sorts the table'), T('Tworzy kopię tabeli', 'Copies the table')], T('Gdy przy INSERT pominiesz id (albo wpiszesz NULL), dostaniesz kolejny wolny numer.', 'When you omit id (or give NULL) in INSERT, the next number is used.')),
        QZ(2, T('Co oznacza <code>MUL</code> w kolumnie Key wyniku DESCRIBE?', 'What does <code>MUL</code> in DESCRIBE\'s Key column mean?'), [T('Kolumna jest indeksowana i wartości mogą się powtarzać (np. klucz obcy)', 'The column is indexed and values may repeat (e.g. a foreign key)'), T('Klucz główny', 'Primary key'), T('Kolumna liczbowa', 'A numeric column'), T('Wartość wielokrotna (tablica)', 'A multi-value (array)')], T('PRI – klucz główny, UNI – unikalny, MUL – zwykły indeks.', 'PRI – primary, UNI – unique, MUL – plain index.')),
        QZ(2, T('Co to jest klucz złożony?', 'What is a composite key?'), [T('Klucz główny z kilku kolumn', 'A primary key made of several columns'), T('Klucz zaszyfrowany', 'An encrypted key'), T('Klucz obcy do dwóch tabel', 'A foreign key to two tables'), T('Kolumna typu TEXT', 'A TEXT column')], T('Np. w zamowione_uslugi klucz to (rezerwacja_id, usluga_id) – dopiero para jest unikalna.', 'E.g. in zamowione_uslugi the key is (rezerwacja_id, usluga_id) – only the pair is unique.')),
        QZ(2, T('Na czym polega integralność referencyjna?', 'What is referential integrity?'), [T('Klucz obcy może wskazywać tylko istniejący wiersz innej tabeli', 'A foreign key may only point at an existing row'), T('Każda tabela musi mieć tę samą liczbę wierszy', 'All tables must have equal row counts'), T('Nazwy kolumn muszą być unikalne w bazie', 'Column names must be unique in the database'), T('Dane są szyfrowane', 'Data is encrypted')], T('Dlatego serwer odrzuci książkę z nieistniejącym autorem (błąd 1452).', 'That is why the server rejects a book with a non-existent author (error 1452).')),
        QZ(2, T('Co pokaże kolumna <b>Key</b> wyniku <code>DESCRIBE ksiazki</code> dla pola <code>id</code>?', 'What does <b>Key</b> of <code>DESCRIBE ksiazki</code> show for <code>id</code>?'), ['PRI', 'MUL', 'UNI', 'NULL'], T('id jest kluczem głównym tabeli – PRI. Pole autor_id (klucz obcy) ma MUL.', 'id is the primary key – PRI. autor_id (a foreign key) has MUL.')),
        OUT(2, T('Co się stanie?', 'What happens?'), "INSERT INTO rezerwacje (gosc_id, pokoj_nr, przyjazd, wyjazd) VALUES (1, 999, '2026-07-01', '2026-07-02');", ['Query OK, 1 row affected', 'ERROR 1062 (23000): Duplicate entry \'999\' for key \'PRIMARY\'', 'ERROR 1146 (42S02): Table \'hotel.rezerwacje\' doesn\'t exist'], T('Pokoju 999 nie ma – klucz obcy pokoj_nr nie pozwoli na taki wiersz (błąd 1452).', 'There is no room 999 – the foreign key rejects the row (error 1452).'), { db: 'hotel' }),
        OUT(3, T('Co się stanie?', 'What happens?'), 'DELETE FROM autorzy WHERE id = 1;', ['Query OK, 1 row affected', 'Query OK, 0 rows affected', 'ERROR 1054 (42S22): Unknown column \'id\' in \'where clause\''], T('Autor 1 (Mickiewicz) ma książki – klucz obcy blokuje usunięcie rodzica (błąd 1451).', 'Author 1 has books – the foreign key blocks deleting the parent (error 1451).'), { db: 'biblioteka' }),
        CODE(2, T('Pokaż <code>id</code>, <code>tytul</code> i <code>autor_id</code> wszystkich książek – zobacz, jak klucz obcy łączy książkę z autorem.', 'Show <code>id</code>, <code>tytul</code> and <code>autor_id</code> of all books – see how the foreign key links a book to its author.'), 'SELECT id, tytul, autor_id FROM ksiazki;', { db: 'biblioteka' }),
        CODE(2, T('Pokaż strukturę tabeli <code>zamowione_uslugi</code> i zobacz, które kolumny tworzą klucz złożony.', 'Show the structure of <code>zamowione_uslugi</code> to see the composite key.'), 'DESCRIBE zamowione_uslugi;', { db: 'hotel' }),
      ],
    }),
    LES('typy', T('Typy danych w MySQL / MariaDB', 'Data types in MySQL / MariaDB'), {
      theory: T(`
<p>Każda kolumna ma <b>typ danych</b>. Dobór typu decyduje, co można w niej zapisać i ile miejsca to zajmie.</p>
${TABLE(['Grupa', 'Typy', 'Zastosowanie'], [
  ['liczby całkowite', '<code>TINYINT</code> (−128…127), <code>SMALLINT</code>, <code>INT</code> (±2,1 mld), <code>BIGINT</code>; dopisek <code>UNSIGNED</code> = tylko ≥ 0', 'id, liczba sztuk, rok, piętro'],
  ['liczby dziesiętne', '<code>DECIMAL(M,D)</code> – dokładne, <code>FLOAT</code>/<code>DOUBLE</code> – przybliżone', 'ceny i pieniądze → zawsze <code>DECIMAL(8,2)</code>'],
  ['tekst', '<code>CHAR(n)</code> – stała długość, <code>VARCHAR(n)</code> – do n znaków, <code>TEXT</code> – długi tekst', 'imię, tytuł, opis'],
  ['daty i czas', '<code>DATE</code> (RRRR-MM-DD), <code>TIME</code>, <code>DATETIME</code>, <code>TIMESTAMP</code>, <code>YEAR</code> (1901–2155)', 'data urodzenia, przyjazd'],
  ['wyliczeniowe', '<code>ENUM(\'a\',\'b\')</code> – jedna z listy, <code>SET</code> – kilka z listy', 'typ pokoju, status zamówienia'],
  ['logiczny', '<code>BOOLEAN</code> = <code>TINYINT(1)</code> (0/1)', 'zapłacono: tak/nie'],
])}
${SNIP('DESCRIBE pokoje;', { db: 'hotel' })}
${KEY('<code>DECIMAL(6,2)</code> to 6 cyfr razem, z czego 2 po przecinku – największa wartość to 9999.99.')}
${WARN('Typ <code>YEAR</code> obejmuje tylko lata 1901–2155 – rok wydania „Pana Tadeusza” (1834) trzeba zapisać jako <code>SMALLINT</code>.')}
${EXAM('W INF.03 często trzeba odczytać typ pola z rysunku struktury tabeli albo dobrać go w CREATE TABLE: liczba całkowita → INT, napis → VARCHAR/TEXT, data → DATE, kwota → DECIMAL.')}`,
      `<p>Every column has a <b>data type</b>. The type decides what you can store and how much space it takes.</p>
${TABLE(['Group', 'Types', 'Use'], [
  ['integers', '<code>TINYINT</code> (−128…127), <code>SMALLINT</code>, <code>INT</code> (±2.1 bn), <code>BIGINT</code>; <code>UNSIGNED</code> = only ≥ 0', 'id, quantity, year, floor'],
  ['decimals', '<code>DECIMAL(M,D)</code> – exact, <code>FLOAT</code>/<code>DOUBLE</code> – approximate', 'prices and money → always <code>DECIMAL(8,2)</code>'],
  ['text', '<code>CHAR(n)</code> – fixed length, <code>VARCHAR(n)</code> – up to n chars, <code>TEXT</code> – long text', 'name, title, description'],
  ['dates and time', '<code>DATE</code> (YYYY-MM-DD), <code>TIME</code>, <code>DATETIME</code>, <code>TIMESTAMP</code>, <code>YEAR</code> (1901–2155)', 'birth date, arrival'],
  ['enumerations', '<code>ENUM(\'a\',\'b\')</code> – one of a list, <code>SET</code> – several of a list', 'room type, order status'],
  ['boolean', '<code>BOOLEAN</code> = <code>TINYINT(1)</code> (0/1)', 'paid: yes/no'],
])}
${SNIP('DESCRIBE pokoje;', { db: 'hotel' })}
${KEY('<code>DECIMAL(6,2)</code> means 6 digits in total, 2 after the point – the largest value is 9999.99.')}
${WARN('<code>YEAR</code> only covers 1901–2155 – the year of “Pan Tadeusz” (1834) must be stored as <code>SMALLINT</code>.')}
${EXAM('In INF.03 you often read a field type from a picture of a table structure or choose it in CREATE TABLE: integer → INT, text → VARCHAR/TEXT, date → DATE, money → DECIMAL.')}`),
      ex: [EX(T('Daty i liczby dziesiętne', 'Dates and decimals'), "SELECT nazwisko, data_urodzenia, data_zapisu FROM czytelnicy LIMIT 3;\nSELECT tytul, cena FROM ksiazki WHERE cena > 40;", { db: 'biblioteka' })],
      tasks: [
        QZ(1, T('Jaki typ najlepiej nadaje się do przechowywania <b>ceny</b> w złotych?', 'Which type is best for a <b>price</b>?'), ['DECIMAL(8,2)', 'FLOAT', 'VARCHAR(10)', 'INT'], T('DECIMAL przechowuje liczbę dokładnie – bez błędów zaokrągleń typowych dla FLOAT.', 'DECIMAL is exact – no FLOAT rounding errors.')),
        QZ(1, T('Jaki typ wybierzesz dla <b>daty urodzenia</b>?', 'Which type for a <b>birth date</b>?'), ['DATE', 'VARCHAR(10)', 'YEAR', 'INT'], T('DATE przechowuje datę RRRR-MM-DD i pozwala liczyć różnice dat.', 'DATE stores YYYY-MM-DD and allows date arithmetic.')),
        QZ(1, T('Jaki typ wybierzesz dla <b>nazwiska</b>?', 'Which type for a <b>surname</b>?'), ['VARCHAR(40)', 'CHAR(255)', 'INT', 'DATE'], T('VARCHAR zajmuje tyle miejsca, ile ma tekst (do podanego limitu).', 'VARCHAR uses as much space as the text needs (up to the limit).')),
        QZ(1, T('Jaki jest zakres typu <code>TINYINT UNSIGNED</code>?', 'What is the range of <code>TINYINT UNSIGNED</code>?'), ['0 … 255', '−128 … 127', '0 … 65535', '0 … 9'], T('TINYINT to 1 bajt: ze znakiem −128…127, bez znaku 0…255.', 'TINYINT is 1 byte: signed −128…127, unsigned 0…255.')),
        QZ(2, T('Jaka jest największa wartość w kolumnie <code>DECIMAL(5,2)</code>?', 'The largest value in a <code>DECIMAL(5,2)</code> column?'), ['999.99', '99999.99', '99.99', '5.2'], T('5 cyfr razem, 2 po przecinku → 3 cyfry przed przecinkiem.', '5 digits total, 2 after the point → 3 before it.')),
        QZ(2, T('Czym różni się <code>CHAR(10)</code> od <code>VARCHAR(10)</code>?', 'How is <code>CHAR(10)</code> different from <code>VARCHAR(10)</code>?'), [T('CHAR zawsze zajmuje 10 znaków (dopełnia spacjami), VARCHAR tyle, ile tekst', 'CHAR always takes 10 chars (padded), VARCHAR only what the text needs'), T('CHAR mieści tylko cyfry', 'CHAR holds only digits'), T('VARCHAR nie może mieć polskich znaków', 'VARCHAR cannot hold Polish letters'), T('Nie różnią się', 'No difference')], T('CHAR jest dobry dla kodów stałej długości, np. CHAR(2) na kod kraju.', 'CHAR suits fixed-length codes, e.g. CHAR(2) for a country code.')),
        QZ(2, T('Kiedy warto użyć typu <code>ENUM</code>?', 'When is <code>ENUM</code> useful?'), [T('Gdy wartość musi być jedną z krótkiej, stałej listy', 'When the value must be one of a short fixed list'), T('Do długich opisów', 'For long descriptions'), T('Do kwot pieniędzy', 'For amounts of money'), T('Do dat', 'For dates')], T('Np. typ pokoju: ENUM(\'jedynka\',\'dwójka\',\'rodzinny\',\'apartament\').', 'E.g. room type: ENUM(\'jedynka\',\'dwójka\',…).')),
        QZ(2, T('Dlaczego rok 1834 nie zmieści się w kolumnie typu <code>YEAR</code>?', 'Why does 1834 not fit in a <code>YEAR</code> column?'), [T('YEAR obejmuje tylko lata 1901–2155', 'YEAR only covers 1901–2155'), T('YEAR przechowuje tylko 2 cyfry', 'YEAR stores only 2 digits'), T('YEAR nie przyjmuje liczb', 'YEAR does not accept numbers'), T('Zmieści się', 'It does fit')], T('W trybie ścisłym serwer zgłosi błąd 1264 Out of range.', 'In strict mode the server reports error 1264 Out of range.')),
        OUT(2, T('Co zwróci zapytanie? (ile cyfr po przecinku ma średnia)', 'What does it return?'), 'SELECT AVG(cena) FROM uslugi;', ['60', '60.0', '60.00'], T('Średnia z DECIMAL(6,2) ma 2 + 4 = 6 miejsc po przecinku.', 'The average of DECIMAL(6,2) has 2 + 4 = 6 decimal places.'), { db: 'hotel' }),
        QZ(2, T('Kolumna <code>typ</code> w tabeli pokoje przyjmuje tylko wartości jedynka, dwójka, rodzinny, apartament. Jaki ma typ?', 'Column <code>typ</code> in pokoje only takes jedynka, dwójka, rodzinny, apartament. What type is it?'), ['ENUM', 'VARCHAR', 'TEXT', 'SET'], T('Jedna wartość z ustalonej listy – ENUM. SET pozwalałby wybrać kilka naraz.', 'One value from a fixed list – ENUM. SET would allow several at once.')),
        CODE(2, T('Wyświetl strukturę tabeli <code>czytelnicy</code> i sprawdź typy kolumn z datami.', 'Show the structure of <code>czytelnicy</code> and check the date column types.'), 'DESCRIBE czytelnicy;', { db: 'biblioteka' }),
        CODE(2, T('Pokaż <code>nazwa</code> i <code>cena</code> produktów, których cena jest większa niż 10 zł.', 'Show <code>nazwa</code> and <code>cena</code> of products costing more than 10 PLN.'), 'SELECT nazwa, cena FROM produkty WHERE cena > 10;', { db: 'sklep' }),
      ],
    }),
    LES('cechy', T('Cechy relacyjnej bazy danych i język SQL', 'Features of a relational database and SQL'), {
      theory: T(`
<p>Cechy relacyjnej bazy danych:</p>
<ul><li>dane w <b>tabelach</b>, związki między tabelami przez <b>klucze</b>,</li>
<li><b>brak powtórzeń</b> (redundancji) – każda informacja zapisana raz (pomaga w tym normalizacja),</li>
<li><b>integralność</b> – serwer pilnuje typów, kluczy, NOT NULL, kluczy obcych,</li>
<li><b>niezależność danych</b> od programów – z bazy korzystają phpMyAdmin, strona w PHP, program w Pythonie,</li>
<li><b>wielodostęp</b> i <b>uprawnienia</b> – wielu użytkowników, każdy z innymi prawami,</li>
<li><b>transakcje</b> (ACID) – zmiany wykonują się w całości albo wcale.</li></ul>
<p>Polecenia języka <b>SQL</b> dzielimy na grupy:</p>
${TABLE(['Grupa', 'Polecenia', 'Do czego'], [['<b>DQL</b> – zapytania', '<code>SELECT</code>', 'pobieranie danych'], ['<b>DML</b> – manipulacja danymi', '<code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>', 'zmiana zawartości tabel'], ['<b>DDL</b> – definicja danych', '<code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>, <code>TRUNCATE</code>', 'struktura bazy'], ['<b>DCL</b> – kontrola dostępu', '<code>GRANT</code>, <code>REVOKE</code>', 'uprawnienia'], ['<b>TCL</b> – transakcje', '<code>START TRANSACTION</code>, <code>COMMIT</code>, <code>ROLLBACK</code>', 'zatwierdzanie zmian']])}`,
      `<p>Features of a relational database:</p>
<ul><li>data in <b>tables</b>, relationships between tables through <b>keys</b>,</li>
<li><b>no repetition</b> (redundancy) – each fact is stored once (normalisation helps),</li>
<li><b>integrity</b> – the server enforces types, keys, NOT NULL, foreign keys,</li>
<li><b>data independence</b> from programs – phpMyAdmin, a PHP page and a Python program use the same database,</li>
<li><b>multi-user access</b> and <b>privileges</b> – many users, each with different rights,</li>
<li><b>transactions</b> (ACID) – changes happen completely or not at all.</li></ul>
<p>SQL statements fall into groups:</p>
${TABLE(['Group', 'Statements', 'Purpose'], [['<b>DQL</b> – queries', '<code>SELECT</code>', 'reading data'], ['<b>DML</b> – data manipulation', '<code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>', 'changing table contents'], ['<b>DDL</b> – data definition', '<code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>, <code>TRUNCATE</code>', 'database structure'], ['<b>DCL</b> – access control', '<code>GRANT</code>, <code>REVOKE</code>', 'privileges'], ['<b>TCL</b> – transactions', '<code>START TRANSACTION</code>, <code>COMMIT</code>, <code>ROLLBACK</code>', 'committing changes']])}`),
      tasks: [
        QZ(1, T('Do której grupy poleceń SQL należy <code>SELECT</code>?', 'Which SQL group does <code>SELECT</code> belong to?'), ['DQL', 'DDL', 'DCL', 'TCL'], T('DQL – Data Query Language (zapytania).', 'DQL – Data Query Language.')),
        QZ(1, T('Do której grupy należą <code>INSERT</code>, <code>UPDATE</code> i <code>DELETE</code>?', 'Which group do <code>INSERT</code>, <code>UPDATE</code> and <code>DELETE</code> belong to?'), ['DML', 'DDL', 'DQL', 'DCL'], T('DML – Data Manipulation Language: zmieniają dane w tabelach.', 'DML – Data Manipulation Language: they change table data.')),
        QZ(1, T('Do której grupy należy <code>CREATE TABLE</code>?', 'Which group does <code>CREATE TABLE</code> belong to?'), ['DDL', 'DML', 'DCL', 'DQL'], T('DDL – Data Definition Language: struktura bazy.', 'DDL – Data Definition Language: database structure.')),
        QZ(1, T('Do której grupy należą <code>GRANT</code> i <code>REVOKE</code>?', 'Which group do <code>GRANT</code> and <code>REVOKE</code> belong to?'), ['DCL', 'DDL', 'DML', 'TCL'], T('DCL – Data Control Language: uprawnienia.', 'DCL – Data Control Language: privileges.')),
        QZ(2, T('Co to jest redundancja danych?', 'What is data redundancy?'), [T('Niepotrzebne powtarzanie tych samych informacji', 'Unnecessary repetition of the same information'), T('Kopia zapasowa bazy', 'A database backup'), T('Szyfrowanie danych', 'Data encryption'), T('Klucz złożony', 'A composite key')], T('Powtórzenia marnują miejsce i grożą niespójnością (zmienisz dane w jednym miejscu, a w drugim nie).', 'Repetition wastes space and risks inconsistency.')),
        QZ(2, T('Która cecha NIE dotyczy relacyjnej bazy danych?', 'Which is NOT a feature of a relational database?'), [T('Dane zapisane jako jeden długi plik tekstowy bez struktury', 'Data stored as one long unstructured text file'), T('Związki między tabelami przez klucze', 'Relationships between tables through keys'), T('Integralność danych pilnowana przez serwer', 'Integrity enforced by the server'), T('Uprawnienia użytkowników', 'User privileges')], T('Relacyjna baza ma ściśle określoną strukturę tabel.', 'A relational database has a strict table structure.')),
        QZ(2, T('Co oznacza „A” w skrócie ACID (właściwości transakcji)?', 'What does "A" in ACID stand for?'), [T('Atomowość – transakcja wykonuje się w całości albo wcale', 'Atomicity – all or nothing'), T('Automatyczność', 'Automation'), T('Aktualność', 'Actuality'), T('Asynchroniczność', 'Asynchrony')], T('ACID: Atomicity, Consistency, Isolation, Durability.', 'ACID: Atomicity, Consistency, Isolation, Durability.')),
        QZ(3, T('Które polecenie cofa zmiany wykonane w trwającej transakcji?', 'Which statement undoes changes in an ongoing transaction?'), ['ROLLBACK', 'COMMIT', 'REVOKE', 'DROP'], T('COMMIT zatwierdza zmiany, ROLLBACK je wycofuje.', 'COMMIT saves changes, ROLLBACK undoes them.')),
        OUT(3, T('Ile wierszy będzie w tabeli pozycje na końcu?', 'How many rows will pozycje have at the end?'), 'START TRANSACTION;\nDELETE FROM pozycje WHERE ilosc > 5;\nROLLBACK;\nSELECT COUNT(*) FROM pozycje;', ['9', '0', '5'], T('ROLLBACK wycofał DELETE – tabela wraca do stanu sprzed transakcji (14 pozycji).', 'ROLLBACK undid the DELETE – all 14 rows are back.'), { db: 'sklep' }),
        CODE(3, T('W transakcji usuń z tabeli <code>pozycje</code> wszystkie pozycje zamówienia nr 6, a potem <b>wycofaj</b> zmianę i wyświetl całą tabelę <code>pozycje</code>.', 'In a transaction delete all <code>pozycje</code> rows of order 6, then <b>roll back</b> and show the whole <code>pozycje</code> table.'), "START TRANSACTION;\nDELETE FROM pozycje WHERE zamowienie_id = 6;\nROLLBACK;\nSELECT * FROM pozycje;", { db: 'sklep', must: ['rollback', 'delete'] }),
      ],
    }),
  ],
});
