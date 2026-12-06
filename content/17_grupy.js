// Dział 17: Funkcje agregujące, GROUP BY, HAVING
DICT_ADD({ liczba: 'how_many', srednia: 'average', suma: 'total', najtansza: 'cheapest', najdrozsza: 'dearest', noce: 'nights', ksiazek: 'books_count', lacznie: 'in_total' });
CH({
  id: 'grupy', icon: { neutral: '📊', bibliotekarz: '📈', recepcjonista: '💰', skryba: '🧮' },
  name: { neutral: T('Agregaty i GROUP BY', 'Aggregates and GROUP BY'), bibliotekarz: T('Statystyki biblioteki', 'Library statistics'), recepcjonista: T('Raport kasowy', 'The cash report'), skryba: T('Rachunki opactwa', 'The abbey accounts') },
  topic: T('COUNT, SUM, AVG, MIN, MAX, COUNT(DISTINCT), NULL w agregatach, GROUP BY po jednej i wielu kolumnach, GROUP BY ze złączeniem, HAVING, WHERE a HAVING, sortowanie po agregacie, GROUP_CONCAT', 'COUNT, SUM, AVG, MIN, MAX, COUNT(DISTINCT), NULL in aggregates, GROUP BY on one and many columns, GROUP BY with joins, HAVING, WHERE vs HAVING, ordering by an aggregate, GROUP_CONCAT'),
  ek: ['4.3', '4.4'],
  lessons: [
    LES('g1', T('Funkcje agregujące', 'Aggregate functions'), {
      theory: T(`
<p><b>Funkcja agregująca</b> zamienia wiele wierszy w <b>jedną wartość</b>:</p>
${TABLE(['Funkcja', 'Wynik', 'Przykład'], [
  ['<code>COUNT(*)</code>', 'liczba wierszy', 'ile jest wypożyczeń'],
  ['<code>COUNT(kol)</code>', 'liczba wartości <b>różnych od NULL</b>', 'ile wypożyczeń już zwrócono (data_zwrotu)'],
  ['<code>COUNT(DISTINCT kol)</code>', 'liczba <b>różnych</b> wartości', 'ilu różnych czytelników wypożyczało'],
  ['<code>SUM(kol)</code>', 'suma', 'suma kar'],
  ['<code>AVG(kol)</code>', 'średnia arytmetyczna', 'średnia cena książki'],
  ['<code>MIN(kol)</code> / <code>MAX(kol)</code>', 'najmniejsza / największa wartość', 'najstarsza książka, najdroższy pokój']])}
${SNIP("SELECT COUNT(*) AS wypozyczen,\n       COUNT(data_zwrotu) AS zwroconych,\n       COUNT(DISTINCT czytelnik_id) AS czytelnikow,\n       SUM(kara) AS kary\nFROM wypozyczenia;", { db: 'biblioteka', title: 'SQL' })}
${KEY('Agregaty (poza <code>COUNT(*)</code>) <b>pomijają NULL</b>. Średnia z (4, NULL, 6) to 5, nie 3,33.')}
${TIP('MIN i MAX działają też na napisach (alfabetycznie) i datach (najwcześniejsza / najpóźniejsza).')}
${EXAM('Typowe pytanie z arkusza: „Podaj liczbę…”, „Oblicz średnią…”, „Podaj najwyższą cenę…” – to jedna funkcja agregująca, często z WHERE.')}`,
      `<p>An <b>aggregate function</b> turns many rows into <b>one value</b>:</p>
${TABLE(['Function', 'Result', 'Example'], [
  ['<code>COUNT(*)</code>', 'number of rows', 'how many loans'],
  ['<code>COUNT(col)</code>', 'number of <b>non-NULL</b> values', 'how many loans were returned (return date)'],
  ['<code>COUNT(DISTINCT col)</code>', 'number of <b>different</b> values', 'how many different readers borrowed'],
  ['<code>SUM(col)</code>', 'sum', 'total fines'],
  ['<code>AVG(col)</code>', 'arithmetic mean', 'average book price'],
  ['<code>MIN(col)</code> / <code>MAX(col)</code>', 'smallest / largest value', 'oldest book, dearest room']])}
${SNIP("SELECT COUNT(*) AS wypozyczen,\n       COUNT(data_zwrotu) AS zwroconych,\n       COUNT(DISTINCT czytelnik_id) AS czytelnikow,\n       SUM(kara) AS kary\nFROM wypozyczenia;", { db: 'biblioteka', title: 'SQL' })}
${KEY('Aggregates (except <code>COUNT(*)</code>) <b>skip NULL</b>. The average of (4, NULL, 6) is 5, not 3.33.')}
${TIP('MIN and MAX also work on strings (alphabetically) and dates (earliest / latest).')}
${EXAM('A typical exam question: "Give the number of…", "Compute the average…", "Give the highest price…" – one aggregate, often with WHERE.')}`),
      tasks: [
        QZ(1, T('Która funkcja liczy wiersze?', 'Which function counts rows?'), ['COUNT', 'SUM', 'AVG', 'MAX'], T('COUNT(*) – liczba wierszy.', 'COUNT(*) – the number of rows.')),
        QZ(1, T('Która funkcja zwróci najwyższą cenę?', 'Which function returns the highest price?'), ['MAX(cena)', 'TOP(cena)', 'HIGH(cena)', 'SUM(cena)'], T('MAX – największa wartość.', 'MAX – the largest value.')),
        QZ(2, T('Czym różni się <code>COUNT(*)</code> od <code>COUNT(data_zwrotu)</code>?', 'How does <code>COUNT(*)</code> differ from <code>COUNT(data_zwrotu)</code>?'), [T('COUNT(kolumna) pomija wiersze z NULL w tej kolumnie', 'COUNT(column) skips rows where the column is NULL'), T('nie ma różnicy', 'no difference'), T('COUNT(*) pomija NULL', 'COUNT(*) skips NULL'), T('COUNT(kolumna) liczy różne wartości', 'COUNT(column) counts distinct values')], T('Różne wartości liczy COUNT(DISTINCT …).', 'Distinct values need COUNT(DISTINCT …).')),
        OUT(1, T('Co zwróci zapytanie?', 'What does the query return?'), "SELECT COUNT(*) FROM pokoje WHERE pietro = 2;", ['2', '10', '0'], T('Na drugim piętrze są trzy pokoje.', 'There are three rooms on the second floor.'), { db: 'hotel' }),
        OUT(1, T('Co zwróci zapytanie?', 'What does the query return?'), "SELECT MIN(rok_wydania) FROM ksiazki;", ['2007', '1890', '1896'], T('Najstarszy jest „Pan Tadeusz” z 1834 roku.', 'The oldest is "Pan Tadeusz" from 1834.'), { db: 'biblioteka' }),
        OUT(2, T('Co zwróci zapytanie?', 'What does the query return?'), "SELECT COUNT(data_zwrotu) FROM wypozyczenia;", ['14', '6', '0'], T('Liczą się tylko wiersze z datą zwrotu – 8 z 14.', 'Only rows with a return date count – 8 of 14.'), { db: 'biblioteka' }),
        OUT(2, T('Co zwróci zapytanie?', 'What does the query return?'), "SELECT COUNT(DISTINCT miasto) FROM czytelnicy;", ['10', '7', '3'], T('Różnych miast jest 6 – NULL nie jest liczony, a Kraków i Warszawa liczą się raz.', '6 different cities – NULL is not counted, repeated cities count once.'), { db: 'biblioteka' }),
        OUT(2, T('Co zwróci zapytanie?', 'What does the query return?'), "SELECT AVG(cena_doba) FROM pokoje WHERE typ = 'dwójka';", ['280', '260.00', '1120.00'], T('Średnia z czterech dwójek; DECIMAL dzielony daje 4 dodatkowe cyfry po przecinku: 280.000000.', 'The mean of four doubles; dividing DECIMAL adds 4 decimal places: 280.000000.'), { db: 'hotel' }),
        OUT(3, T('Co zwróci zapytanie?', 'What does the query return?'), "SELECT SUM(DATEDIFF(wyjazd, przyjazd)) FROM rezerwacje WHERE gosc_id = 3;", ['2', '5', 'NULL'], T('Suma nocy z dwóch rezerwacji gościa nr 3: 11.', 'Total nights of guest 3\'s two bookings: 11.'), { db: 'hotel' }),
        CODE(1, T('Policz, ile książek jest w katalogu. Nazwij kolumnę <code>liczba</code>.', 'Count the books in the catalogue. Name the column <code>liczba</code>.'), "SELECT COUNT(*) AS liczba FROM ksiazki;", { db: 'biblioteka', must: ['count'] }),
        CODE(1, T('Podaj najniższą i najwyższą cenę usługi hotelowej (dwie kolumny: <code>najtansza</code>, <code>najdrozsza</code>).', 'Give the lowest and highest service price (columns <code>najtansza</code>, <code>najdrozsza</code>).'), "SELECT MIN(cena) AS najtansza, MAX(cena) AS najdrozsza FROM uslugi;", { db: 'hotel', must: ['min', 'max'] }),
        CODE(2, T('Policz, ile egzemplarzy wszystkich książek autorów o id 2 ma biblioteka (suma kolumny <code>egzemplarze</code>).', 'How many copies of books by author 2 are there (sum of <code>egzemplarze</code>)?'), "SELECT SUM(egzemplarze) FROM ksiazki WHERE autor_id = 2;", { db: 'biblioteka', must: ['sum'] }),
        CODE(2, T('Podaj średnią ocenę z przedmiotu o id 1, zaokrągloną do 2 miejsc po przecinku.', 'Give the average grade in subject 1, rounded to 2 decimal places.'), "SELECT ROUND(AVG(ocena), 2) FROM oceny WHERE przedmiot_id = 1;", { db: 'szkola', must: ['avg'] }),
        FILL(1, T('Uzupełnij: ilu różnych czytelników wypożyczało książki?', 'Fill in: how many different readers borrowed books?'), "SELECT __{COUNT}__(__{DISTINCT}__ czytelnik_id) FROM wypozyczenia;", T('COUNT(DISTINCT kolumna).', 'COUNT(DISTINCT column).'), { db: 'biblioteka' }),
        BUG(2, T('Zapytanie miało policzyć, ile rezerwacji opłacono, a zwraca liczbę wszystkich rezerwacji. Kliknij linię z błędem.', 'The query should count paid bookings but counts all. Click the wrong line.'), "SELECT SUM(zaplacono)\nFROM rezerwacje;", ['SELECT SUM(zaplacono)', 'SELECT COUNT(zaplacono)'], T('zaplacono to 0 albo 1 – nigdy NULL, więc COUNT liczy wszystkie wiersze. Sumowanie zer i jedynek daje liczbę opłaconych.', 'zaplacono is 0 or 1, never NULL – COUNT counts every row; SUM counts the ones.'), { db: 'hotel' }),
      ],
    }),
    LES('g2', T('GROUP BY – grupowanie', 'GROUP BY – grouping'), {
      theory: T(`
<p><code>GROUP BY</code> dzieli wiersze na <b>grupy o tej samej wartości</b> i liczy agregat <b>osobno dla każdej grupy</b>:</p>
${SNIP("SELECT typ, COUNT(*) AS liczba, MIN(cena_doba), MAX(cena_doba)\nFROM pokoje\nGROUP BY typ;", { db: 'hotel', title: 'SQL' })}
<ul><li>w SELECT mogą być tylko kolumny z GROUP BY i funkcje agregujące – kolumna spoza grupy nie ma jednej wartości,</li>
<li>można grupować po kilku kolumnach: <code>GROUP BY pietro, typ</code>,</li>
<li>z <b>JOIN</b> grupujemy po nazwie z drugiej tabeli – np. liczba książek w każdej kategorii:</li></ul>
${SNIP("SELECT k.nazwa, COUNT(s.id) AS ksiazek\nFROM kategorie k LEFT JOIN ksiazki s ON s.kategoria_id = k.id\nGROUP BY k.nazwa\nORDER BY ksiazek DESC;", { db: 'biblioteka', title: 'SQL' })}
${TIP('Z LEFT JOIN licz <code>COUNT(s.id)</code>, nie <code>COUNT(*)</code> – kategoria bez książek ma jeden wiersz z NULL i <code>COUNT(*)</code> pokazałby 1 zamiast 0.')}
${TIP('<code>GROUP_CONCAT(kol SEPARATOR \', \')</code> skleja wartości z grupy w jeden napis.')}`,
      `<p><code>GROUP BY</code> splits rows into <b>groups with the same value</b> and computes the aggregate <b>for each group</b>:</p>
${SNIP("SELECT typ, COUNT(*) AS liczba, MIN(cena_doba), MAX(cena_doba)\nFROM pokoje\nGROUP BY typ;", { db: 'hotel', title: 'SQL' })}
<ul><li>SELECT may contain only GROUP BY columns and aggregates – a column outside the group has no single value,</li>
<li>you can group by several columns: <code>GROUP BY pietro, typ</code>,</li>
<li>with <b>JOIN</b> group by a name from the other table – e.g. books per category:</li></ul>
${SNIP("SELECT k.nazwa, COUNT(s.id) AS ksiazek\nFROM kategorie k LEFT JOIN ksiazki s ON s.kategoria_id = k.id\nGROUP BY k.nazwa\nORDER BY ksiazek DESC;", { db: 'biblioteka', title: 'SQL' })}
${TIP('With LEFT JOIN use <code>COUNT(s.id)</code>, not <code>COUNT(*)</code> – an empty category has one NULL row and <code>COUNT(*)</code> would show 1 instead of 0.')}
${TIP('<code>GROUP_CONCAT(col SEPARATOR \', \')</code> joins the group\'s values into one string.')}`),
      ex: [EX(T('Autorzy według kraju', 'Authors by country'), "SELECT kraj, COUNT(*) AS liczba, GROUP_CONCAT(nazwisko SEPARATOR ', ') AS kto\nFROM autorzy\nGROUP BY kraj;", { db: 'biblioteka' })],
      tasks: [
        QZ(1, T('Co robi <code>GROUP BY typ</code>?', 'What does <code>GROUP BY typ</code> do?'), [T('łączy wiersze o tym samym typie w grupy, dla których liczy się agregaty', 'groups rows with the same type for aggregates'), T('sortuje po typie', 'sorts by type'), T('usuwa wiersze z NULL', 'removes NULL rows'), T('filtruje typy', 'filters types')], T('Sortowanie to ORDER BY.', 'Sorting is ORDER BY.')),
        QZ(2, T('Które zapytanie jest poprawne?', 'Which query is correct?'), ['SELECT kraj, COUNT(*) FROM autorzy GROUP BY kraj;', 'SELECT kraj, nazwisko, COUNT(*) FROM autorzy GROUP BY kraj;', 'SELECT COUNT(*) FROM autorzy GROUP kraj;', 'SELECT kraj, COUNT(*) FROM autorzy ORDER BY kraj GROUP BY kraj;'], T('nazwisko nie jest w GROUP BY; GROUP BY stoi przed ORDER BY.', 'nazwisko is not grouped; GROUP BY comes before ORDER BY.')),
        QZ(2, T('Ile wierszy zwróci <code>SELECT pietro, COUNT(*) FROM pokoje GROUP BY pietro</code>?', 'How many rows does <code>SELECT pietro, COUNT(*) FROM pokoje GROUP BY pietro</code> return?'), [T('tyle, ile jest różnych pięter', 'as many as there are different floors'), T('tyle, ile pokoi', 'as many as rooms'), T('jeden', 'one'), T('zero', 'zero')], T('Jeden wiersz na grupę.', 'One row per group.')),
        OUT(1, T('Ile wierszy zwróci zapytanie?', 'How many rows?'), "SELECT kraj, COUNT(*) FROM autorzy GROUP BY kraj;", ['12', '1', '7'], T('Cztery kraje: Francja, Polska, USA, Wielka Brytania.', 'Four countries.'), { db: 'biblioteka', show: 'count' }),
        OUT(2, T('Ile pokoi typu <b>dwójka</b> ma hotel według wyniku?', 'How many <b>dwójka</b> rooms according to the result?'), "SELECT COUNT(*) AS liczba FROM pokoje GROUP BY typ HAVING typ = 'dwójka';", ['2', '10', '3'], T('Grupa „dwójka” ma 4 pokoje.', 'The "dwójka" group has 4 rooms.'), { db: 'hotel' }),
        OUT(2, T('Co zwróci zapytanie?', 'What does the query return?'), "SELECT GROUP_CONCAT(nazwisko ORDER BY nazwisko SEPARATOR ', ')\nFROM autorzy\nWHERE kraj = 'Wielka Brytania';", ['Christie', 'Tolkien, Christie, Pratchett', '3'], T('Nazwiska z grupy sklejone alfabetycznie.', 'The group\'s surnames joined alphabetically.'), { db: 'biblioteka' }),
        OUT(3, T('Ile wierszy zwróci zapytanie?', 'How many rows?'), "SELECT kategoria_id, COUNT(*) FROM ksiazki GROUP BY kategoria_id;", ['5', '18', '7'], T('Pięć kategorii z książkami plus grupa NULL (książka bez kategorii) – NULL też tworzy grupę.', 'Five categories plus a NULL group – NULL forms a group too.'), { db: 'biblioteka', show: 'count' }),
        OUT(3, T('Ile książek „policzy” zapytanie w kategorii Popularnonaukowa (która nie ma żadnej książki)?', 'How many books does the query "count" in Popularnonaukowa (which has none)?'), "SELECT COUNT(*) AS ksiazek\nFROM kategorie k LEFT JOIN ksiazki s ON s.kategoria_id = k.id\nWHERE k.nazwa = 'Popularnonaukowa'\nGROUP BY k.nazwa;", ['0', 'Empty set', 'NULL'], T('COUNT(*) liczy wiersz z NULL-ami, który dołożył LEFT JOIN – stąd 1. Poprawnie: COUNT(s.id).', 'COUNT(*) counts the NULL row added by LEFT JOIN – hence 1. Use COUNT(s.id).'), { db: 'biblioteka' }),
        CODE(1, T('Policz pokoje na każdym piętrze (kolumny: <code>pietro</code>, <code>liczba</code>).', 'Count rooms per floor (columns <code>pietro</code>, <code>liczba</code>).'), "SELECT pietro, COUNT(*) AS liczba FROM pokoje GROUP BY pietro;", { db: 'hotel', must: ['group by'] }),
        CODE(2, T('Dla każdego języka rękopisu podaj liczbę rękopisów i łączną liczbę kart.', 'For every manuscript language give the number of manuscripts and total leaves.'), "SELECT jezyk, COUNT(*), SUM(karty) FROM rekopisy GROUP BY jezyk;", { db: 'skryptorium', must: ['group by'] }),
        CODE(2, T('Podaj nazwę każdej kategorii książek i liczbę książek w niej – także kategorie bez książek (z liczbą 0). Posortuj malejąco po liczbie.', 'Give every category with its book count – including empty ones (0). Sort by count descending.'), "SELECT k.nazwa, COUNT(s.id) AS liczba\nFROM kategorie k LEFT JOIN ksiazki s ON s.kategoria_id = k.id\nGROUP BY k.nazwa\nORDER BY liczba DESC, k.nazwa;", { db: 'biblioteka', must: ['group by', 'left join'] }),
        CODE(3, T('Dla każdego gościa podaj imię, nazwisko, liczbę rezerwacji i łączną liczbę nocy (DATEDIFF wyjazdu i przyjazdu). Posortuj po liczbie nocy malejąco.', 'For each guest give name, surname, bookings and total nights (DATEDIFF of departure and arrival). Sort by nights descending.'), "SELECT g.imie, g.nazwisko, COUNT(*) AS rezerwacji, SUM(DATEDIFF(r.wyjazd, r.przyjazd)) AS noce\nFROM goscie g JOIN rezerwacje r ON r.gosc_id = g.id\nGROUP BY g.id, g.imie, g.nazwisko\nORDER BY noce DESC, g.nazwisko;", { db: 'hotel', must: ['group by', 'sum'] }),
        FILL(2, T('Uzupełnij: średnia ocena każdego ucznia.', 'Fill in: each student\'s average grade.'), "SELECT uczen_id, __{AVG}__(ocena)\nFROM oceny\n__{GROUP BY}__ uczen_id;", T('AVG + GROUP BY.', 'AVG + GROUP BY.'), { db: 'szkola' }),
        BUG(2, T('Wynik ma jeden wiersz zamiast wiersza dla każdego typu pokoju. Kliknij linię z błędem.', 'The result has one row instead of one per room type. Click the wrong line.'), "SELECT typ, AVG(cena_doba)\nFROM pokoje\nGROUP BY typ;", ['GROUP BY typ;', 'ORDER BY typ;'], T('Bez GROUP BY agregat liczy się z całej tabeli.', 'Without GROUP BY the aggregate covers the whole table.'), { db: 'hotel', allowErr: true }),
      ],
    }),
    LES('g3', T('HAVING – warunek dla grup', 'HAVING – a condition on groups'), {
      theory: T(`
${TABLE(['', 'WHERE', 'HAVING'], [['filtruje', 'pojedyncze <b>wiersze</b>', 'gotowe <b>grupy</b>'], ['kiedy', 'przed grupowaniem', 'po grupowaniu'], ['agregaty w warunku', '<b>nie</b> wolno', 'wolno: <code>HAVING COUNT(*) &gt; 2</code>']])}
${SNIP("SELECT czytelnik_id, COUNT(*) AS wypozyczen\nFROM wypozyczenia\nWHERE data_wypozyczenia >= '2026-03-01'\nGROUP BY czytelnik_id\nHAVING COUNT(*) >= 2\nORDER BY wypozyczen DESC;", { db: 'biblioteka', title: 'SQL' })}
<p>Kolejność klauzul: <b>SELECT … FROM … JOIN … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT</b>.</p>
${WARN('<code>WHERE COUNT(*) &gt; 2</code> kończy się błędem 1111 „Invalid use of group function”.')}`,
      `${TABLE(['', 'WHERE', 'HAVING'], [['filters', 'single <b>rows</b>', 'finished <b>groups</b>'], ['when', 'before grouping', 'after grouping'], ['aggregates in the condition', '<b>not</b> allowed', 'allowed: <code>HAVING COUNT(*) &gt; 2</code>']])}
${SNIP("SELECT czytelnik_id, COUNT(*) AS wypozyczen\nFROM wypozyczenia\nWHERE data_wypozyczenia >= '2026-03-01'\nGROUP BY czytelnik_id\nHAVING COUNT(*) >= 2\nORDER BY wypozyczen DESC;", { db: 'biblioteka', title: 'SQL' })}
<p>Clause order: <b>SELECT … FROM … JOIN … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT</b>.</p>
${WARN('<code>WHERE COUNT(*) &gt; 2</code> fails with error 1111 "Invalid use of group function".')}`),
      tasks: [
        QZ(1, T('Gdzie zapisać warunek <code>COUNT(*) &gt; 2</code>?', 'Where does <code>COUNT(*) &gt; 2</code> go?'), ['HAVING', 'WHERE', 'ORDER BY', 'LIMIT'], T('Warunki na agregatach – w HAVING.', 'Conditions on aggregates go in HAVING.')),
        QZ(2, T('Która kolejność klauzul jest poprawna?', 'Which clause order is correct?'), ['WHERE → GROUP BY → HAVING → ORDER BY', 'GROUP BY → WHERE → HAVING → ORDER BY', 'WHERE → HAVING → GROUP BY → ORDER BY', 'HAVING → WHERE → GROUP BY → ORDER BY'], T('WHERE filtruje wiersze, potem grupy, potem HAVING i sortowanie.', 'WHERE, then groups, then HAVING and sorting.')),
        QZ(2, T('Chcesz policzyć książki każdej kategorii, ale tylko wydane po 1900 roku. Gdzie warunek <code>rok_wydania &gt; 1900</code>?', 'Count books per category, only those published after 1900. Where does <code>rok_wydania &gt; 1900</code> go?'), ['WHERE', 'HAVING', 'GROUP BY', 'ORDER BY'], T('To warunek na pojedyncze książki – działa przed grupowaniem.', 'It filters single books – before grouping.')),
        OUT(1, T('Ile wierszy zwróci zapytanie?', 'How many rows?'), "SELECT kraj, COUNT(*) FROM autorzy GROUP BY kraj HAVING COUNT(*) > 1;", ['4', '1', '0'], T('Więcej niż jednego autora mają Polska i Wielka Brytania.', 'Poland and the UK have more than one author.'), { db: 'biblioteka', show: 'count' }),
        OUT(2, T('Co odpowie serwer?', 'What does the server answer?'), "SELECT kraj FROM autorzy WHERE COUNT(*) > 1 GROUP BY kraj;", ['Polska', "ERROR 1064 (42000): You have an error in your SQL syntax", 'Empty set'], T('Agregat w WHERE – błąd 1111.', 'An aggregate in WHERE – error 1111.'), { db: 'biblioteka' }),
        OUT(2, T('Ile typów pokoi ma średnią cenę powyżej 300 zł?', 'How many room types average above 300?'), "SELECT typ, AVG(cena_doba) FROM pokoje GROUP BY typ HAVING AVG(cena_doba) > 300;", ['4', '3', '1'], T('Rodzinne (450) i apartamenty (770).', 'Family rooms (450) and suites (770).'), { db: 'hotel', show: 'count' }),
        OUT(3, T('Ilu uczniów ma średnią co najmniej 4,5?', 'How many students average at least 4.5?'), "SELECT uczen_id, AVG(ocena) AS srednia\nFROM oceny\nGROUP BY uczen_id\nHAVING srednia >= 4.5;", ['2', '9', '5'], T('W HAVING można użyć aliasu z SELECT. Średnie ≥ 4,5: uczniowie 1, 3, 4, 7.', 'HAVING may use a SELECT alias. Averages ≥ 4.5: students 1, 3, 4, 7.'), { db: 'szkola', show: 'count' }),
        CODE(2, T('Podaj kraje, z których pochodzi co najmniej 3 autorów, z liczbą autorów.', 'Give countries with at least 3 authors, with the count.'), "SELECT kraj, COUNT(*) FROM autorzy GROUP BY kraj HAVING COUNT(*) >= 3;", { db: 'biblioteka', must: ['having'] }),
        CODE(2, T('Podaj identyfikatory gości, którzy mają więcej niż jedną rezerwację, z liczbą rezerwacji.', 'Give ids of guests with more than one booking, with the count.'), "SELECT gosc_id, COUNT(*) FROM rezerwacje GROUP BY gosc_id HAVING COUNT(*) > 1;", { db: 'hotel', must: ['having'] }),
        CODE(3, T('Podaj nazwy przedmiotów, z których średnia ocen jest niższa niż 4 – ze średnią zaokrągloną do 2 miejsc. Posortuj rosnąco po średniej.', 'Give subjects whose average grade is below 4 – with the average rounded to 2 places. Sort by the average ascending.'), "SELECT p.nazwa, ROUND(AVG(o.ocena), 2) AS srednia\nFROM oceny o JOIN przedmioty p ON o.przedmiot_id = p.id\nGROUP BY p.nazwa\nHAVING AVG(o.ocena) < 4\nORDER BY srednia;", { db: 'szkola', must: ['having', 'join'] }),
        CODE(3, T('Dla klasztorów, w których pracuje co najmniej dwóch skrybów, podaj nazwę klasztoru, liczbę skrybów i średni staż.', 'For monasteries with at least two scribes give the name, the number of scribes and the average experience.'), "SELECT k.nazwa, COUNT(*) AS skrybow, AVG(s.staz)\nFROM skrybowie s JOIN klasztory k ON s.klasztor_id = k.id\nGROUP BY k.nazwa\nHAVING COUNT(*) >= 2;", { db: 'skryptorium', must: ['having'] }),
        FILL(2, T('Uzupełnij: zamówienia z więcej niż dwiema pozycjami.', 'Fill in: orders with more than two lines.'), "SELECT zamowienie_id, COUNT(*)\nFROM pozycje\nGROUP BY zamowienie_id\n__{HAVING}__ COUNT(*) __{>}__ 2;", T('HAVING COUNT(*) > 2.', 'HAVING COUNT(*) > 2.'), { db: 'sklep' }),
        BUG(2, T('Zapytanie kończy się błędem 1111. Kliknij linię z błędem.', 'The query fails with 1111. Click the wrong line.'), "SELECT typ, COUNT(*)\nFROM pokoje\nGROUP BY typ\nHAVING COUNT(*) >= 2;", ['HAVING COUNT(*) >= 2;', 'WHERE COUNT(*) >= 2;'], T('Agregat w warunku – tylko w HAVING (i WHERE nie może stać po GROUP BY).', 'Aggregates only in HAVING (and WHERE cannot follow GROUP BY).'), { db: 'hotel' }),
      ],
    }),
  ],
});
