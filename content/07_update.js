// Dział 7: UPDATE – zmiana rekordów
CH({
  id: 'update', icon: { neutral: '✏️', bibliotekarz: '🏷️', recepcjonista: '🧳', skryba: '📝' },
  name: { neutral: T('UPDATE – zmiana danych', 'UPDATE – changing data'), bibliotekarz: T('Nowe ceny i zwroty', 'New prices and returns'), recepcjonista: T('Zmiany w rezerwacjach', 'Changing bookings'), skryba: T('Poprawki w kronice', 'Corrections in the chronicle') },
  topic: T('UPDATE … SET … WHERE, kilka kolumn, wyrażenia, NULL, ORDER BY i LIMIT, UPDATE z JOIN', 'UPDATE … SET … WHERE, several columns, expressions, NULL, ORDER BY and LIMIT, UPDATE with JOIN'),
  ek: ['4.2', '4.5', '4.7'],
  lessons: [
    LES('upd1', T('UPDATE … SET … WHERE', 'UPDATE … SET … WHERE'), {
      theory: T(`
<p>${C('UPDATE')} zmienia wartości w <b>istniejących</b> wierszach:</p>
${SNIP("UPDATE pokoje\nSET cena_doba = 280.00\nWHERE numer = 103;", { db: 'hotel' })}
<ul><li>po ${C('SET')} wypisujesz <code>kolumna = nowa_wartość</code> (kilka – po przecinku),</li>
<li>${C('WHERE')} wybiera wiersze do zmiany – najczęściej po kluczu głównym,</li>
<li>nowa wartość może być wyrażeniem z bieżącą wartością: <code>cena = cena * 1.1</code>,</li>
<li>serwer odpowie np. <code>Rows matched: 1  Changed: 1</code> – <i>matched</i> to wiersze spełniające WHERE, <i>changed</i> – faktycznie zmienione.</li></ul>
${WARN('<b>UPDATE bez WHERE zmieni WSZYSTKIE wiersze tabeli!</b> Zanim wykonasz UPDATE, uruchom <code>SELECT * FROM … WHERE …</code> z tym samym warunkiem.')}
${EXAM('Typowe polecenie INF.03: „Zaktualizuj …, ustawiając wartość … dla rekordu o identyfikatorze …”.')}`,
      `<p>${C('UPDATE')} changes values in <b>existing</b> rows:</p>
${SNIP("UPDATE pokoje\nSET cena_doba = 280.00\nWHERE numer = 103;", { db: 'hotel' })}
<ul><li>after ${C('SET')} write <code>column = new_value</code> (several – comma-separated),</li>
<li>${C('WHERE')} chooses the rows to change – usually by primary key,</li>
<li>the new value can use the current one: <code>cena = cena * 1.1</code>,</li>
<li>the server answers e.g. <code>Rows matched: 1  Changed: 1</code> – <i>matched</i> rows meet WHERE, <i>changed</i> were really changed.</li></ul>
${WARN('<b>UPDATE without WHERE changes ALL rows!</b> Before an UPDATE, run <code>SELECT * FROM … WHERE …</code> with the same condition.')}
${EXAM('A typical INF.03 task: "Update …, setting … for the record with id …".')}`),
      ex: [EX(T('Podwyżka cen usług o 10%', 'Raise service prices by 10%'), 'UPDATE uslugi SET cena = cena * 1.10;\nSELECT * FROM uslugi;', { db: 'hotel' })],
      tasks: [
        QZ(1, T('Które polecenie zmienia dane w istniejących wierszach?', 'Which statement changes existing rows?'), ['UPDATE', 'INSERT', 'ALTER', 'CHANGE'], T('UPDATE – dane; ALTER – struktura tabeli.', 'UPDATE – data; ALTER – table structure.')),
        QZ(1, T('Co się stanie po <code>UPDATE uslugi SET cena = 0;</code>?', 'What happens after <code>UPDATE uslugi SET cena = 0;</code>?'), [T('Wszystkie usługi będą kosztować 0', 'All services will cost 0'), T('Nic – brakuje WHERE', 'Nothing – WHERE is missing'), T('Błąd składni', 'A syntax error'), T('Zmieni się tylko pierwsza usługa', 'Only the first service changes')], T('Bez WHERE UPDATE dotyczy każdego wiersza.', 'Without WHERE, UPDATE hits every row.')),
        QZ(2, T('Serwer odpowiedział <code>Rows matched: 2  Changed: 1</code>. Co to znaczy?', 'The server says <code>Rows matched: 2  Changed: 1</code>. Meaning?'), [T('Dwa wiersze spełniły WHERE, ale jeden już miał tę wartość', 'Two rows met WHERE, but one already had that value'), T('Jeden wiersz zmieniono dwa razy', 'One row changed twice'), T('Wystąpił błąd', 'An error occurred'), T('Zmieniono dwie kolumny', 'Two columns changed')], T('Changed liczy tylko wiersze, w których wartość naprawdę się zmieniła.', 'Changed counts only rows whose value really changed.')),
        OUT(1, T('Co pokaże serwer?', 'What does the server show?'), "UPDATE pokoje SET widok = 'jezioro' WHERE pietro = 2;", ['Query OK, 3 rows affected\nRows matched: 3  Changed: 3  Warnings: 0', 'Query OK, 0 rows affected\nRows matched: 3  Changed: 0  Warnings: 0', 'Query OK, 10 rows affected\nRows matched: 10  Changed: 10  Warnings: 0'], T('Na 2. piętrze są 3 pokoje, ale dwa (202, 203) już mają widok na jezioro.', 'Floor 2 has 3 rooms, two of them already face the lake.'), { db: 'hotel' }),
        OUT(2, T('Jaka będzie cena po zmianie?', 'What is the price afterwards?'), 'UPDATE ksiazki SET cena = cena + 5 WHERE id = 1;\nSELECT cena FROM ksiazki WHERE id = 1;', ['5.00', '29.99', '34.99999'], T('29.99 + 5 = 34.99, typ DECIMAL(6,2).', '29.99 + 5 = 34.99, DECIMAL(6,2).'), { db: 'biblioteka' }),
        CODE(1, T('Zmień cenę pokoju <b>103</b> na <code>280.00</code>.', 'Change the price of room <b>103</b> to <code>280.00</code>.'), 'UPDATE pokoje SET cena_doba = 280.00 WHERE numer = 103;', { db: 'hotel', must: ['update', 'where'] }),
        CODE(1, T('Czytelnik <b>nr 3</b> podał e-mail: <code>zosia.w@poczta.pl</code>. Zapisz go.', 'Reader <b>3</b> gave an e-mail: <code>zosia.w@poczta.pl</code>. Save it.'), "UPDATE czytelnicy SET email = 'zosia.w@poczta.pl' WHERE id = 3;", { db: 'biblioteka', must: ['where'] }),
        CODE(2, T('Książka z wypożyczenia nr <b>4</b> została dziś zwrócona – wpisz datę zwrotu funkcją <code>CURDATE()</code>.', 'The book from loan <b>4</b> was returned today – set the return date with <code>CURDATE()</code>.'), 'UPDATE wypozyczenia SET data_zwrotu = CURDATE() WHERE id = 4;', { db: 'biblioteka', must: ['curdate|now'] }),
        CODE(2, T('Podnieś o <b>10%</b> ceny wszystkich produktów z kategorii <b>Słodycze</b> (kategoria_id = 4).', 'Raise prices of all <b>Słodycze</b> products (kategoria_id = 4) by <b>10%</b>.'), 'UPDATE produkty SET cena = cena * 1.1 WHERE kategoria_id = 4;', { db: 'sklep', must: ['where'] }),
        CODE(2, T('Oznacz jako opłacone (<code>zaplacono = TRUE</code>) wszystkie rezerwacje gościa nr <b>3</b>.', 'Mark as paid (<code>zaplacono = TRUE</code>) all bookings of guest <b>3</b>.'), 'UPDATE rezerwacje SET zaplacono = TRUE WHERE gosc_id = 3;', { db: 'hotel' }),
        FILL(1, T('Uzupełnij: zmiana miasta gościa nr 10 na Tarnów.', 'Fill in: change guest 10\'s city to Tarnów.'), "__{UPDATE}__ goscie __{SET}__ miasto = 'Tarnów' __{WHERE}__ id = 10;", T('UPDATE tabela SET kolumna = wartość WHERE warunek.', 'UPDATE table SET column = value WHERE condition.'), { db: 'hotel' }),
        BUG(1, T('Miała się zmienić cena tylko usługi „Rower”, a zmieniły się ceny wszystkich usług. Kliknij linię z błędem.', 'Only the price of "Rower" should change, but all changed. Click the wrong line.'), "UPDATE uslugi\nSET cena = 45.00\nWHERE nazwa = 'Rower';", ["WHERE nazwa = 'Rower';", ";"], T('Bez WHERE zmienią się wszystkie wiersze.', 'Without WHERE every row changes.'), { db: 'hotel' }),
      ],
    }),
    LES('upd2', T('Kilka kolumn, NULL, LIMIT i UPDATE z JOIN', 'Several columns, NULL, LIMIT and UPDATE with JOIN'), {
      theory: T(`
${SNIP("UPDATE goscie\nSET telefon = '600100200', email = NULL\nWHERE id = 2;", { db: 'hotel' })}
<ul><li>kilka zmian w jednym poleceniu – po przecinku (nie <code>AND</code>!),</li>
<li>wyczyszczenie wartości: <code>SET kolumna = NULL</code> (o ile kolumna nie jest NOT NULL),</li>
<li>${C('ORDER BY … LIMIT n')} – zmień tylko n pierwszych wierszy, np. 3 najtańsze produkty,</li>
<li>UPDATE może łączyć tabele, gdy warunek dotyczy innej tabeli:</li></ul>
${SNIP("-- rabat 10% na pokoje zarezerwowane przez gości z zagranicy\nUPDATE pokoje p\nJOIN rezerwacje r ON r.pokoj_nr = p.numer\nJOIN goscie g ON g.id = r.gosc_id\nSET p.cena_doba = p.cena_doba * 0.9\nWHERE g.kraj <> 'Polska';", { db: 'hotel' })}
${WARN('Błąd częsty na egzaminie: <code>SET a = 1 AND b = 2</code> to <b>jedno</b> przypisanie wyrażenia logicznego do a!')}`,
      `${SNIP("UPDATE goscie\nSET telefon = '600100200', email = NULL\nWHERE id = 2;", { db: 'hotel' })}
<ul><li>several changes in one statement – comma-separated (not <code>AND</code>!),</li>
<li>clearing a value: <code>SET column = NULL</code> (unless the column is NOT NULL),</li>
<li>${C('ORDER BY … LIMIT n')} – change only the first n rows, e.g. the 3 cheapest products,</li>
<li>UPDATE can join tables when the condition is about another table:</li></ul>
${SNIP("-- 10% off rooms booked by foreign guests\nUPDATE pokoje p\nJOIN rezerwacje r ON r.pokoj_nr = p.numer\nJOIN goscie g ON g.id = r.gosc_id\nSET p.cena_doba = p.cena_doba * 0.9\nWHERE g.kraj <> 'Polska';", { db: 'hotel' })}
${WARN('A common exam mistake: <code>SET a = 1 AND b = 2</code> is <b>one</b> assignment of a logical expression to a!')}`),
      tasks: [
        QZ(2, T('Jak poprawnie zmienić w jednym UPDATE dwie kolumny?', 'How do you change two columns in one UPDATE?'), ["SET cena = 10, stan = 5", 'SET cena = 10 AND stan = 5', 'SET (cena, stan) = 10, 5', 'SET cena = 10; SET stan = 5'], T('Przypisania oddzielamy przecinkiem.', 'Separate assignments with commas.')),
        OUT(3, T('Jaki będzie stan produktu nr 1 po tym poleceniu?', 'What is product 1\'s stock afterwards?'), 'UPDATE produkty SET stan = 50 AND cena = 7 WHERE id = 1;\nSELECT stan FROM produkty WHERE id = 1;', ['50', '120', '7'], T('„50 AND cena = 7” to wyrażenie logiczne: 50 jest prawdą, cena 6.99 ≠ 7 to fałsz → stan = 0.', '"50 AND cena = 7" is a logical expression: true AND false → stock = 0.'), { db: 'sklep' }),
        CODE(1, T('Gość nr <b>2</b> podał telefon <code>600100200</code> i e-mail <code>pawel.z@poczta.pl</code>. Zapisz oba jednym poleceniem.', 'Guest <b>2</b> gave phone <code>600100200</code> and e-mail <code>pawel.z@poczta.pl</code>. Save both in one statement.'), "UPDATE goscie SET telefon = '600100200', email = 'pawel.z@poczta.pl' WHERE id = 2;", { db: 'hotel', mustNot: ["'\\s+and\\s+email"] }),
        CODE(2, T('Usuń (ustaw na NULL) e-mail czytelnika nr <b>8</b>.', 'Clear (set to NULL) reader <b>8</b>\'s e-mail.'), 'UPDATE czytelnicy SET email = NULL WHERE id = 8;', { db: 'biblioteka' }),
        CODE(2, T('Przepisywanie nr <b>3</b> zostało ukończone 10 czerwca 2026 – wpisz tę datę.', 'Copying <b>3</b> was finished on 10 June 2026 – set that date.'), "UPDATE przepisania SET ukonczono = '2026-06-10' WHERE id = 3;", { db: 'skryptorium' }),
        CODE(3, T('Obniż o <b>1 zł</b> ceny <b>trzech najtańszych</b> produktów (użyj ORDER BY i LIMIT w UPDATE).', 'Lower the prices of the <b>three cheapest</b> products by <b>1</b> (ORDER BY and LIMIT in UPDATE).'), 'UPDATE produkty SET cena = cena - 1 ORDER BY cena LIMIT 3;', { db: 'sklep', must: ['limit'] }),
        CODE(3, T('Zwiększ o 1 staż wszystkich skrybów z klasztorów <b>cystersów</b> (zakon w tabeli klasztory) – użyj UPDATE z JOIN.', 'Increase by 1 the years of all scribes from <b>cystersi</b> monasteries – UPDATE with JOIN.'), "UPDATE skrybowie s JOIN klasztory k ON k.id = s.klasztor_id SET s.staz = s.staz + 1 WHERE k.zakon = 'cystersi';", { db: 'skryptorium', must: ['join'] }),
        FILL(2, T('Uzupełnij: zmiana stanu i ceny produktu 3.', 'Fill in: change product 3\'s stock and price.'), 'UPDATE produkty SET stan = 40__{,}__ cena = 4.99 WHERE id = 3;', T('Kilka przypisań – przecinek.', 'Several assignments – a comma.'), { db: 'sklep' }),
        BUG(2, T('Miał się zmienić telefon i miasto gościa nr 6, a telefon ma dziwną wartość „0”. Kliknij linię z błędem.', 'Phone and city of guest 6 should change, but the phone became "0". Click the wrong line.'), "UPDATE goscie\nSET telefon = '609009009', miasto = 'Sopot'\nWHERE id = 6;", ["SET telefon = '609009009', miasto = 'Sopot'", "SET telefon = '609009009' AND miasto = 'Sopot'"], T('AND zamienia oba przypisania w jedno wyrażenie logiczne.', 'AND turns the two assignments into one logical expression.'), { db: 'hotel' }),
      ],
    }),
    LES('upd3', T('Ćwiczenia z UPDATE', 'UPDATE practice'), {
      theory: T(`<p>Ćwiczenia w stylu egzaminu INF.03 na bazach <code>szkola</code> i <code>wedkarstwo</code>. Pamiętaj: <b>najpierw SELECT z tym samym WHERE</b>, potem UPDATE.</p>${SNIP("SELECT * FROM ryby WHERE styl_zywienia = 1;", { db: 'wedkarstwo' })}`, `<p>INF.03-style practice on the <code>szkola</code> and <code>wedkarstwo</code> databases. Remember: <b>SELECT with the same WHERE first</b>, then UPDATE.</p>${SNIP("SELECT * FROM ryby WHERE styl_zywienia = 1;", { db: 'wedkarstwo' })}`),
      tasks: [
        CODE(1, T('Zmień wychowawcę klasy <b>3TI</b> na <code>mgr Piotr Kapibara</code>.', 'Change the form tutor of class <b>3TI</b> to <code>mgr Piotr Kapibara</code>.'), "UPDATE klasy SET wychowawca = 'mgr Piotr Kapibara' WHERE nazwa = '3TI';", { db: 'szkola' }),
        CODE(1, T('Uczeń nr <b>6</b> przeprowadził się do <b>Krakowa</b>.', 'Student <b>6</b> moved to <b>Kraków</b>.'), "UPDATE uczniowie SET miasto = 'Kraków' WHERE id = 6;", { db: 'szkola' }),
        CODE(2, T('Popraw ocenę o id <b>18</b> z 1 na <b>2</b>.', 'Correct grade id <b>18</b> from 1 to <b>2</b>.'), 'UPDATE oceny SET ocena = 2 WHERE id = 18;', { db: 'szkola' }),
        CODE(2, T('Przenieś wszystkich uczniów klasy nr <b>3</b> do klasy nr <b>2</b>.', 'Move all students of class <b>3</b> to class <b>2</b>.'), 'UPDATE uczniowie SET klasa_id = 2 WHERE klasa_id = 3;', { db: 'szkola' }),
        CODE(2, T('W tabeli <code>ryby</code> ustaw występowanie <code>rzeki, jeziora, zalewy</code> dla <b>Leszcza</b>.', 'In <code>ryby</code> set habitat <code>rzeki, jeziora, zalewy</code> for <b>Leszcz</b>.'), "UPDATE ryby SET wystepowanie = 'rzeki, jeziora, zalewy' WHERE nazwa = 'Leszcz';", { db: 'wedkarstwo' }),
        CODE(2, T('Zwiększ o <b>5 cm</b> wymiar ochronny wszystkich ryb, które mają okres ochronny zaczynający się w styczniu (od_miesiaca = 1).', 'Increase by <b>5 cm</b> the protected size of all fish whose closed season starts in January (od_miesiaca = 1).'), 'UPDATE okres_ochronny SET wymiar_ochronny = wymiar_ochronny + 5 WHERE od_miesiaca = 1;', { db: 'wedkarstwo' }),
        CODE(3, T('Wszystkim uczniom z oceną <b>1</b> z matematyki (przedmiot 3) zmień ją na <b>2</b> i ustaw datę oceny na dziś.', 'For every grade <b>1</b> in maths (subject 3), change it to <b>2</b> and set the date to today.'), 'UPDATE oceny SET ocena = 2, data_oceny = CURDATE() WHERE ocena = 1 AND przedmiot_id = 3;', { db: 'szkola' }),
        CODE(3, T('Ustaw status <code>dostarczone</code> wszystkim zamówieniom <b>wysłanym</b> przed 1 czerwca 2026.', 'Set status <code>dostarczone</code> on all <b>shipped</b> orders placed before 1 June 2026.'), "UPDATE zamowienia SET status = 'dostarczone' WHERE status = 'wysłane' AND data_zamowienia < '2026-06-01';", { db: 'sklep' }),
        OUT(2, T('Ile wierszy zmieni polecenie?', 'How many rows will change?'), 'UPDATE ryby SET styl_zywienia = 1 WHERE styl_zywienia = 1;', ['Query OK, 5 rows affected\nRows matched: 5  Changed: 5  Warnings: 0', 'Query OK, 8 rows affected\nRows matched: 8  Changed: 8  Warnings: 0', 'ERROR 1064 (42000): syntax error'], T('Wartość się nie zmienia – Changed: 0, choć 5 wierszy pasuje do WHERE.', 'The value doesn\'t change – Changed: 0, though 5 rows match.'), { db: 'wedkarstwo' }),
        BUG(2, T('Miały się zmienić oceny tylko z przedmiotu nr 2. Kliknij linię z błędem.', 'Only grades in subject 2 should change. Click the wrong line.'), 'UPDATE oceny\nSET ocena = ocena + 1\nWHERE przedmiot_id = 2 AND ocena < 6;', ['WHERE przedmiot_id = 2 AND ocena < 6;', 'WHERE przedmiot_id = 2 OR ocena < 6;'], T('OR rozszerza zmianę na wszystkie oceny poniżej 6 z każdego przedmiotu.', 'OR widens the change to every grade below 6 in any subject.'), { db: 'szkola' }),
      ],
    }),
  ],
});
