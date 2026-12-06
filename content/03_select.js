// Dział 3: Podstawowe polecenie SELECT – wybór kolumn, aliasy, DISTINCT, sortowanie, LIMIT
CH({
  id: 'select', icon: { neutral: '🔎', bibliotekarz: '📖', recepcjonista: '🛎️', skryba: '📜' },
  name: { neutral: T('SELECT – wybór kolumn', 'SELECT – choosing columns'), bibliotekarz: T('Katalog biblioteki', 'The library catalogue'), recepcjonista: T('Księga gości', 'The guest book'), skryba: T('Spis rękopisów', 'The manuscript index') },
  topic: T('SELECT, *, aliasy AS, wyrażenia, DISTINCT, ORDER BY, LIMIT', 'SELECT, *, AS aliases, expressions, DISTINCT, ORDER BY, LIMIT'),
  ek: ['4.1', '4.2', '4.4'],
  lessons: [
    LES('select1', T('SELECT i FROM – pierwsze zapytanie', 'SELECT and FROM – the first query'), {
      theory: T(`
<p>Zapytanie ${C('SELECT')} <b>pobiera dane</b> z tabeli. Nie zmienia niczego w bazie – tylko pokazuje wynik w postaci nowej, tymczasowej tabeli.</p>
${SNIP('SELECT kolumna1, kolumna2\nFROM tabela;')}
<ul><li>po ${C('SELECT')} wypisujemy <b>kolumny</b>, które chcemy zobaczyć (oddzielone przecinkami),</li>
<li>po ${C('FROM')} podajemy <b>tabelę</b>, z której pobieramy dane,</li>
<li>gwiazdka ${C('*')} oznacza <b>wszystkie kolumny</b> w kolejności z definicji tabeli,</li>
<li>średnik ${C(';')} kończy polecenie (w konsoli mysql bez średnika zapytanie się nie wykona).</li></ul>
${SNIP('SELECT tytul, rok_wydania FROM ksiazki;', { db: 'biblioteka' })}
${KEY('Słowa kluczowe SQL (SELECT, FROM…) nie rozróżniają wielkości liter – <code>select</code> też zadziała. Zwyczajowo piszemy je WIELKIMI literami, a nazwy tabel i kolumn małymi.')}
${TIP('Kolejność kolumn w wyniku jest taka, jak kolejność na liście po SELECT – nie musi być taka jak w tabeli.')}
${EXAM('Na egzaminie INF.03 zapytania zapisujesz w pliku <code>kwerendy.txt</code> i robisz zrzut ekranu wyniku. Każde zapytanie kończ średnikiem.')}`,
      `<p>A ${C('SELECT')} query <b>reads data</b> from a table. It doesn't change anything in the database – it only shows the result as a new, temporary table.</p>
${SNIP('SELECT column1, column2\nFROM table_name;')}
<ul><li>after ${C('SELECT')} list the <b>columns</b> you want to see (separated by commas),</li>
<li>after ${C('FROM')} give the <b>table</b> to read from,</li>
<li>the star ${C('*')} means <b>all columns</b> in the order from the table definition,</li>
<li>the semicolon ${C(';')} ends the statement (in the mysql console a query without it won't run).</li></ul>
${SNIP('SELECT tytul, rok_wydania FROM ksiazki;', { db: 'biblioteka' })}
${KEY('SQL keywords (SELECT, FROM…) are case-insensitive – <code>select</code> works too. By convention keywords are UPPERCASE and table/column names lowercase.')}
${TIP('Columns in the result follow the order of the list after SELECT – not necessarily the table order.')}
${EXAM('In the INF.03 exam you save the queries in <code>kwerendy.txt</code> and take a screenshot of each result. End every query with a semicolon.')}`),
      ex: [
        EX(T('Wszystkie kolumny', 'All columns'), 'SELECT * FROM autorzy;', { db: 'biblioteka' }),
        EX(T('Wybrane kolumny', 'Chosen columns'), 'SELECT nazwisko, imie FROM czytelnicy;', { db: 'biblioteka' }),
      ],
      tasks: [
        QZ(1, T('Co robi polecenie <code>SELECT</code>?', 'What does <code>SELECT</code> do?'), [T('Pobiera (wyświetla) dane z tabeli', 'Reads (shows) data from a table'), T('Usuwa wybrane wiersze', 'Deletes chosen rows'), T('Tworzy nową tabelę', 'Creates a new table'), T('Zmienia wartości w kolumnach', 'Changes values in columns')], T('SELECT tylko czyta dane – wynik to tymczasowa tabela, baza się nie zmienia.', 'SELECT only reads – the result is a temporary table and the database stays unchanged.')),
        QZ(1, T('Co oznacza <code>*</code> w zapytaniu <code>SELECT * FROM ksiazki;</code>?', 'What does <code>*</code> mean in <code>SELECT * FROM ksiazki;</code>?'), [T('Wszystkie kolumny tabeli', 'All columns of the table'), T('Wszystkie tabele bazy', 'All tables of the database'), T('Mnożenie kolumn', 'Multiplying columns'), T('Tylko kolumnę klucza głównego', 'Only the primary key column')], T('Gwiazdka zastępuje listę wszystkich kolumn w kolejności z definicji tabeli.', 'The star stands for the list of all columns in table order.')),
        QZ(1, T('Która klauzula wskazuje tabelę, z której pobieramy dane?', 'Which clause names the table to read from?'), ['FROM', 'WHERE', 'INTO', 'TABLE'], T('Składnia: SELECT kolumny FROM tabela.', 'Syntax: SELECT columns FROM table.')),
        OUT(1, T('Ile kolumn będzie miał wynik zapytania?', 'How many columns will the result have?'), 'SELECT * FROM kategorie;', ['1', '6', '3'], T('Tabela kategorie ma dwie kolumny: id i nazwa.', 'The table has two columns: id and nazwa.'), { db: 'biblioteka', show: 'ncols' }),
        CODE(1, T('Wyświetl <b>wszystkie kolumny</b> i wszystkie wiersze tabeli <code>autorzy</code>.', 'Show <b>all columns</b> and all rows of <code>autorzy</code>.'), 'SELECT * FROM autorzy;', { db: 'biblioteka' }),
        CODE(1, T('Wyświetl tylko kolumny <code>imie</code> i <code>nazwisko</code> z tabeli <code>czytelnicy</code> (w tej kolejności).', 'Show only <code>imie</code> and <code>nazwisko</code> from <code>czytelnicy</code> (in this order).'), 'SELECT imie, nazwisko FROM czytelnicy;', { db: 'biblioteka', names: true }),
        CODE(1, T('Pokaż <code>tytul</code> i <code>cena</code> wszystkich książek.', 'Show <code>tytul</code> and <code>cena</code> of all books.'), 'SELECT tytul, cena FROM ksiazki;', { db: 'biblioteka', names: true }),
        CODE(1, T('Recepcja potrzebuje listy pokoi: <code>numer</code>, <code>typ</code> i <code>cena_doba</code> z tabeli <code>pokoje</code>.', 'Reception needs a list of rooms: <code>numer</code>, <code>typ</code> and <code>cena_doba</code> from <code>pokoje</code>.'), 'SELECT numer, typ, cena_doba FROM pokoje;', { db: 'hotel', names: true }),
        FILL(1, T('Uzupełnij zapytanie tak, aby pokazało nazwiska i miasta gości.', 'Fill in the query to show the guests\' surnames and cities.'), '__{SELECT}__ nazwisko, miasto __{FROM}__ goscie;', T('SELECT – lista kolumn, FROM – tabela.', 'SELECT – columns, FROM – table.'), { db: 'hotel' }),
        BUG(1, T('Zapytanie ma pokazać tytuł i liczbę kart rękopisów. Kliknij linię z błędem.', 'The query should show the title and the number of leaves. Click the wrong line.'), 'SELECT tytul,\n       karty\nFROM rekopisy;', ['FROM rekopisy;', 'FORM rekopisy;'], T('Literówka w słowie kluczowym: FORM zamiast FROM – serwer zgłosi błąd składni 1064.', 'A typo in the keyword: FORM instead of FROM – the server reports syntax error 1064.'), { db: 'skryptorium' }),
      ],
    }),
    LES('alias', T('Aliasy i wyrażenia', 'Aliases and expressions'), {
      theory: T(`
<p>Po ${C('SELECT')} możesz wpisać nie tylko nazwę kolumny, ale też <b>wyrażenie</b> – na przykład obliczenie. Nagłówek kolumny zmienisz <b>aliasem</b> ${C('AS')}:</p>
${SNIP("SELECT tytul AS 'Tytuł książki', cena, cena * 1.23 AS brutto\nFROM ksiazki;", { db: 'biblioteka' })}
<ul><li>${C('AS')} nadaje kolumnie wyniku nową nazwę (słowo AS można pominąć: ${C('cena brutto')}),</li>
<li>alias ze spacją albo polskimi znakami ujmij w apostrofy lub odwrócone apostrofy ${C('`Cena brutto`')},</li>
<li>w wyrażeniach działają ${C('+ - * /')}, a wynik dzielenia ma 4 miejsca po przecinku: ${C('7/2')} → ${C('3.5000')},</li>
<li>${C('DIV')} to dzielenie całkowite, ${C('%')} lub ${C('MOD')} – reszta z dzielenia.</li></ul>
${SNIP("SELECT numer, cena_doba, cena_doba * 7 AS 'tydzień' FROM pokoje;", { db: 'hotel' })}
${WARN('Alias nadany w SELECT nie istnieje jeszcze w klauzuli WHERE (o niej w następnym dziale) – możesz go użyć w ORDER BY.')}`,
      `<p>After ${C('SELECT')} you can write not only a column name but also an <b>expression</b> – e.g. a calculation. Rename the header with an <b>alias</b> ${C('AS')}:</p>
${SNIP("SELECT tytul AS 'Book title', cena, cena * 1.23 AS gross\nFROM ksiazki;", { db: 'biblioteka' })}
<ul><li>${C('AS')} renames a result column (AS itself can be omitted: ${C('cena gross')}),</li>
<li>put an alias with spaces in quotes or backticks ${C('`Gross price`')},</li>
<li>expressions support ${C('+ - * /')}; division gives 4 decimal places: ${C('7/2')} → ${C('3.5000')},</li>
<li>${C('DIV')} is integer division, ${C('%')} or ${C('MOD')} – the remainder.</li></ul>
${SNIP("SELECT numer, cena_doba, cena_doba * 7 AS 'week' FROM pokoje;", { db: 'hotel' })}
${WARN('An alias defined in SELECT does not exist yet in WHERE (next chapter) – you can use it in ORDER BY.')}`),
      ex: [
        EX(T('Cena po rabacie', 'Discounted price'), "SELECT nazwa, cena, cena * 0.9 AS po_rabacie FROM produkty;", { db: 'sklep' }),
        EX(T('Działania na liczbach', 'Arithmetic'), 'SELECT 7 / 2, 7 DIV 2, 7 % 2, 2 + 3 * 4;', { db: 'sklep' }),
      ],
      tasks: [
        QZ(1, T('Do czego służy <code>AS</code> w zapytaniu SELECT?', 'What is <code>AS</code> for in SELECT?'), [T('Nadaje kolumnie wyniku inną nazwę (alias)', 'Gives a result column another name (alias)'), T('Zmienia nazwę kolumny w tabeli na stałe', 'Permanently renames a table column'), T('Sortuje wynik', 'Sorts the result'), T('Łączy dwie tabele', 'Joins two tables')], T('Alias działa tylko w wyniku zapytania – tabela się nie zmienia.', 'An alias only affects the result – the table is unchanged.')),
        OUT(1, T('Co zwróci zapytanie?', 'What does the query return?'), 'SELECT 7 / 2;', ['3', '3.5', '4'], T('Dzielenie / w MySQL daje liczbę dziesiętną z 4 miejscami po przecinku: 3.5000.', 'Division / in MySQL gives a decimal with 4 places: 3.5000.')),
        OUT(1, T('Co zwróci zapytanie?', 'What does the query return?'), 'SELECT 17 DIV 5;', ['3.4000', '2', '4'], T('DIV to dzielenie całkowite – część ułamkowa jest odrzucana.', 'DIV is integer division – the fraction is dropped.')),
        OUT(1, T('Co zwróci zapytanie?', 'What does the query return?'), 'SELECT 17 % 5;', ['3', '3.4000', '5'], T('% (MOD) to reszta z dzielenia: 17 = 3·5 + 2.', '% (MOD) is the remainder: 17 = 3·5 + 2.')),
        OUT(2, T('Jaki nagłówek będzie miała druga kolumna wyniku?', 'What header will the second column have?'), "SELECT nazwa, cena * 2 AS podwojona FROM uslugi LIMIT 0;", ['cena * 2', 'cena', 'nazwa'], T('Alias AS zastępuje nagłówek. Bez aliasu nagłówkiem byłby tekst wyrażenia.', 'AS replaces the header. Without it the header would be the expression text.'), { db: 'hotel', show: 'header:2' }),
        CODE(1, T('Pokaż <code>nazwa</code> i <code>cena</code> usług hotelu, a jako trzecią kolumnę cenę za <b>dwie</b> sztuki z aliasem <code>dwie</code>.', 'Show the hotel services\' <code>nazwa</code> and <code>cena</code>, and as a third column the price of <b>two</b> items with alias <code>dwie</code>.'), 'SELECT nazwa, cena, cena * 2 AS dwie FROM uslugi;', { db: 'hotel', names: true }),
        CODE(2, T('Wyświetl tytuły książek i ich ceny brutto (cena · 1.23) w kolumnie o nazwie <code>brutto</code>.', 'Show book titles and their gross price (price · 1.23) in a column named <code>brutto</code>.'), 'SELECT tytul, cena * 1.23 AS brutto FROM ksiazki;', { db: 'biblioteka', names: true }),
        CODE(2, T('Dla każdego pokoju pokaż <code>numer</code> i koszt pobytu na <b>3 doby</b> pod aliasem <code>trzy_doby</code>.', 'For every room show <code>numer</code> and the cost of <b>3 nights</b> as <code>trzy_doby</code>.'), 'SELECT numer, cena_doba * 3 AS trzy_doby FROM pokoje;', { db: 'hotel', names: true }),
        CODE(2, T('Skryba liczy objętość rękopisów: pokaż <code>tytul</code> oraz liczbę <b>stron</b> (każda karta to 2 strony) jako <code>strony</code>.', 'The scribe counts volume: show <code>tytul</code> and the number of <b>pages</b> (each leaf has 2 pages) as <code>strony</code>.'), 'SELECT tytul, karty * 2 AS strony FROM rekopisy;', { db: 'skryptorium', names: true }),
        FILL(2, T('Uzupełnij alias, aby kolumna miała nagłówek <code>wartosc</code>.', 'Fill in the alias so the column header is <code>wartosc</code>.'), 'SELECT nazwa, cena * stan __{AS}__ wartosc FROM produkty;', T('Słowo kluczowe AS wprowadza alias kolumny.', 'The AS keyword introduces a column alias.'), { db: 'sklep' }),
        BUG(2, T('Kolumna ma się nazywać <code>Cena brutto</code> (ze spacją). Kliknij linię z błędem.', 'The column should be called <code>Cena brutto</code> (with a space). Click the wrong line.'), "SELECT nazwa,\n       cena * 1.23 AS 'Cena brutto'\nFROM produkty;", ["AS 'Cena brutto'", 'AS Cena brutto'], T('Alias ze spacją musi być w apostrofach albo w `…` – inaczej serwer uzna „brutto” za błąd składni.', 'An alias with a space must be quoted or in `…`, otherwise "brutto" is a syntax error.'), { db: 'sklep' }),
      ],
    }),
    LES('distinct', T('DISTINCT – bez powtórzeń', 'DISTINCT – no duplicates'), {
      theory: T(`
<p>Gdy w kolumnie wartości się powtarzają, ${C('DISTINCT')} zostawi <b>każdą tylko raz</b>:</p>
${SNIP('SELECT DISTINCT miasto FROM czytelnicy;', { db: 'biblioteka' })}
<ul><li>${C('DISTINCT')} piszemy zaraz po SELECT i działa na <b>cały wiersz wyniku</b> – przy dwóch kolumnach usuwa powtórzone <i>pary</i>,</li>
<li>${C('NULL')} (brak wartości) też jest traktowany jako jedna wartość,</li>
<li>wielkość liter nie ma znaczenia: „Kraków” i „KRAKÓW” to w MariaDB ta sama wartość (porównanie <i>_ci</i> – case insensitive).</li></ul>
${SNIP('SELECT DISTINCT typ, liczba_osob FROM pokoje;', { db: 'hotel' })}`,
      `<p>When a column has repeated values, ${C('DISTINCT')} keeps <b>each one only once</b>:</p>
${SNIP('SELECT DISTINCT miasto FROM czytelnicy;', { db: 'biblioteka' })}
<ul><li>${C('DISTINCT')} goes right after SELECT and works on the <b>whole result row</b> – with two columns it removes repeated <i>pairs</i>,</li>
<li>${C('NULL')} (no value) also counts as one value,</li>
<li>letter case doesn't matter: "Kraków" and "KRAKÓW" are the same in MariaDB (<i>_ci</i> – case insensitive collation).</li></ul>
${SNIP('SELECT DISTINCT typ, liczba_osob FROM pokoje;', { db: 'hotel' })}`),
      ex: [EX(T('Kraje autorów', 'Authors\' countries'), 'SELECT DISTINCT kraj FROM autorzy;', { db: 'biblioteka' })],
      tasks: [
        QZ(1, T('Co robi <code>DISTINCT</code>?', 'What does <code>DISTINCT</code> do?'), [T('Usuwa z wyniku powtarzające się wiersze', 'Removes repeated rows from the result'), T('Usuwa duplikaty z tabeli na stałe', 'Permanently deletes duplicates from the table'), T('Sortuje malejąco', 'Sorts descending'), T('Liczy wiersze', 'Counts rows')], T('DISTINCT działa tylko na wynik zapytania.', 'DISTINCT only affects the query result.')),
        OUT(1, T('Ile wierszy zwróci zapytanie?', 'How many rows does it return?'), 'SELECT DISTINCT kraj FROM autorzy;', ['12', '1', '3'], T('Autorzy pochodzą z 4 różnych krajów: Polska, Wielka Brytania, Francja, USA.', 'The authors come from 4 countries.'), { db: 'biblioteka', show: 'count' }),
        OUT(2, T('Ile wierszy zwróci zapytanie?', 'How many rows does it return?'), 'SELECT DISTINCT pietro FROM pokoje;', ['10', '3', '5'], T('Pokoje są na piętrach 1, 2, 3 i 4.', 'Rooms are on floors 1–4.'), { db: 'hotel', show: 'count' }),
        OUT(2, T('Ile wierszy zwróci zapytanie z <b>dwiema</b> kolumnami?', 'How many rows with <b>two</b> columns?'), 'SELECT DISTINCT typ, pietro FROM pokoje;', ['4', '10', '6'], T('DISTINCT usuwa powtórzone pary (typ, piętro). Dwójki na 1. piętrze są dwie – zostaje jedna para.', 'DISTINCT removes repeated pairs; there are two doubles on floor 1 – one pair stays.'), { db: 'hotel', show: 'count' }),
        CODE(1, T('Pokaż listę <b>różnych</b> miast, z których pochodzą goście hotelu (kolumna <code>miasto</code>, bez powtórzeń).', 'Show the <b>distinct</b> cities of hotel guests (column <code>miasto</code>, no repeats).'), 'SELECT DISTINCT miasto FROM goscie;', { db: 'hotel', must: ['distinct'] }),
        CODE(2, T('Pokaż bez powtórzeń języki, w których spisano rękopisy.', 'Show, without repeats, the languages of the manuscripts.'), 'SELECT DISTINCT jezyk FROM rekopisy;', { db: 'skryptorium', must: ['distinct'] }),
        CODE(2, T('Pokaż bez powtórzeń zakony prowadzące klasztory.', 'Show, without repeats, the orders running the monasteries.'), 'SELECT DISTINCT zakon FROM klasztory;', { db: 'skryptorium', must: ['distinct'] }),
        FILL(1, T('Uzupełnij, aby każdy status zamówienia pojawił się tylko raz.', 'Fill in so that each order status appears once.'), 'SELECT __{DISTINCT}__ status FROM zamowienia;', T('DISTINCT stoi zaraz po SELECT.', 'DISTINCT goes right after SELECT.'), { db: 'sklep' }),
      ],
    }),
    LES('order', T('ORDER BY – sortowanie', 'ORDER BY – sorting'), {
      theory: T(`
<p>Bez sortowania kolejność wierszy nie jest gwarantowana. ${C('ORDER BY')} ustala ją jawnie:</p>
${SNIP('SELECT tytul, cena\nFROM ksiazki\nORDER BY cena DESC;', { db: 'biblioteka' })}
<ul><li>${C('ASC')} – rosnąco (domyślnie, można pominąć), ${C('DESC')} – malejąco,</li>
<li>można sortować po kilku kolumnach: ${C('ORDER BY nazwisko, imie')} – po imieniu tylko przy równych nazwiskach,</li>
<li>każda kolumna ma własny kierunek: ${C('ORDER BY kraj ASC, nazwisko DESC')},</li>
<li>w ${C('ORDER BY')} wolno użyć aliasu z SELECT albo numeru kolumny (${C('ORDER BY 2')}),</li>
<li>napisy są sortowane alfabetycznie po polsku (Ł po L, Ż na końcu), wartości ${C('NULL')} są na początku przy ASC.</li></ul>
${SNIP("SELECT numer, cena_doba * 7 AS tydzien\nFROM pokoje\nORDER BY tydzien DESC, numer;", { db: 'hotel' })}
${EXAM('Polecenia typu „posortuj malejąco według…” pojawiają się w niemal każdym arkuszu INF.03 – nie zapominaj o DESC.')}`,
      `<p>Without sorting, row order is not guaranteed. ${C('ORDER BY')} sets it explicitly:</p>
${SNIP('SELECT tytul, cena\nFROM ksiazki\nORDER BY cena DESC;', { db: 'biblioteka' })}
<ul><li>${C('ASC')} – ascending (default), ${C('DESC')} – descending,</li>
<li>you can sort by several columns: ${C('ORDER BY nazwisko, imie')} – by first name only when surnames are equal,</li>
<li>each column has its own direction: ${C('ORDER BY kraj ASC, nazwisko DESC')},</li>
<li>${C('ORDER BY')} may use a SELECT alias or the column number (${C('ORDER BY 2')}),</li>
<li>text is sorted alphabetically (Polish collation), ${C('NULL')} values come first with ASC.</li></ul>
${SNIP("SELECT numer, cena_doba * 7 AS tydzien\nFROM pokoje\nORDER BY tydzien DESC, numer;", { db: 'hotel' })}
${EXAM('"Sort descending by…" appears in nearly every INF.03 exam – don\'t forget DESC.')}`),
      ex: [EX(T('Czytelnicy alfabetycznie', 'Readers alphabetically'), 'SELECT nazwisko, imie, miasto FROM czytelnicy ORDER BY nazwisko;', { db: 'biblioteka' }), EX(T('Dwa klucze sortowania', 'Two sort keys'), 'SELECT kraj, nazwisko FROM autorzy ORDER BY kraj, nazwisko DESC;', { db: 'biblioteka' })],
      tasks: [
        QZ(1, T('Jak posortować wynik <b>malejąco</b>?', 'How do you sort <b>descending</b>?'), ['ORDER BY kolumna DESC', 'ORDER BY kolumna ASC', 'SORT BY kolumna DOWN', 'ORDER kolumna DESC'], T('DESC = descending (malejąco), ASC = ascending (rosnąco, domyślnie).', 'DESC = descending, ASC = ascending (default).')),
        QZ(1, T('Jaki jest domyślny kierunek sortowania w ORDER BY?', 'What is the default ORDER BY direction?'), [T('Rosnąco (ASC)', 'Ascending (ASC)'), T('Malejąco (DESC)', 'Descending (DESC)'), T('Losowo', 'Random'), T('Według klucza głównego', 'By primary key')], T('Bez ASC/DESC sortowanie jest rosnące.', 'Without ASC/DESC the sort is ascending.')),
        OUT(1, T('Jaki tytuł będzie w <b>pierwszym</b> wierszu wyniku?', 'Which title is in the <b>first</b> row?'), 'SELECT tytul FROM ksiazki ORDER BY cena DESC LIMIT 1;', ['Bieguni', 'W 80 dni dookoła świata', 'Księgi Jakubowe'], T('Malejąco – pierwsza jest najdroższa książka (89,00 zł).', 'Descending – the most expensive book (89.00) comes first.'), { db: 'biblioteka' }),
        OUT(2, T('Który klasztor będzie pierwszy?', 'Which monastery comes first?'), 'SELECT nazwa FROM klasztory ORDER BY zalozony LIMIT 1;', ['Opactwo w Mogile', 'Klasztor na Jasnej Górze', 'Opactwo w Lubiążu'], T('Rosnąco według roku założenia – najstarszy jest Tyniec (1044).', 'Ascending by year – Tyniec (1044) is the oldest.'), { db: 'skryptorium' }),
        CODE(1, T('Pokaż <code>tytul</code> i <code>rok_wydania</code> wszystkich książek, od <b>najstarszej</b> do najnowszej.', 'Show <code>tytul</code> and <code>rok_wydania</code> of all books from <b>oldest</b> to newest.'), 'SELECT tytul, rok_wydania FROM ksiazki ORDER BY rok_wydania;', { db: 'biblioteka', must: ['order\\s+by'] }),
        CODE(1, T('Pokaż <code>numer</code> i <code>cena_doba</code> pokoi od <b>najdroższego</b>.', 'Show <code>numer</code> and <code>cena_doba</code> from the <b>most expensive</b> room.'), 'SELECT numer, cena_doba FROM pokoje ORDER BY cena_doba DESC;', { db: 'hotel', must: ['desc'] }),
        CODE(2, T('Wyświetl <code>nazwisko</code> i <code>imie</code> wszystkich gości posortowane alfabetycznie po nazwisku, a przy równych nazwiskach po imieniu.', 'Show <code>nazwisko</code> and <code>imie</code> of all guests sorted by surname, then by first name.'), 'SELECT nazwisko, imie FROM goscie ORDER BY nazwisko, imie;', { db: 'hotel' }),
        CODE(2, T('Pokaż <code>tytul</code>, <code>wiek_powstania</code> i <code>karty</code> rękopisów: od najstarszego wieku, a w tym samym wieku od najgrubszego (najwięcej kart).', 'Show <code>tytul</code>, <code>wiek_powstania</code> and <code>karty</code>: oldest century first, and within a century the thickest first.'), 'SELECT tytul, wiek_powstania, karty FROM rekopisy ORDER BY wiek_powstania, karty DESC;', { db: 'skryptorium' }),
        CODE(2, T('Pokaż <code>nazwa</code> i <code>cena</code> produktów sklepu posortowane według ceny <b>malejąco</b>.', 'Show products\' <code>nazwa</code> and <code>cena</code> sorted by price <b>descending</b>.'), 'SELECT nazwa, cena FROM produkty ORDER BY cena DESC;', { db: 'sklep' }),
        CODE(3, T('Pokaż <code>nazwa</code> produktów i ich wartość w magazynie (<code>cena * stan</code>) jako <code>wartosc</code>, od największej wartości. Użyj aliasu w ORDER BY.', 'Show products\' <code>nazwa</code> and stock value (<code>cena * stan</code>) as <code>wartosc</code>, biggest first. Use the alias in ORDER BY.'), 'SELECT nazwa, cena * stan AS wartosc FROM produkty ORDER BY wartosc DESC;', { db: 'sklep', names: true, must: ['order\\s+by\\s+wartosc'] }),
        FILL(2, T('Uzupełnij: sortuj po kraju rosnąco, a w kraju po nazwisku malejąco.', 'Fill in: sort by country ascending, then surname descending.'), 'SELECT kraj, nazwisko FROM autorzy ORDER BY kraj __{ASC}__, nazwisko __{DESC}__;', T('Każda kolumna w ORDER BY ma własny kierunek.', 'Each ORDER BY column has its own direction.'), { db: 'biblioteka' }),
        BUG(2, T('Lista ma zaczynać się od najdroższej usługi. Kliknij linię z błędem.', 'The list should start with the most expensive service. Click the wrong line.'), 'SELECT nazwa, cena\nFROM uslugi\nORDER BY cena DESC;', ['ORDER BY cena DESC', 'ORDER BY cena ASC'], T('ASC sortuje rosnąco – pierwsza byłaby najtańsza usługa.', 'ASC sorts ascending – the cheapest would be first.'), { db: 'hotel' }),
      ],
    }),
    LES('limit', T('LIMIT – tylko kilka wierszy', 'LIMIT – just a few rows'), {
      theory: T(`
<p>${C('LIMIT n')} zwraca najwyżej <b>n pierwszych wierszy</b> wyniku. Razem z ORDER BY daje „top n”:</p>
${SNIP('SELECT tytul, strony\nFROM ksiazki\nORDER BY strony DESC\nLIMIT 3;', { db: 'biblioteka' })}
<ul><li>${C('LIMIT 5, 10')} – pomiń 5 wierszy i zwróć 10 kolejnych (tak działa stronicowanie: strona 2 po 5 wyników to ${C('LIMIT 5, 5')}),</li>
<li>to samo zapisze się ${C('LIMIT 10 OFFSET 5')},</li>
<li>LIMIT zawsze piszemy <b>na końcu</b> zapytania, po ORDER BY.</li></ul>
${TIP('Bez ORDER BY nie wiadomo, które wiersze są „pierwsze” – „3 najdroższe” wymaga sortowania.')}`,
      `<p>${C('LIMIT n')} returns at most the <b>first n rows</b> of the result. With ORDER BY it gives a "top n":</p>
${SNIP('SELECT tytul, strony\nFROM ksiazki\nORDER BY strony DESC\nLIMIT 3;', { db: 'biblioteka' })}
<ul><li>${C('LIMIT 5, 10')} – skip 5 rows and return the next 10 (this is paging: page 2 of 5 results is ${C('LIMIT 5, 5')}),</li>
<li>the same can be written ${C('LIMIT 10 OFFSET 5')},</li>
<li>LIMIT always goes <b>at the end</b>, after ORDER BY.</li></ul>
${TIP('Without ORDER BY it is undefined which rows are "first" – "3 most expensive" needs sorting.')}`),
      ex: [EX(T('Trzy najdroższe pokoje', 'Three most expensive rooms'), 'SELECT numer, typ, cena_doba FROM pokoje ORDER BY cena_doba DESC LIMIT 3;', { db: 'hotel' })],
      tasks: [
        QZ(1, T('Co zwróci <code>LIMIT 2, 3</code>?', 'What does <code>LIMIT 2, 3</code> return?'), [T('3 wiersze, zaczynając od trzeciego', '3 rows starting from the third'), T('2 wiersze, zaczynając od trzeciego', '2 rows starting from the third'), T('wiersze od 2 do 3', 'rows 2 to 3'), T('5 wierszy', '5 rows')], T('Pierwsza liczba to przesunięcie (ile pominąć), druga – ile zwrócić.', 'The first number is the offset, the second the count.')),
        QZ(2, T('Gdzie w zapytaniu stoi LIMIT?', 'Where does LIMIT go?'), [T('Na końcu, po ORDER BY', 'At the end, after ORDER BY'), T('Zaraz po SELECT', 'Right after SELECT'), T('Przed FROM', 'Before FROM'), T('Przed ORDER BY', 'Before ORDER BY')], T('Kolejność klauzul: SELECT … FROM … WHERE … ORDER BY … LIMIT.', 'Clause order: SELECT … FROM … WHERE … ORDER BY … LIMIT.')),
        OUT(1, T('Co zwróci zapytanie?', 'What does it return?'), 'SELECT nazwa FROM uslugi ORDER BY cena LIMIT 1;', ['Spa', 'Śniadanie', 'Parking'], T('Rosnąco po cenie – najtańsza usługa to Pralnia (25,00 zł).', 'Ascending by price – the cheapest is Pralnia (25.00).'), { db: 'hotel' }),
        OUT(2, T('Co zwróci zapytanie?', 'What does it return?'), 'SELECT numer FROM pokoje ORDER BY numer LIMIT 3, 1;', ['103', '202', '301'], T('Pomijamy 3 pierwsze numery (101, 102, 103) i bierzemy jeden – 201.', 'Skip 3 numbers (101, 102, 103) and take one – 201.'), { db: 'hotel' }),
        CODE(1, T('Pokaż <code>tytul</code> i <code>cena</code> <b>pięciu najtańszych</b> książek.', 'Show <code>tytul</code> and <code>cena</code> of the <b>five cheapest</b> books.'), 'SELECT tytul, cena FROM ksiazki ORDER BY cena LIMIT 5;', { db: 'biblioteka', must: ['limit'] }),
        CODE(2, T('Pokaż <code>tytul</code> i <code>karty</code> <b>trzech najgrubszych</b> rękopisów.', 'Show <code>tytul</code> and <code>karty</code> of the <b>three thickest</b> manuscripts.'), 'SELECT tytul, karty FROM rekopisy ORDER BY karty DESC LIMIT 3;', { db: 'skryptorium', must: ['limit'] }),
        CODE(2, T('Pokaż najdroższy produkt sklepu: tylko jego <code>nazwa</code> i <code>cena</code>.', 'Show the most expensive product: only <code>nazwa</code> and <code>cena</code>.'), 'SELECT nazwa, cena FROM produkty ORDER BY cena DESC LIMIT 1;', { db: 'sklep', must: ['limit'] }),
        CODE(3, T('Stronicowanie: pokaż <b>drugą stronę</b> listy gości (po 4 osoby na stronę) posortowanej po <code>nazwisko</code>. Kolumny: <code>nazwisko</code>, <code>imie</code>.', 'Paging: show the <b>second page</b> of guests (4 per page) sorted by <code>nazwisko</code>. Columns: <code>nazwisko</code>, <code>imie</code>.'), 'SELECT nazwisko, imie FROM goscie ORDER BY nazwisko LIMIT 4, 4;', { db: 'hotel', must: ['limit'] }),
        FILL(2, T('Uzupełnij: pokaż wiersze od 6. do 10. (pięć wierszy po pominięciu pięciu).', 'Fill in: show rows 6–10 (five rows after skipping five).'), 'SELECT nazwisko FROM czytelnicy ORDER BY nazwisko LIMIT __{5}__, __{5}__;', T('LIMIT przesunięcie, liczba – pomijamy 5, bierzemy 5.', 'LIMIT offset, count – skip 5, take 5.'), { db: 'biblioteka' }),
        BUG(2, T('Zapytanie ma pokazać 3 najstarsze rękopisy. Kliknij linię z błędem.', 'The query should show the 3 oldest manuscripts. Click the wrong line.'), 'SELECT tytul, wiek_powstania\nFROM rekopisy\nORDER BY wiek_powstania\nLIMIT 3;', ['LIMIT 3;', 'LIMIT 1, 3;'], T('LIMIT 1, 3 pomija pierwszy (najstarszy) wiersz.', 'LIMIT 1, 3 skips the first (oldest) row.'), { db: 'skryptorium' }),
      ],
    }),
  ],
});
