// Dział 4: SELECT z WHERE – warunki, operatory, LIKE, IN, BETWEEN, NULL
CH({
  id: 'where', icon: { neutral: '🎯', bibliotekarz: '🔍', recepcjonista: '🧾', skryba: '🔦' },
  name: { neutral: T('SELECT z WHERE', 'SELECT with WHERE'), bibliotekarz: T('Szukanie na półkach', 'Searching the shelves'), recepcjonista: T('Szukanie gościa', 'Finding a guest'), skryba: T('Poszukiwanie kodeksu', 'Hunting for a codex') },
  topic: T('WHERE, = <> < >, AND OR NOT, LIKE % _, IN, BETWEEN, IS NULL, daty', 'WHERE, = <> < >, AND OR NOT, LIKE % _, IN, BETWEEN, IS NULL, dates'),
  ek: ['4.2', '4.4'],
  lessons: [
    LES('porownania', T('WHERE i operatory porównania', 'WHERE and comparison operators'), {
      theory: T(`
<p>Klauzula ${C('WHERE')} <b>filtruje wiersze</b> – w wyniku zostają tylko te, dla których warunek jest prawdziwy:</p>
${SNIP("SELECT tytul, cena\nFROM ksiazki\nWHERE cena < 30;", { db: 'biblioteka' })}
${TABLE(['Operator', 'Znaczenie', 'Przykład'], [['<code>=</code>', 'równe', "<code>miasto = 'Kraków'</code>"], ['<code>&lt;&gt;</code> lub <code>!=</code>', 'różne', "<code>kraj &lt;&gt; 'Polska'</code>"], ['<code>&lt;</code> <code>&gt;</code> <code>&lt;=</code> <code>&gt;=</code>', 'mniejsze, większe…', '<code>strony &gt;= 500</code>']])}
<ul><li><b>napisy i daty</b> zapisuj w apostrofach: <code>'Kraków'</code>, <code>'2026-06-01'</code> (format RRRR-MM-DD),</li>
<li>liczby bez apostrofów: <code>cena &gt; 30</code>,</li>
<li>porównanie napisów nie rozróżnia wielkości liter: <code>'kraków' = 'Kraków'</code> jest prawdą,</li>
<li>kolejność klauzul: <code>SELECT … FROM … WHERE … ORDER BY … LIMIT</code>.</li></ul>
${SNIP("SELECT nazwisko, imie, przyjazd\nFROM goscie JOIN rezerwacje ON rezerwacje.gosc_id = goscie.id\nWHERE przyjazd >= '2026-06-10'\nORDER BY przyjazd;", { db: 'hotel' })}
${WARN('Napis bez apostrofów serwer uzna za nazwę kolumny: <code>WHERE miasto = Kraków</code> → błąd 1054 Unknown column.')}`,
      `<p>The ${C('WHERE')} clause <b>filters rows</b> – only rows where the condition is true stay in the result:</p>
${SNIP("SELECT tytul, cena\nFROM ksiazki\nWHERE cena < 30;", { db: 'biblioteka' })}
${TABLE(['Operator', 'Meaning', 'Example'], [['<code>=</code>', 'equal', "<code>miasto = 'Kraków'</code>"], ['<code>&lt;&gt;</code> or <code>!=</code>', 'not equal', "<code>kraj &lt;&gt; 'Polska'</code>"], ['<code>&lt;</code> <code>&gt;</code> <code>&lt;=</code> <code>&gt;=</code>', 'less, greater…', '<code>strony &gt;= 500</code>']])}
<ul><li>put <b>strings and dates</b> in quotes: <code>'Kraków'</code>, <code>'2026-06-01'</code> (YYYY-MM-DD),</li>
<li>numbers without quotes: <code>cena &gt; 30</code>,</li>
<li>string comparison ignores letter case: <code>'kraków' = 'Kraków'</code> is true,</li>
<li>clause order: <code>SELECT … FROM … WHERE … ORDER BY … LIMIT</code>.</li></ul>
${SNIP("SELECT nazwisko, imie, przyjazd\nFROM goscie JOIN rezerwacje ON rezerwacje.gosc_id = goscie.id\nWHERE przyjazd >= '2026-06-10'\nORDER BY przyjazd;", { db: 'hotel' })}
${WARN('A string without quotes is taken as a column name: <code>WHERE miasto = Kraków</code> → error 1054 Unknown column.')}`),
      ex: [EX(T('Goście z Krakowa', 'Guests from Kraków'), "SELECT imie, nazwisko FROM goscie WHERE miasto = 'Kraków';", { db: 'hotel' }), EX(T('Grube rękopisy', 'Thick manuscripts'), 'SELECT tytul, karty FROM rekopisy WHERE karty >= 200 ORDER BY karty DESC;', { db: 'skryptorium' })],
      tasks: [
        QZ(1, T('Do czego służy klauzula <code>WHERE</code>?', 'What is <code>WHERE</code> for?'), [T('Do wybierania wierszy spełniających warunek', 'Choosing rows that meet a condition'), T('Do wybierania kolumn', 'Choosing columns'), T('Do sortowania', 'Sorting'), T('Do zmiany nazwy tabeli', 'Renaming a table')], T('Kolumny wybierasz po SELECT, wiersze filtrujesz w WHERE.', 'Columns go after SELECT; rows are filtered in WHERE.')),
        QZ(1, T('Który zapis jest poprawny dla miasta Gdańsk?', 'Which is correct for the city Gdańsk?'), ["WHERE miasto = 'Gdańsk'", 'WHERE miasto = Gdańsk', 'WHERE miasto == "Gdańsk"', "WHERE 'miasto' = Gdańsk"], T('Napis w apostrofach, pojedyncze = jako porównanie.', 'A quoted string and a single = for comparison.')),
        QZ(1, T('Który operator oznacza „różne od”?', 'Which operator means "not equal"?'), ['<>', '><', '=!', '=/='], T('W SQL „różne” to <> (MySQL przyjmuje też !=).', 'In SQL "not equal" is <> (MySQL also accepts !=).')),
        QZ(2, T('Gdzie w zapytaniu stoi <code>WHERE</code>?', 'Where does <code>WHERE</code> go?'), [T('Po FROM, a przed ORDER BY', 'After FROM, before ORDER BY'), T('Przed FROM', 'Before FROM'), T('Po ORDER BY', 'After ORDER BY'), T('Na samym końcu, po LIMIT', 'At the very end, after LIMIT')], T('SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT.', 'SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT.')),
        OUT(1, T('Ile wierszy zwróci zapytanie?', 'How many rows?'), "SELECT * FROM goscie WHERE miasto = 'Kraków';", ['1', '2', '10'], T('Z Krakowa są trzej goście: Nowicka, Krawczyk, Wieczorek.', 'Three guests are from Kraków.'), { db: 'hotel', show: 'count' }),
        OUT(1, T('Co zwróci zapytanie?', 'What does it return?'), "SELECT nazwa FROM uslugi WHERE cena = 150;", ['Kolacja', 'Empty set', 'Rower'], T('Tylko spa kosztuje 150 zł.', 'Only Spa costs 150.'), { db: 'hotel' }),
        OUT(2, T('Co się stanie?', 'What happens?'), 'SELECT nazwisko FROM goscie WHERE miasto = Kraków;', ['Empty set', "Nowicka", 'ERROR 1064 (42000): syntax error'], T('Bez apostrofów Kraków to nazwa kolumny, a takiej kolumny nie ma.', 'Without quotes Kraków is a column name – no such column.'), { db: 'hotel' }),
        OUT(2, T('Ile wierszy zwróci zapytanie?', 'How many rows?'), "SELECT * FROM autorzy WHERE kraj <> 'Polska';", ['8', '12', '3'], T('Spoza Polski są: Tolkien, Christie, Verne, Pratchett, Le Guin.', 'Non-Polish: Tolkien, Christie, Verne, Pratchett, Le Guin.'), { db: 'biblioteka', show: 'count' }),
        CODE(1, T('Pokaż <code>tytul</code> i <code>cena</code> książek tańszych niż 30 zł.', 'Show <code>tytul</code> and <code>cena</code> of books cheaper than 30.'), 'SELECT tytul, cena FROM ksiazki WHERE cena < 30;', { db: 'biblioteka', must: ['where'] }),
        CODE(1, T('Pokaż wszystkie kolumny pokoi na <b>3. piętrze</b>.', 'Show all columns of rooms on the <b>3rd floor</b>.'), 'SELECT * FROM pokoje WHERE pietro = 3;', { db: 'hotel', must: ['where'] }),
        CODE(1, T('Pokaż <code>imie</code> i <code>nazwisko</code> czytelników z Warszawy.', 'Show <code>imie</code> and <code>nazwisko</code> of readers from Warszawa.'), "SELECT imie, nazwisko FROM czytelnicy WHERE miasto = 'Warszawa';", { db: 'biblioteka', must: ['where'] }),
        CODE(2, T('Pokaż <code>tytul</code> i <code>wiek_powstania</code> rękopisów powstałych <b>przed</b> XIII wiekiem (wiek mniejszy niż 13).', 'Show <code>tytul</code> and <code>wiek_powstania</code> of manuscripts made <b>before</b> the 13th century.'), 'SELECT tytul, wiek_powstania FROM rekopisy WHERE wiek_powstania < 13;', { db: 'skryptorium', must: ['where'] }),
        CODE(2, T('Pokaż <code>nazwa</code> i <code>stan</code> produktów, których <b>nie ma</b> w magazynie (stan równy 0).', 'Show <code>nazwa</code> and <code>stan</code> of products <b>out of stock</b> (stock 0).'), 'SELECT nazwa, stan FROM produkty WHERE stan = 0;', { db: 'sklep', must: ['where'] }),
        CODE(2, T('Pokaż rezerwacje (wszystkie kolumny) z przyjazdem <b>od 15 czerwca 2026</b> włącznie, posortowane po dacie przyjazdu.', 'Show bookings (all columns) arriving <b>from 15 June 2026</b> inclusive, sorted by arrival.'), "SELECT * FROM rezerwacje WHERE przyjazd >= '2026-06-15' ORDER BY przyjazd;", { db: 'hotel', must: ['where'] }),
        FILL(1, T('Uzupełnij warunek: tylko apartamenty.', 'Fill in the condition: only apartments.'), "SELECT numer, cena_doba FROM pokoje __{WHERE}__ typ = __{'apartament'}__;", T('WHERE + napis w apostrofach.', 'WHERE + a quoted string.'), { db: 'hotel' }),
        BUG(1, T('Zapytanie ma pokazać książki droższe niż 40 zł. Kliknij linię z błędem.', 'The query should show books over 40. Click the wrong line.'), 'SELECT tytul, cena\nFROM ksiazki\nWHERE cena > 40;', ['WHERE cena > 40;', 'WHERE cena < 40;'], T('Odwrócony znak – < wybiera tańsze książki.', 'Reversed sign – < picks cheaper books.'), { db: 'biblioteka' }),
      ],
    }),
    LES('logiczne', T('AND, OR, NOT i nawiasy', 'AND, OR, NOT and parentheses'), {
      theory: T(`
<p>Warunki łączymy operatorami logicznymi:</p>
${TABLE(['Operator', 'Wynik jest prawdą, gdy…'], [['<code>A AND B</code>', 'oba warunki są prawdziwe'], ['<code>A OR B</code>', 'co najmniej jeden jest prawdziwy'], ['<code>NOT A</code>', 'A jest fałszem']])}
${SNIP("SELECT numer, typ, cena_doba\nFROM pokoje\nWHERE typ = 'dwójka' AND cena_doba < 300;", { db: 'hotel' })}
${KEY('<code>AND</code> ma pierwszeństwo przed <code>OR</code> (jak mnożenie przed dodawaniem). Gdy łączysz oba – <b>używaj nawiasów</b>.')}
${SNIP("-- pokoje z widokiem na jezioro lub góry, ale tańsze niż 500 zł\nSELECT numer, widok, cena_doba\nFROM pokoje\nWHERE (widok = 'jezioro' OR widok = 'góry') AND cena_doba < 500;", { db: 'hotel' })}
${WARN('Bez nawiasów <code>widok = \'jezioro\' OR widok = \'góry\' AND cena_doba &lt; 500</code> znaczy: <i>jezioro</i> (w dowolnej cenie) <b>lub</b> (góry i taniej niż 500).')}`,
      `<p>Conditions are combined with logical operators:</p>
${TABLE(['Operator', 'True when…'], [['<code>A AND B</code>', 'both conditions are true'], ['<code>A OR B</code>', 'at least one is true'], ['<code>NOT A</code>', 'A is false']])}
${SNIP("SELECT numer, typ, cena_doba\nFROM pokoje\nWHERE typ = 'dwójka' AND cena_doba < 300;", { db: 'hotel' })}
${KEY('<code>AND</code> binds before <code>OR</code> (like multiplication before addition). When you mix them – <b>use parentheses</b>.')}
${SNIP("-- rooms with a lake or mountain view, but cheaper than 500\nSELECT numer, widok, cena_doba\nFROM pokoje\nWHERE (widok = 'jezioro' OR widok = 'góry') AND cena_doba < 500;", { db: 'hotel' })}
${WARN('Without parentheses <code>widok = \'jezioro\' OR widok = \'góry\' AND cena_doba &lt; 500</code> means: <i>lake</i> (any price) <b>or</b> (mountains and under 500).')}`),
      ex: [EX(T('Polscy autorzy fantastyki', 'Polish fantasy authors'), "SELECT tytul, rok_wydania FROM ksiazki WHERE kategoria_id = 2 AND rok_wydania > 1960;", { db: 'biblioteka' })],
      tasks: [
        QZ(1, T('Kiedy warunek <code>A AND B</code> jest prawdziwy?', 'When is <code>A AND B</code> true?'), [T('Gdy oba warunki są prawdziwe', 'When both are true'), T('Gdy choć jeden jest prawdziwy', 'When at least one is true'), T('Gdy oba są fałszywe', 'When both are false'), T('Zawsze', 'Always')], T('AND – oba naraz, OR – co najmniej jeden.', 'AND – both, OR – at least one.')),
        QZ(2, T('Który operator ma wyższy priorytet?', 'Which operator has higher precedence?'), ['AND', 'OR', T('Mają równy', 'They are equal'), T('Zależy od serwera', 'Depends on the server')], T('AND wiąże mocniej niż OR – dlatego przy mieszaniu stosuj nawiasy.', 'AND binds tighter than OR – use parentheses.')),
        OUT(2, T('Ile wierszy zwróci zapytanie?', 'How many rows?'), "SELECT * FROM pokoje WHERE widok = 'jezioro' OR widok = 'góry' AND cena_doba < 500;", ['3', '7', '2'], T('AND najpierw: jezioro (3 pokoje, każda cena) LUB góry tańsze niż 500 (302, 303) = 5.', 'AND first: lake (3 rooms) OR mountains under 500 (302, 303) = 5.'), { db: 'hotel', show: 'count' }),
        OUT(2, T('Ile wierszy zwróci zapytanie z nawiasami?', 'How many rows with parentheses?'), "SELECT * FROM pokoje WHERE (widok = 'jezioro' OR widok = 'góry') AND cena_doba < 500;", ['5', '6', '2'], T('Jezioro lub góry, i taniej niż 500: 202, 203, 302, 303.', 'Lake or mountains, under 500: 202, 203, 302, 303.'), { db: 'hotel', show: 'count' }),
        OUT(1, T('Ile wierszy zwróci zapytanie?', 'How many rows?'), "SELECT * FROM czytelnicy WHERE NOT miasto = 'Kraków';", ['10', '3', '7'], T('NOT odwraca warunek. Uwaga: Igor ma miasto NULL – porównanie z NULL nie jest ani prawdą, ani fałszem, więc NOT też go nie wybierze.', 'NOT negates. Igor has NULL city – comparing with NULL is neither true nor false, so NOT skips him too.'), { db: 'biblioteka', show: 'count' }),
        CODE(1, T('Pokaż <code>numer</code> i <code>cena_doba</code> pokoi typu <code>dwójka</code>, które kosztują <b>mniej niż 300</b> zł.', 'Show <code>numer</code> and <code>cena_doba</code> of <code>dwójka</code> rooms under <b>300</b>.'), "SELECT numer, cena_doba FROM pokoje WHERE typ = 'dwójka' AND cena_doba < 300;", { db: 'hotel', must: ['and'] }),
        CODE(2, T('Pokaż <code>imie</code>, <code>nazwisko</code>, <code>miasto</code> gości z Krakowa <b>lub</b> Warszawy.', 'Show <code>imie</code>, <code>nazwisko</code>, <code>miasto</code> of guests from Kraków <b>or</b> Warszawa.'), "SELECT imie, nazwisko, miasto FROM goscie WHERE miasto = 'Kraków' OR miasto = 'Warszawa';", { db: 'hotel' }),
        CODE(2, T('Pokaż <code>tytul</code> rękopisów po <b>polsku</b>, które mają co najmniej 10 iluminacji.', 'Show <code>tytul</code> of <b>Polish</b> manuscripts with at least 10 illuminations.'), "SELECT tytul FROM rekopisy WHERE jezyk = 'polski' AND iluminacje >= 10;", { db: 'skryptorium', must: ['and'] }),
        CODE(2, T('Pokaż <code>nazwa</code>, <code>cena</code> produktów z kategorii 1 <b>lub</b> 2, które kosztują mniej niż 5 zł. Pamiętaj o nawiasach!', 'Show <code>nazwa</code>, <code>cena</code> of products in category 1 <b>or</b> 2 cheaper than 5. Mind the parentheses!'), 'SELECT nazwa, cena FROM produkty WHERE (kategoria_id = 1 OR kategoria_id = 2) AND cena < 5;', { db: 'sklep' }),
        CODE(3, T('Pokaż wszystkie kolumny pokoi, które <b>nie są</b> jedynkami i mają widok na <b>góry</b> albo <b>jezioro</b>.', 'Show all columns of rooms that are <b>not</b> singles and have a <b>mountain</b> or <b>lake</b> view.'), "SELECT * FROM pokoje WHERE typ <> 'jedynka' AND (widok = 'góry' OR widok = 'jezioro');", { db: 'hotel' }),
        FILL(2, T('Uzupełnij: zamówienia nowe lub wysłane.', 'Fill in: orders that are new or shipped.'), "SELECT * FROM zamowienia WHERE status = 'nowe' __{OR}__ status = 'wysłane';", T('Wystarczy jeden z warunków – OR.', 'One condition is enough – OR.'), { db: 'sklep' }),
        BUG(2, T('Zapytanie ma pokazać tanie (poniżej 200 zł) pokoje na 1. <b>lub</b> 2. piętrze. Kliknij linię z błędem.', 'The query should show cheap (under 200) rooms on floor 1 <b>or</b> 2. Click the wrong line.'), "SELECT numer, pietro, cena_doba\nFROM pokoje\nWHERE (pietro = 1 OR pietro = 2)\n  AND cena_doba < 200;", ['WHERE (pietro = 1 OR pietro = 2)', 'WHERE pietro = 1 OR pietro = 2'], T('Bez nawiasów AND łączy się tylko z pietro = 2 – droższe pokoje z 1. piętra też trafią do wyniku.', 'Without parentheses AND only applies to floor 2 – expensive floor-1 rooms slip in.'), { db: 'hotel' }),
      ],
    }),
    LES('like', T('LIKE, IN, BETWEEN', 'LIKE, IN, BETWEEN'), {
      theory: T(`
${TABLE(['Operator', 'Znaczenie', 'Przykład'], [
  ['<code>LIKE</code>', 'dopasowanie wzorca: <code>%</code> – dowolny ciąg znaków (także pusty), <code>_</code> – dokładnie jeden znak', "<code>nazwisko LIKE 'K%'</code> – na K"],
  ['<code>IN (…)</code>', 'wartość jest jedną z listy', "<code>miasto IN ('Kraków', 'Gdańsk')</code>"],
  ['<code>BETWEEN a AND b</code>', 'wartość w przedziale <b>z końcami</b>', '<code>cena BETWEEN 20 AND 30</code>'],
  ['<code>NOT LIKE</code>, <code>NOT IN</code>, <code>NOT BETWEEN</code>', 'zaprzeczenia', "<code>typ NOT IN ('jedynka')</code>"],
])}
${SNIP("SELECT tytul FROM ksiazki WHERE tytul LIKE '%dni%';\nSELECT nazwisko FROM czytelnicy WHERE nazwisko LIKE '_o%';", { db: 'biblioteka' })}
${SNIP("SELECT numer, cena_doba FROM pokoje WHERE cena_doba BETWEEN 250 AND 400;\nSELECT nazwisko, przyjazd FROM goscie JOIN rezerwacje ON gosc_id = goscie.id\nWHERE przyjazd BETWEEN '2026-06-01' AND '2026-06-30';", { db: 'hotel' })}
${KEY('<code>LIKE</code> w MariaDB nie rozróżnia wielkości liter: <code>\'k%\'</code> znajdzie też „Kowalski”.')}
${EXAM('„Nazwiska zaczynające się na literę …” → <code>LIKE \'X%\'</code>; „kończące się na …” → <code>LIKE \'%X\'</code>; „zawierające …” → <code>LIKE \'%X%\'</code>.')}`,
      `${TABLE(['Operator', 'Meaning', 'Example'], [
  ['<code>LIKE</code>', 'pattern match: <code>%</code> – any string (also empty), <code>_</code> – exactly one char', "<code>nazwisko LIKE 'K%'</code> – starts with K"],
  ['<code>IN (…)</code>', 'value is one of a list', "<code>miasto IN ('Kraków', 'Gdańsk')</code>"],
  ['<code>BETWEEN a AND b</code>', 'value in a range <b>including the ends</b>', '<code>cena BETWEEN 20 AND 30</code>'],
  ['<code>NOT LIKE</code>, <code>NOT IN</code>, <code>NOT BETWEEN</code>', 'negations', "<code>typ NOT IN ('jedynka')</code>"],
])}
${SNIP("SELECT tytul FROM ksiazki WHERE tytul LIKE '%dni%';\nSELECT nazwisko FROM czytelnicy WHERE nazwisko LIKE '_o%';", { db: 'biblioteka' })}
${SNIP("SELECT numer, cena_doba FROM pokoje WHERE cena_doba BETWEEN 250 AND 400;\nSELECT nazwisko, przyjazd FROM goscie JOIN rezerwacje ON gosc_id = goscie.id\nWHERE przyjazd BETWEEN '2026-06-01' AND '2026-06-30';", { db: 'hotel' })}
${KEY('<code>LIKE</code> in MariaDB is case-insensitive: <code>\'k%\'</code> also finds "Kowalski".')}
${EXAM('"Surnames starting with …" → <code>LIKE \'X%\'</code>; "ending with …" → <code>LIKE \'%X\'</code>; "containing …" → <code>LIKE \'%X%\'</code>.')}`),
      ex: [EX(T('Wzorce LIKE', 'LIKE patterns'), "SELECT nazwa FROM produkty WHERE nazwa LIKE 'B%';\nSELECT nazwa FROM produkty WHERE nazwa LIKE '%a';", { db: 'sklep' })],
      tasks: [
        QZ(1, T('Co oznacza <code>%</code> we wzorcu LIKE?', 'What does <code>%</code> mean in a LIKE pattern?'), [T('Dowolny ciąg znaków (także pusty)', 'Any string (also empty)'), T('Dokładnie jeden znak', 'Exactly one character'), T('Procent', 'Percent'), T('Cyfrę', 'A digit')], T('% – dowolnie wiele znaków, _ – dokładnie jeden.', '% – any number of chars, _ – exactly one.')),
        QZ(1, T('Który warunek znajdzie nazwiska <b>kończące się</b> na „ska”?', 'Which finds surnames <b>ending</b> with "ska"?'), ["nazwisko LIKE '%ska'", "nazwisko LIKE 'ska%'", "nazwisko LIKE '%ska%'", "nazwisko = '%ska'"], T('% na początku – cokolwiek przed „ska”, nic po nim.', '% first – anything before "ska", nothing after.')),
        QZ(2, T('Czy <code>BETWEEN 10 AND 20</code> obejmuje wartości 10 i 20?', 'Does <code>BETWEEN 10 AND 20</code> include 10 and 20?'), [T('Tak, oba końce', 'Yes, both ends'), T('Nie, żadnego', 'No, neither'), T('Tylko 10', 'Only 10'), T('Tylko 20', 'Only 20')], T('BETWEEN a AND b to to samo co >= a AND <= b.', 'BETWEEN a AND b equals >= a AND <= b.')),
        QZ(2, T('Który zapis jest równoważny <code>miasto IN (\'Kraków\', \'Gdańsk\')</code>?', 'Which is equivalent to <code>miasto IN (\'Kraków\', \'Gdańsk\')</code>?'), ["miasto = 'Kraków' OR miasto = 'Gdańsk'", "miasto = 'Kraków' AND miasto = 'Gdańsk'", "miasto LIKE 'Kraków, Gdańsk'", "miasto BETWEEN 'Kraków' AND 'Gdańsk'"], T('IN to skrót dla wielu warunków połączonych OR.', 'IN is a shortcut for several ORs.')),
        OUT(1, T('Co zwróci zapytanie?', 'What does it return?'), "SELECT nazwisko FROM autorzy WHERE nazwisko LIKE 'S%' ORDER BY nazwisko;", ['+-------------+\n| nazwisko    |\n+-------------+\n| Sienkiewicz |\n+-------------+', 'Empty set', '+-------------+\n| nazwisko    |\n+-------------+\n| Sapkowski   |\n| Sienkiewicz |\n+-------------+'], T('Na S: Sapkowski, Sienkiewicz, Szymborska.', 'Starting with S: Sapkowski, Sienkiewicz, Szymborska.'), { db: 'biblioteka' }),
        OUT(2, T('Ile wierszy zwróci zapytanie?', 'How many rows?'), "SELECT * FROM czytelnicy WHERE nazwisko LIKE '_o%';", ['0', '10', '2'], T('Druga litera „o”: Nowak, Kowalski, Kozłowski.', 'Second letter "o": Nowak, Kowalski, Kozłowski.'), { db: 'biblioteka', show: 'count' }),
        OUT(2, T('Ile wierszy zwróci zapytanie?', 'How many rows?'), 'SELECT * FROM ksiazki WHERE rok_wydania BETWEEN 1890 AND 1900;', ['2', '4', '1'], T('Lata 1890–1900 z końcami: Lalka (1890), Quo vadis (1896), Krzyżacy (1900).', '1890–1900 inclusive: Lalka, Quo vadis, Krzyżacy.'), { db: 'biblioteka', show: 'count' }),
        CODE(1, T('Pokaż <code>imie</code> i <code>nazwisko</code> czytelników, których nazwisko zaczyna się na <b>K</b>.', 'Show <code>imie</code> and <code>nazwisko</code> of readers whose surname starts with <b>K</b>.'), "SELECT imie, nazwisko FROM czytelnicy WHERE nazwisko LIKE 'K%';", { db: 'biblioteka', must: ['like'] }),
        CODE(1, T('Pokaż <code>tytul</code> książek, w których tytule występuje słowo <b>„świat”</b> (w dowolnym miejscu).', 'Show <code>tytul</code> of books with <b>"świat"</b> anywhere in the title.'), "SELECT tytul FROM ksiazki WHERE tytul LIKE '%świat%';", { db: 'biblioteka', must: ['like'] }),
        CODE(2, T('Pokaż <code>nazwa</code> i <code>miasto</code> klasztorów z Krakowa, Lądu <b>lub</b> Lubiąża – użyj <code>IN</code>.', 'Show <code>nazwa</code> and <code>miasto</code> of monasteries in Kraków, Ląd <b>or</b> Lubiąż – use <code>IN</code>.'), "SELECT nazwa, miasto FROM klasztory WHERE miasto IN ('Kraków', 'Ląd', 'Lubiąż');", { db: 'skryptorium', must: ['\\bin\\s*\\('] }),
        CODE(2, T('Pokaż <code>numer</code> i <code>cena_doba</code> pokoi w cenie <b>od 250 do 480</b> zł włącznie – użyj <code>BETWEEN</code>.', 'Show <code>numer</code> and <code>cena_doba</code> of rooms priced <b>250–480</b> inclusive – use <code>BETWEEN</code>.'), 'SELECT numer, cena_doba FROM pokoje WHERE cena_doba BETWEEN 250 AND 480;', { db: 'hotel', must: ['between'] }),
        CODE(2, T('Pokaż wszystkie kolumny wypożyczeń z <b>maja 2026</b> (data_wypozyczenia od 1 do 31 maja).', 'Show all loan columns from <b>May 2026</b> (loan date 1–31 May).'), "SELECT * FROM wypozyczenia WHERE data_wypozyczenia BETWEEN '2026-05-01' AND '2026-05-31';", { db: 'biblioteka' }),
        CODE(3, T('Pokaż <code>nazwisko</code> gości, których nazwisko <b>nie</b> kończy się na „k” i którzy nie są z Polski.', 'Show <code>nazwisko</code> of guests whose surname does <b>not</b> end in "k" and who are not from Poland.'), "SELECT nazwisko FROM goscie WHERE nazwisko NOT LIKE '%k' AND kraj <> 'Polska';", { db: 'hotel', must: ['not\\s+like'] }),
        FILL(1, T('Uzupełnij: imiona czytelników zaczynające się na „Ma”.', 'Fill in: readers\' first names starting with "Ma".'), "SELECT imie FROM czytelnicy WHERE imie __{LIKE}__ __{'Ma%'}__;", T("LIKE 'Ma%' – „Ma” i potem cokolwiek.", "LIKE 'Ma%' – \"Ma\" then anything."), { db: 'biblioteka' }),
        BUG(2, T('Zapytanie ma znaleźć produkty z kategorii 1, 3 i 5. Kliknij linię z błędem.', 'The query should find products in categories 1, 3 and 5. Click the wrong line.'), 'SELECT nazwa, kategoria_id\nFROM produkty\nWHERE kategoria_id IN (1, 3, 5);', ['IN (1, 3, 5)', 'BETWEEN 1 AND 5'], T('BETWEEN 1 AND 5 obejmie też kategorie 2 i 4.', 'BETWEEN 1 AND 5 also includes categories 2 and 4.'), { db: 'sklep' }),
      ],
    }),
    LES('null', T('NULL – brak wartości', 'NULL – no value'), {
      theory: T(`
<p>${C('NULL')} to <b>brak wartości</b>. Każde porównanie z NULL (<code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>…) daje wynik <b>nieznany</b> – wiersz nie trafi do wyniku. Dlatego NULL sprawdzamy specjalnym operatorem:</p>
${SNIP('SELECT imie, nazwisko FROM czytelnicy WHERE email IS NULL;\nSELECT imie, nazwisko FROM czytelnicy WHERE email IS NOT NULL;', { db: 'biblioteka' })}
${TABLE(['Warunek', 'Działa?'], [['<code>email IS NULL</code>', '✔ wiersze bez e-maila'], ['<code>email = NULL</code>', '✘ zawsze pusty wynik'], ['<code>email IS NOT NULL</code>', '✔ wiersze z e-mailem']])}
${KEY('Wypożyczenie bez daty zwrotu (<code>data_zwrotu IS NULL</code>) to książka, która <b>nadal jest u czytelnika</b>.')}
${TIP('Funkcja <code>IFNULL(kolumna, \'brak\')</code> pokaże tekst zamiast NULL – więcej w dziale o funkcjach.')}`,
      `<p>${C('NULL')} means <b>no value</b>. Any comparison with NULL (<code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>…) gives <b>unknown</b> – the row is not returned. So NULL has its own operator:</p>
${SNIP('SELECT imie, nazwisko FROM czytelnicy WHERE email IS NULL;\nSELECT imie, nazwisko FROM czytelnicy WHERE email IS NOT NULL;', { db: 'biblioteka' })}
${TABLE(['Condition', 'Works?'], [['<code>email IS NULL</code>', '✔ rows without an e-mail'], ['<code>email = NULL</code>', '✘ always an empty result'], ['<code>email IS NOT NULL</code>', '✔ rows with an e-mail']])}
${KEY('A loan without a return date (<code>data_zwrotu IS NULL</code>) is a book <b>still with the reader</b>.')}
${TIP('<code>IFNULL(column, \'none\')</code> shows text instead of NULL – more in the functions chapter.')}`),
      ex: [EX(T('Książki jeszcze niezwrócone', 'Books not returned yet'), 'SELECT ksiazka_id, czytelnik_id, data_wypozyczenia FROM wypozyczenia WHERE data_zwrotu IS NULL;', { db: 'biblioteka' })],
      tasks: [
        QZ(1, T('Jak poprawnie wybrać gości <b>bez</b> numeru telefonu?', 'How do you select guests <b>without</b> a phone?'), ['WHERE telefon IS NULL', 'WHERE telefon = NULL', "WHERE telefon = ''", 'WHERE telefon = 0'], T('Do NULL służy IS NULL – porównanie = NULL nigdy nie jest prawdą.', 'Use IS NULL – = NULL is never true.')),
        QZ(2, T('Ile wierszy zwraca zawsze warunek <code>WHERE kolumna = NULL</code>?', 'How many rows does <code>WHERE column = NULL</code> always return?'), [T('Zero', 'Zero'), T('Wszystkie z NULL', 'All rows with NULL'), T('Wszystkie wiersze', 'All rows'), T('Błąd składni', 'A syntax error')], T('Porównanie z NULL daje „nieznane”, a WHERE przepuszcza tylko „prawdę”.', 'Comparing with NULL gives unknown; WHERE only lets true through.')),
        OUT(1, T('Ile wierszy zwróci zapytanie?', 'How many rows?'), 'SELECT * FROM goscie WHERE email IS NULL;', ['0', '10', '1'], T('Bez e-maila: Zając, Novak, Wieczorek.', 'No e-mail: Zając, Novak, Wieczorek.'), { db: 'hotel', show: 'count' }),
        OUT(2, T('Ile wierszy zwróci zapytanie?', 'How many rows?'), 'SELECT * FROM goscie WHERE email = NULL;', ['3', '7', '10'], T('= NULL nigdy nie jest prawdą – wynik zawsze pusty.', '= NULL is never true – always empty.'), { db: 'hotel', show: 'count' }),
        CODE(1, T('Pokaż <code>imie</code> i <code>nazwisko</code> czytelników, którzy <b>nie podali</b> adresu e-mail.', 'Show <code>imie</code> and <code>nazwisko</code> of readers <b>without</b> an e-mail.'), 'SELECT imie, nazwisko FROM czytelnicy WHERE email IS NULL;', { db: 'biblioteka', must: ['is\\s+null'] }),
        CODE(2, T('Pokaż wszystkie kolumny wypożyczeń, które <b>nie zostały jeszcze zwrócone</b>.', 'Show all columns of loans <b>not returned yet</b>.'), 'SELECT * FROM wypozyczenia WHERE data_zwrotu IS NULL;', { db: 'biblioteka', must: ['is\\s+null'] }),
        CODE(2, T('Pokaż <code>tytul</code> i <code>data_rozpoczecia</code> przepisań, które są <b>już ukończone</b> (data ukończenia jest wpisana).', 'Show <code>rekopis_id</code>, <code>data_rozpoczecia</code> of copyings that are <b>finished</b> (finish date set).'), 'SELECT rekopis_id, data_rozpoczecia FROM przepisania WHERE ukonczono IS NOT NULL;', { db: 'skryptorium', must: ['is\\s+not\\s+null'] }),
        CODE(3, T('Pokaż <code>nazwa</code> produktów, które <b>nie mają opisu</b> albo są niedostępne (stan 0).', 'Show <code>nazwa</code> of products <b>without a description</b> or out of stock (stock 0).'), 'SELECT nazwa FROM produkty WHERE opis IS NULL OR stan = 0;', { db: 'sklep', must: ['is\\s+null'] }),
        FILL(1, T('Uzupełnij: książki bez przypisanej kategorii.', 'Fill in: books without a category.'), 'SELECT tytul FROM ksiazki WHERE kategoria_id __{IS NULL}__;', T('Brak wartości sprawdza IS NULL.', 'IS NULL checks for no value.'), { db: 'biblioteka' }),
        BUG(2, T('Zapytanie ma pokazać skrybów bez przydomka. Kliknij linię z błędem.', 'The query should show scribes without a nickname. Click the wrong line.'), 'SELECT imie, staz\nFROM skrybowie\nWHERE przydomek IS NULL;', ['WHERE przydomek IS NULL;', 'WHERE przydomek = NULL;'], T('= NULL zawsze daje pusty wynik.', '= NULL always gives an empty result.'), { db: 'skryptorium' }),
      ],
    }),
  ],
});
