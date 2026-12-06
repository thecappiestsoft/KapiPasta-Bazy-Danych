// Dział 15: Modyfikacja struktury bazy – ALTER TABLE, RENAME, DROP, TRUNCATE
DICT_ADD({ ksiegozbior: 'book_stock', isbn: 'isbn', opis_pokoju: 'room_description', pseudonim: 'nickname', uwagi: 'notes', archiwalne: 'archived', stare_rezerwacje: 'old_bookings', jezyk_oryginalu: 'original_language', klimatyzacja: 'air_conditioning' });
CH({
  id: 'alter', icon: { neutral: '🔧', bibliotekarz: '🪚', recepcjonista: '🛠️', skryba: '✂️' },
  name: { neutral: T('Zmiany struktury: ALTER i DROP', 'Changing structure: ALTER and DROP'), bibliotekarz: T('Przebudowa katalogu', 'Rebuilding the catalogue'), recepcjonista: T('Remont hotelu', 'Renovating the hotel'), skryba: T('Poprawki w księdze', 'Corrections in the book') },
  topic: T('ALTER TABLE: ADD, DROP, MODIFY, CHANGE, RENAME, dodawanie i usuwanie kluczy i ograniczeń; RENAME TABLE, DROP TABLE, TRUNCATE, DROP DATABASE', 'ALTER TABLE: ADD, DROP, MODIFY, CHANGE, RENAME, adding and removing keys and constraints; RENAME TABLE, DROP TABLE, TRUNCATE, DROP DATABASE'),
  ek: ['4.1', '4.6'],
  lessons: [
    LES('alt1', T('Kolumny: ADD, DROP, MODIFY, CHANGE', 'Columns: ADD, DROP, MODIFY, CHANGE'), {
      theory: T(`
${TABLE(['Polecenie', 'Co robi'], [
  ['<code>ALTER TABLE t ADD kol typ [opcje]</code>', 'dodaje kolumnę (na końcu; <code>FIRST</code> – na początku, <code>AFTER x</code> – za kolumną x)'],
  ['<code>ALTER TABLE t DROP COLUMN kol</code>', 'usuwa kolumnę <b>razem z danymi</b>'],
  ['<code>ALTER TABLE t MODIFY kol nowy_typ [opcje]</code>', 'zmienia typ/opcje, nazwa zostaje'],
  ['<code>ALTER TABLE t CHANGE stara nowa typ [opcje]</code>', 'zmienia nazwę <b>i</b> definicję (typ trzeba podać zawsze)'],
  ['<code>ALTER TABLE t RENAME COLUMN a TO b</code>', 'tylko nowa nazwa (MariaDB 10.5+, MySQL 8)'],
  ['<code>ALTER TABLE t ALTER kol SET DEFAULT x</code>', 'zmienia tylko wartość domyślną']])}
${SNIP("ALTER TABLE ksiazki ADD isbn CHAR(13) AFTER tytul;\nALTER TABLE ksiazki MODIFY tytul VARCHAR(120) NOT NULL;\nALTER TABLE ksiazki CHANGE strony liczba_stron SMALLINT UNSIGNED;\nDESCRIBE ksiazki;", { db: 'biblioteka', title: 'SQL' })}
${WARN('MODIFY zastępuje <b>całą</b> definicję kolumny – jeśli pominiesz <code>NOT NULL</code> albo <code>DEFAULT</code>, znikną.')}
${KEY('Zmiana typu na „mniejszy” (np. VARCHAR(40) → VARCHAR(10)) kończy się błędem 1265, gdy istniejące dane się nie mieszczą.')}
${EXAM('Na egzaminie często: „Dodaj do tabeli kolumnę … typu … po kolumnie …” albo „Zmień typ kolumny …” – czasem w phpMyAdmin (zakładka Struktura), ale zawsze można to zrobić poleceniem ALTER TABLE.')}`,
      `${TABLE(['Statement', 'What it does'], [
  ['<code>ALTER TABLE t ADD col type [options]</code>', 'adds a column (at the end; <code>FIRST</code> – first, <code>AFTER x</code> – after column x)'],
  ['<code>ALTER TABLE t DROP COLUMN col</code>', 'removes a column <b>with its data</b>'],
  ['<code>ALTER TABLE t MODIFY col new_type [options]</code>', 'changes type/options, keeps the name'],
  ['<code>ALTER TABLE t CHANGE old new type [options]</code>', 'changes the name <b>and</b> definition (type always required)'],
  ['<code>ALTER TABLE t RENAME COLUMN a TO b</code>', 'only renames (MariaDB 10.5+, MySQL 8)'],
  ['<code>ALTER TABLE t ALTER col SET DEFAULT x</code>', 'changes only the default']])}
${SNIP("ALTER TABLE ksiazki ADD isbn CHAR(13) AFTER tytul;\nALTER TABLE ksiazki MODIFY tytul VARCHAR(120) NOT NULL;\nALTER TABLE ksiazki CHANGE strony liczba_stron SMALLINT UNSIGNED;\nDESCRIBE ksiazki;", { db: 'biblioteka', title: 'SQL' })}
${WARN('MODIFY replaces the <b>whole</b> column definition – leave out <code>NOT NULL</code> or <code>DEFAULT</code> and they are gone.')}
${KEY('Changing to a "smaller" type (e.g. VARCHAR(40) → VARCHAR(10)) fails with 1265 when existing data does not fit.')}
${EXAM('A common exam task: "Add a column … of type … after column …" or "Change the type of …" – sometimes in phpMyAdmin (Structure tab), but ALTER TABLE always works.')}`),
      tasks: [
        QZ(1, T('Które polecenie dodaje kolumnę do istniejącej tabeli?', 'Which statement adds a column to an existing table?'), ['ALTER TABLE … ADD …', 'INSERT INTO … COLUMN …', 'UPDATE TABLE … ADD …', 'CREATE COLUMN …'], T('Strukturę zmienia ALTER TABLE.', 'ALTER TABLE changes structure.')),
        QZ(1, T('Jak dodać kolumnę jako pierwszą w tabeli?', 'How do you add a column as the first one?'), [T('dopisać FIRST', 'add FIRST'), T('dopisać TOP', 'add TOP'), T('dopisać AFTER 0', 'add AFTER 0'), T('nie da się', 'impossible')], T('FIRST albo AFTER kolumna.', 'FIRST or AFTER column.')),
        QZ(2, T('Czym różni się CHANGE od MODIFY?', 'How does CHANGE differ from MODIFY?'), [T('CHANGE może też zmienić nazwę kolumny', 'CHANGE can also rename the column'), T('MODIFY usuwa dane', 'MODIFY deletes data'), T('CHANGE działa tylko w MyISAM', 'CHANGE works only in MyISAM'), T('nie ma różnicy', 'no difference')], T('CHANGE stara nowa typ; MODIFY kolumna typ.', 'CHANGE old new type; MODIFY col type.')),
        QZ(2, T('Kolumna <code>tytul VARCHAR(80) NOT NULL</code>. Co da <code>ALTER TABLE ksiazki MODIFY tytul VARCHAR(120);</code>?', 'Column <code>tytul VARCHAR(80) NOT NULL</code>. What does <code>MODIFY tytul VARCHAR(120);</code> give?'), [T('VARCHAR(120) dopuszczający NULL – NOT NULL zniknęło', 'a nullable VARCHAR(120) – NOT NULL is gone'), T('VARCHAR(120) NOT NULL', 'VARCHAR(120) NOT NULL'), T('błąd składni', 'a syntax error'), T('VARCHAR(80)', 'VARCHAR(80)')], T('MODIFY zastępuje całą definicję.', 'MODIFY replaces the whole definition.')),
        OUT(1, T('Ile kolumn ma tabela po zmianie?', 'How many columns does the table have afterwards?'), "ALTER TABLE uslugi ADD opis TEXT;\nDESCRIBE uslugi;", ['3', '5', '1'], T('id, nazwa, cena + opis = 4.', 'id, nazwa, cena + opis = 4.'), { db: 'hotel', show: 'count' }),
        OUT(2, T('Jak nazywa się druga kolumna tabeli po zmianie?', 'What is the second column called afterwards?'), "ALTER TABLE uslugi ADD kod CHAR(3) FIRST;\nSELECT * FROM uslugi;", ['kod', 'nazwa', 'cena'], T('kod jest pierwszy, potem id.', 'kod is first, then id.'), { db: 'hotel', show: 'header:2' }),
        OUT(2, T('Co zwróci zapytanie po zmianie?', 'What does the query return afterwards?'), "ALTER TABLE uslugi ADD aktywna BOOLEAN NOT NULL DEFAULT 1;\nSELECT SUM(aktywna) FROM uslugi;", ['0', '1', 'NULL'], T('Istniejące wiersze dostają wartość domyślną – 6 usług × 1.', 'Existing rows get the default – 6 services × 1.'), { db: 'hotel' }),
        OUT(3, T('Co odpowie serwer?', 'What does the server answer?'), "ALTER TABLE goscie MODIFY nazwisko VARCHAR(5) NOT NULL;", ['Query OK, 10 rows affected', 'Query OK, 0 rows affected', "ERROR 1406 (22001): Data too long for column 'nazwisko' at row 1"], T('Nazwiska dłuższe niż 5 znaków się nie mieszczą – w trybie ścisłym ALTER kończy się błędem 1265.', 'Surnames longer than 5 characters do not fit – strict mode makes ALTER fail with 1265.'), { db: 'hotel' }),
        CODE(1, T('Dodaj do tabeli <code>pokoje</code> kolumnę <code>klimatyzacja</code> typu BOOLEAN z wartością domyślną 0.', 'Add a <code>klimatyzacja</code> BOOLEAN column with default 0 to <code>pokoje</code>.'), "ALTER TABLE pokoje ADD klimatyzacja BOOLEAN DEFAULT 0;", { db: 'hotel', must: ['alter table'] }),
        CODE(2, T('Dodaj do tabeli <code>ksiazki</code> kolumnę <code>isbn</code> – napis dokładnie 13-znakowy, unikalny – zaraz po kolumnie <code>tytul</code>.', 'Add <code>isbn</code> – exactly 13 characters, unique – to <code>ksiazki</code> right after <code>tytul</code>.'), "ALTER TABLE ksiazki ADD isbn CHAR(13) UNIQUE AFTER tytul;", { db: 'biblioteka', must: ['alter table', 'after'] }),
        CODE(2, T('W tabeli <code>skrybowie</code> zmień nazwę kolumny <code>przydomek</code> na <code>pseudonim</code>, typ VARCHAR(40).', 'In <code>skrybowie</code> rename <code>przydomek</code> to <code>pseudonim</code>, type VARCHAR(40).'), "ALTER TABLE skrybowie CHANGE przydomek pseudonim VARCHAR(40);", { db: 'skryptorium', must: ['alter table'] }),
        CODE(2, T('Usuń z tabeli <code>czytelnicy</code> kolumnę <code>data_urodzenia</code>.', 'Drop the <code>data_urodzenia</code> column from <code>czytelnicy</code>.'), "ALTER TABLE czytelnicy DROP COLUMN data_urodzenia;", { db: 'biblioteka', must: ['drop'] }),
        CODE(3, T('W tabeli <code>uslugi</code>: zwiększ kolumnę <code>cena</code> do DECIMAL(8,2) NOT NULL, dodaj na końcu kolumnę <code>uwagi</code> VARCHAR(100) i ustaw dla kolumny <code>nazwa</code> wartość domyślną <code>brak</code>.', 'In <code>uslugi</code>: widen <code>cena</code> to DECIMAL(8,2) NOT NULL, add <code>uwagi</code> VARCHAR(100) at the end and set the default of <code>nazwa</code> to <code>brak</code>.'), "ALTER TABLE uslugi MODIFY cena DECIMAL(8,2) NOT NULL;\nALTER TABLE uslugi ADD uwagi VARCHAR(100);\nALTER TABLE uslugi ALTER nazwa SET DEFAULT 'brak';", { db: 'hotel', must: ['alter table'] }),
        FILL(1, T('Uzupełnij: dodaj kolumnę <code>pesel</code> po kolumnie <code>nazwisko</code>.', 'Fill in: add <code>pesel</code> after <code>nazwisko</code>.'), "ALTER TABLE goscie __{ADD}__ pesel CHAR(11) __{AFTER}__ nazwisko;", T('ADD … AFTER kolumna.', 'ADD … AFTER column.'), { db: 'hotel' }),
        FILL(2, T('Uzupełnij: zmień nazwę kolumny <code>karty</code> na <code>liczba_kart</code>.', 'Fill in: rename <code>karty</code> to <code>liczba_kart</code>.'), "ALTER TABLE rekopisy __{CHANGE}__ karty liczba_kart SMALLINT UNSIGNED;", T('CHANGE stara nowa typ.', 'CHANGE old new type.'), { db: 'skryptorium' }),
        BUG(2, T('Polecenie kończy się błędem 1064. Kliknij linię z błędem.', 'The statement fails with 1064. Click the wrong line.'), "ALTER TABLE goscie\nCHANGE telefon tel VARCHAR(20);", ['CHANGE telefon tel VARCHAR(20);', 'CHANGE telefon tel;'], T('CHANGE wymaga pełnej definicji – także typu.', 'CHANGE requires the full definition – including the type.'), { db: 'hotel' }),
      ],
    }),
    LES('alt2', T('Klucze, ograniczenia i indeksy w ALTER', 'Keys, constraints and indexes in ALTER'), {
      theory: T(`
${SNIP("ALTER TABLE goscie ADD UNIQUE (email);\nALTER TABLE pokoje ADD CONSTRAINT ck_cena CHECK (cena_doba > 0);\nALTER TABLE rezerwacje ADD INDEX ix_przyjazd (przyjazd);\nSHOW CREATE TABLE pokoje;", { db: 'hotel', title: 'SQL' })}
${TABLE(['Dodanie', 'Usunięcie'], [
  ['<code>ADD PRIMARY KEY (kol)</code>', '<code>DROP PRIMARY KEY</code>'],
  ['<code>ADD UNIQUE [nazwa] (kol)</code>', '<code>DROP INDEX nazwa</code>'],
  ['<code>ADD INDEX nazwa (kol)</code>', '<code>DROP INDEX nazwa</code>'],
  ['<code>ADD CONSTRAINT n FOREIGN KEY (kol) REFERENCES t(id)</code>', '<code>DROP FOREIGN KEY n</code>'],
  ['<code>ADD CONSTRAINT n CHECK (warunek)</code>', '<code>DROP CONSTRAINT n</code>']])}
<ul><li>nazwę ograniczenia nadaną przez serwer (np. <code>ksiazki_ibfk_1</code>) odczytasz z <code>SHOW CREATE TABLE</code>,</li>
<li>dodanie <code>UNIQUE</code>, <code>PRIMARY KEY</code>, <code>CHECK</code> albo klucza obcego do tabeli z danymi <b>sprawdza istniejące wiersze</b> – duplikaty czy „sieroty” zakończą ALTER błędem.</li></ul>`,
      `${SNIP("ALTER TABLE goscie ADD UNIQUE (email);\nALTER TABLE pokoje ADD CONSTRAINT ck_cena CHECK (cena_doba > 0);\nALTER TABLE rezerwacje ADD INDEX ix_przyjazd (przyjazd);\nSHOW CREATE TABLE pokoje;", { db: 'hotel', title: 'SQL' })}
${TABLE(['Add', 'Remove'], [
  ['<code>ADD PRIMARY KEY (col)</code>', '<code>DROP PRIMARY KEY</code>'],
  ['<code>ADD UNIQUE [name] (col)</code>', '<code>DROP INDEX name</code>'],
  ['<code>ADD INDEX name (col)</code>', '<code>DROP INDEX name</code>'],
  ['<code>ADD CONSTRAINT n FOREIGN KEY (col) REFERENCES t(id)</code>', '<code>DROP FOREIGN KEY n</code>'],
  ['<code>ADD CONSTRAINT n CHECK (condition)</code>', '<code>DROP CONSTRAINT n</code>']])}
<ul><li>a server-generated constraint name (e.g. <code>ksiazki_ibfk_1</code>) is shown by <code>SHOW CREATE TABLE</code>,</li>
<li>adding <code>UNIQUE</code>, <code>PRIMARY KEY</code>, <code>CHECK</code> or a foreign key to a table with data <b>checks the existing rows</b> – duplicates or orphans make ALTER fail.</li></ul>`),
      tasks: [
        QZ(1, T('Jak usunąć klucz obcy o nazwie <code>fk_autor</code>?', 'How do you drop the foreign key <code>fk_autor</code>?'), ['ALTER TABLE ksiazki DROP FOREIGN KEY fk_autor;', 'DROP FOREIGN KEY fk_autor;', 'ALTER TABLE ksiazki DELETE fk_autor;', 'DELETE FOREIGN KEY fk_autor FROM ksiazki;'], T('DROP FOREIGN KEY nazwa wewnątrz ALTER TABLE.', 'DROP FOREIGN KEY name inside ALTER TABLE.')),
        QZ(2, T('Gdzie sprawdzisz nazwę klucza obcego nadaną automatycznie?', 'Where do you find an automatically named foreign key?'), ['SHOW CREATE TABLE', 'SELECT * FROM', 'SHOW DATABASES', 'DESCRIBE DATABASE'], T('SHOW CREATE TABLE pokazuje wszystkie ograniczenia z nazwami.', 'SHOW CREATE TABLE shows all constraints with names.')),
        QZ(2, T('Dlaczego <code>ALTER TABLE czytelnicy ADD UNIQUE (miasto)</code> się nie powiedzie?', 'Why does <code>ALTER TABLE czytelnicy ADD UNIQUE (miasto)</code> fail?'), [T('w tabeli już są powtórzone miasta – błąd 1062', 'cities already repeat – error 1062'), T('UNIQUE nie działa z VARCHAR', 'UNIQUE does not work with VARCHAR'), T('brakuje nazwy indeksu', 'the index name is missing'), T('tabela ma klucz główny', 'the table has a primary key')], T('Serwer sprawdza istniejące dane.', 'The server checks existing data.')),
        OUT(2, T('Co odpowie serwer?', 'What does the server answer?'), "ALTER TABLE pokoje ADD CONSTRAINT ck_cena CHECK (cena_doba < 300);", ['Query OK, 10 rows affected\nRecords: 10  Duplicates: 0  Warnings: 0', 'Query OK, 0 rows affected', "ERROR 1062 (23000): Duplicate entry '300' for key 'ck_cena'"], T('Apartamenty kosztują 300 zł i więcej – istniejące wiersze łamią warunek.', 'Suites cost 300 or more – existing rows break the condition.'), { db: 'hotel' }),
        OUT(3, T('Co odpowie serwer?', 'What does the server answer?'), "ALTER TABLE ksiazki DROP COLUMN autor_id;", ['Query OK, 18 rows affected', "ERROR 1054 (42S22): Unknown column 'autor_id' in 'ksiazki'", 'Query OK, 0 rows affected\nRecords: 18  Duplicates: 0  Warnings: 0'], T('Kolumna jest częścią klucza obcego – najpierw trzeba usunąć ograniczenie.', 'The column is part of a foreign key – drop the constraint first.'), { db: 'biblioteka' }),
        CODE(1, T('Dodaj do tabeli <code>czytelnicy</code> unikalność kolumny <code>email</code>.', 'Make <code>email</code> unique in <code>czytelnicy</code>.'), "ALTER TABLE czytelnicy ADD UNIQUE (email);", { db: 'biblioteka', must: ['alter table', 'unique'] }),
        CODE(2, T('Dodaj do tabeli <code>rekopisy</code> ograniczenie <code>ck_karty</code>: liczba kart większa od 0.', 'Add the constraint <code>ck_karty</code> to <code>rekopisy</code>: leaves greater than 0.'), "ALTER TABLE rekopisy ADD CONSTRAINT ck_karty CHECK (karty > 0);", { db: 'skryptorium', mode: 'state', probe: ['sql:SHOW CREATE TABLE rekopisy'], must: ['check'] }),
        CODE(2, T('Utwórz w tabeli <code>rezerwacje</code> indeks <code>ix_przyjazd</code> na kolumnie <code>przyjazd</code>.', 'Create an index <code>ix_przyjazd</code> on <code>przyjazd</code> in <code>rezerwacje</code>.'), "ALTER TABLE rezerwacje ADD INDEX ix_przyjazd (przyjazd);", { db: 'hotel', mode: 'state', probe: ['sql:SHOW CREATE TABLE rezerwacje'], must: ['ix_przyjazd'] }),
        CODE(3, T('Tabela <code>klienci</code> w bazie <code>sklep</code> ma kolumnę <code>miasto</code>. Dodaj do niej kolumnę <code>kod_pocztowy</code> CHAR(6) i indeks <code>ix_miasto_kod</code> na parze (<code>miasto</code>, <code>kod_pocztowy</code>) – jednym poleceniem ALTER TABLE.', 'In <code>sklep.klienci</code> add <code>kod_pocztowy</code> CHAR(6) and an index <code>ix_miasto_kod</code> on (<code>miasto</code>, <code>kod_pocztowy</code>) – in one ALTER TABLE.'), "ALTER TABLE klienci ADD kod_pocztowy CHAR(6), ADD INDEX ix_miasto_kod (miasto, kod_pocztowy);", { db: 'sklep', mode: 'state', probe: ['desc:klienci', 'sql:SHOW CREATE TABLE klienci'], must: ['add index|add key'] }),
        FILL(2, T('Uzupełnij: dodaj klucz obcy <code>fk_gosc</code>.', 'Fill in: add the foreign key <code>fk_gosc</code>.'), "CREATE TABLE opinie (id INT AUTO_INCREMENT PRIMARY KEY, gosc_id INT UNSIGNED);\nALTER TABLE opinie ADD __{CONSTRAINT}__ fk_gosc __{FOREIGN KEY}__ (gosc_id) REFERENCES goscie(id);", T('ADD CONSTRAINT nazwa FOREIGN KEY …', 'ADD CONSTRAINT name FOREIGN KEY …'), { db: 'hotel' }),
      ],
    }),
    LES('alt3', T('RENAME, TRUNCATE, DROP', 'RENAME, TRUNCATE, DROP'), {
      theory: T(`
${TABLE(['Polecenie', 'Struktura', 'Dane', 'AUTO_INCREMENT'], [
  ['<code>DELETE FROM t</code>', 'zostaje', 'usunięte (można z WHERE)', 'nie zmienia się'],
  ['<code>TRUNCATE TABLE t</code>', 'zostaje', 'usunięte <b>wszystkie</b>', 'od nowa (1)'],
  ['<code>DROP TABLE t</code>', '<b>znika</b>', 'znikają', '—'],
  ['<code>DROP DATABASE b</code>', 'znika cała baza', 'znikają', '—']])}
<ul><li>${C('RENAME TABLE stara TO nowa')} albo ${C('ALTER TABLE stara RENAME TO nowa')} – zmiana nazwy tabeli,</li>
<li>${C('DROP TABLE IF EXISTS t')} – bez błędu, gdy tabeli nie ma (tylko ostrzeżenie),</li>
<li>nie można usunąć ani wyczyścić TRUNCATE tabeli, na którą wskazują klucze obce innych tabel (błąd 1451 / 1701).</li></ul>
${WARN('DROP i TRUNCATE nie pytają „czy na pewno?” – i nie da się ich wycofać ROLLBACK-iem. Przed eksperymentami zrób kopię: <code>CREATE TABLE kopia AS SELECT * FROM t</code> albo mysqldump.')}`,
      `${TABLE(['Statement', 'Structure', 'Data', 'AUTO_INCREMENT'], [
  ['<code>DELETE FROM t</code>', 'stays', 'deleted (WHERE possible)', 'unchanged'],
  ['<code>TRUNCATE TABLE t</code>', 'stays', '<b>all</b> deleted', 'reset (1)'],
  ['<code>DROP TABLE t</code>', '<b>gone</b>', 'gone', '—'],
  ['<code>DROP DATABASE b</code>', 'whole database gone', 'gone', '—']])}
<ul><li>${C('RENAME TABLE old TO new')} or ${C('ALTER TABLE old RENAME TO new')} – rename a table,</li>
<li>${C('DROP TABLE IF EXISTS t')} – no error when the table is missing (just a warning),</li>
<li>a table referenced by other tables\' foreign keys cannot be dropped or truncated (error 1451 / 1701).</li></ul>
${WARN('DROP and TRUNCATE do not ask "are you sure?" – and ROLLBACK cannot undo them. Before experimenting make a copy: <code>CREATE TABLE copy AS SELECT * FROM t</code> or mysqldump.')}`),
      ex: [EX(T('Kopia i opróżnienie tabeli', 'Copy and empty a table'), "CREATE TABLE stare_rezerwacje AS SELECT * FROM rezerwacje;\nSELECT COUNT(*) FROM stare_rezerwacje;\nTRUNCATE TABLE zamowione_uslugi;\nSELECT COUNT(*) FROM zamowione_uslugi;", { db: 'hotel' })],
      tasks: [
        QZ(1, T('Które polecenie usuwa tabelę razem ze strukturą?', 'Which statement removes a table including its structure?'), ['DROP TABLE', 'DELETE FROM', 'TRUNCATE TABLE', 'REMOVE TABLE'], T('DELETE i TRUNCATE zostawiają pustą tabelę.', 'DELETE and TRUNCATE leave an empty table.')),
        QZ(2, T('Czym TRUNCATE różni się od DELETE bez WHERE?', 'How does TRUNCATE differ from DELETE without WHERE?'), [T('TRUNCATE zeruje licznik AUTO_INCREMENT i nie da się go zawęzić', 'TRUNCATE resets AUTO_INCREMENT and cannot be filtered'), T('TRUNCATE usuwa strukturę', 'TRUNCATE drops the structure'), T('DELETE usuwa strukturę', 'DELETE drops the structure'), T('nie ma różnicy', 'no difference')], T('Oba zostawiają pustą tabelę.', 'Both leave an empty table.')),
        QZ(2, T('Jak zmienić nazwę tabeli <code>goscie</code> na <code>klienci_hotelu</code>?', 'How do you rename <code>goscie</code> to <code>klienci_hotelu</code>?'), ['RENAME TABLE goscie TO klienci_hotelu;', 'ALTER goscie NAME klienci_hotelu;', 'UPDATE TABLE goscie SET name = klienci_hotelu;', 'CHANGE TABLE goscie klienci_hotelu;'], T('RENAME TABLE … TO … albo ALTER TABLE … RENAME TO ….', 'RENAME TABLE … TO … or ALTER TABLE … RENAME TO ….')),
        OUT(1, T('Ile tabel zostanie w bazie?', 'How many tables remain?'), "DROP TABLE zamowione_uslugi;\nSHOW TABLES;", ['5', '0', '1'], T('Było 5, zostały 4.', 'There were 5, 4 remain.'), { db: 'hotel', show: 'count' }),
        OUT(2, T('Co odpowie serwer?', 'What does the server answer?'), "DROP TABLE uslugi;", ['Query OK, 0 rows affected', 'Query OK, 6 rows affected', "ERROR 1051 (42S02): Unknown table 'hotel.uslugi'"], T('Na uslugi wskazuje klucz obcy z zamowione_uslugi – błąd 1451.', 'zamowione_uslugi references uslugi – error 1451.'), { db: 'hotel' }),
        OUT(2, T('Co zwróci ostatnie zapytanie?', 'What does the last query return?'), "DELETE FROM wypozyczenia;\nINSERT INTO wypozyczenia (ksiazka_id, czytelnik_id, data_wypozyczenia) VALUES (1, 1, '2026-06-15');\nSELECT id FROM wypozyczenia;", ['1', '0', '14'], T('DELETE nie zeruje licznika – nowy wiersz dostaje 15.', 'DELETE keeps the counter – the new row gets 15.'), { db: 'biblioteka' }),
        OUT(3, T('Co pokaże konsola po ostatnim poleceniu?', 'What does the console show after the last statement?'), "DROP TABLE IF EXISTS kroniki;", ['Query OK, 0 rows affected (0.000 sec)', "ERROR 1051 (42S02): Unknown table 'skryptorium.kroniki'", 'Query OK, 1 row affected (0.000 sec)'], T('IF EXISTS zamienia błąd na ostrzeżenie.', 'IF EXISTS turns the error into a warning.'), { lang: 'cli', db: 'skryptorium', inMysql: true, use: 'skryptorium', lastLines: 1 }),
        CODE(1, T('Zmień nazwę tabeli <code>przepisania</code> na <code>kopie</code>.', 'Rename <code>przepisania</code> to <code>kopie</code>.'), "RENAME TABLE przepisania TO kopie;", { db: 'skryptorium', mode: 'ddl', must: ['rename'] }),
        CODE(2, T('Zrób kopię tabeli <code>rezerwacje</code> o nazwie <code>stare_rezerwacje</code> (razem z danymi), a potem usuń wszystkie wiersze z <code>zamowione_uslugi</code> poleceniem, które wyzeruje też licznik AUTO_INCREMENT.', 'Copy <code>rezerwacje</code> into <code>stare_rezerwacje</code> (with data), then empty <code>zamowione_uslugi</code> with the statement that also resets AUTO_INCREMENT.'), "CREATE TABLE stare_rezerwacje AS SELECT * FROM rezerwacje;\nTRUNCATE TABLE zamowione_uslugi;", { db: 'hotel', mode: 'state', probe: ['tables:hotel', 'count:stare_rezerwacje', 'count:zamowione_uslugi'], must: ['truncate'] }),
        CODE(3, T('Usuń tabelę <code>wypozyczenia</code>, a potem tabelę <code>czytelnicy</code> – tylko jeśli istnieją. Kolejność ma znaczenie!', 'Drop <code>wypozyczenia</code> and then <code>czytelnicy</code> – only if they exist. Order matters!'), "DROP TABLE IF EXISTS wypozyczenia;\nDROP TABLE IF EXISTS czytelnicy;", { db: 'biblioteka', mode: 'state', probe: ['tables:biblioteka'], must: ['if exists'] }),
        BUG(2, T('Skrypt miał tylko opróżnić tabelę, a usunął ją całkowicie. Kliknij linię z błędem.', 'The script should only empty the table but removed it. Click the wrong line.'), "TRUNCATE TABLE zamowione_uslugi;\nSHOW TABLES;", ['TRUNCATE TABLE zamowione_uslugi;', 'DROP TABLE zamowione_uslugi;'], T('DROP usuwa strukturę; do opróżnienia służy TRUNCATE albo DELETE.', 'DROP removes the structure; use TRUNCATE or DELETE to empty.'), { db: 'hotel' }),
      ],
    }),
  ],
});
