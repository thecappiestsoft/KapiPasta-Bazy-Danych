// Dział 8: DELETE – usuwanie rekordów
CH({
  id: 'delete', icon: { neutral: '🗑️', bibliotekarz: '🧹', recepcjonista: '🚪', skryba: '🔥' },
  name: { neutral: T('DELETE – usuwanie danych', 'DELETE – deleting data'), bibliotekarz: T('Przegląd zbiorów', 'Weeding the collection'), recepcjonista: T('Wymeldowanie', 'Checking out'), skryba: T('Wyskrobywanie pergaminu', 'Scraping the parchment') },
  topic: T('DELETE FROM … WHERE, LIMIT, klucze obce (RESTRICT, CASCADE), TRUNCATE, DELETE z JOIN', 'DELETE FROM … WHERE, LIMIT, foreign keys (RESTRICT, CASCADE), TRUNCATE, DELETE with JOIN'),
  ek: ['4.2', '4.6', '4.7'],
  lessons: [
    LES('del1', T('DELETE FROM … WHERE', 'DELETE FROM … WHERE'), {
      theory: T(`
<p>${C('DELETE')} usuwa <b>całe wiersze</b> spełniające warunek:</p>
${SNIP("DELETE FROM pozycje\nWHERE zamowienie_id = 5;", { db: 'sklep' })}
<ul><li>${C('DELETE FROM tabela WHERE warunek;')} – nie podajesz kolumn (usuwasz cały wiersz),</li>
<li>usunięcie jednej wartości to <code>UPDATE … SET kolumna = NULL</code>, a nie DELETE,</li>
<li>${C('LIMIT n')} ogranicza liczbę usuwanych wierszy, ${C('ORDER BY')} ustala, które pierwsze.</li></ul>
${WARN('<b>DELETE FROM tabela; bez WHERE usuwa WSZYSTKIE wiersze!</b> Najpierw sprawdź warunek zapytaniem SELECT.')}
${KEY('Usuniętych wierszy nie da się przywrócić – chyba że działasz w transakcji (ROLLBACK) albo masz kopię zapasową.')}`,
      `<p>${C('DELETE')} removes <b>whole rows</b> that meet a condition:</p>
${SNIP("DELETE FROM pozycje\nWHERE zamowienie_id = 5;", { db: 'sklep' })}
<ul><li>${C('DELETE FROM table WHERE condition;')} – no columns (the whole row goes),</li>
<li>removing one value is <code>UPDATE … SET column = NULL</code>, not DELETE,</li>
<li>${C('LIMIT n')} limits how many rows are deleted, ${C('ORDER BY')} decides which first.</li></ul>
${WARN('<b>DELETE FROM table; without WHERE deletes ALL rows!</b> Check the condition with SELECT first.')}
${KEY('Deleted rows cannot be restored – unless you are in a transaction (ROLLBACK) or have a backup.')}`),
      ex: [EX(T('Najpierw SELECT, potem DELETE', 'SELECT first, then DELETE'), "SELECT * FROM pozycje WHERE zamowienie_id = 5;\nDELETE FROM pozycje WHERE zamowienie_id = 5;\nSELECT COUNT(*) FROM pozycje;", { db: 'sklep' })],
      tasks: [
        QZ(1, T('Które polecenie usuwa wiersze z tabeli?', 'Which statement deletes rows?'), ['DELETE FROM', 'DROP ROW', 'REMOVE', 'ERASE'], T('DELETE FROM tabela WHERE warunek.', 'DELETE FROM table WHERE condition.')),
        QZ(1, T('Co zrobi <code>DELETE FROM pozycje;</code>?', 'What does <code>DELETE FROM pozycje;</code> do?'), [T('Usunie wszystkie wiersze, tabela zostanie (pusta)', 'Deletes all rows; the (empty) table stays'), T('Usunie tabelę', 'Drops the table'), T('Nic – brak WHERE', 'Nothing – no WHERE'), T('Usunie pierwszy wiersz', 'Deletes the first row')], T('DELETE usuwa dane, tabela zostaje. Tabelę usuwa DROP TABLE.', 'DELETE removes data; the table remains. DROP TABLE removes the table.')),
        QZ(2, T('Jak usunąć tylko numer telefonu gościa nr 4 (zostawiając gościa)?', 'How do you remove only guest 4\'s phone (keeping the guest)?'), ['UPDATE goscie SET telefon = NULL WHERE id = 4;', 'DELETE telefon FROM goscie WHERE id = 4;', 'DELETE FROM goscie WHERE id = 4;', 'DROP telefon FROM goscie WHERE id = 4;'], T('DELETE zawsze usuwa cały wiersz; pojedynczą wartość czyści UPDATE.', 'DELETE always removes a whole row; UPDATE clears a single value.')),
        OUT(1, T('Co pokaże serwer?', 'What does the server show?'), 'DELETE FROM pozycje WHERE ilosc >= 10;', ['Query OK, 1 row affected', 'Query OK, 14 rows affected', 'Query OK, 0 rows affected'], T('ilość ≥ 10: (4,2,10), (6,1,12), (8,13,10).', 'quantity ≥ 10: three rows.'), { db: 'sklep' }),
        OUT(2, T('Ile wierszy zostanie w tabeli?', 'How many rows remain?'), "DELETE FROM pozycje WHERE cena > 100;\nSELECT COUNT(*) FROM pozycje;", ['0', '13', '1'], T('Żadna pozycja nie kosztuje ponad 100 zł – nic nie usunięto.', 'No item costs over 100 – nothing is deleted.'), { db: 'sklep' }),
        CODE(1, T('Usuń z tabeli <code>pozycje</code> wszystkie pozycje zamówienia nr <b>8</b>.', 'Delete all <code>pozycje</code> rows of order <b>8</b>.'), 'DELETE FROM pozycje WHERE zamowienie_id = 8;', { db: 'sklep', must: ['delete', 'where'] }),
        CODE(1, T('Usuń z tabeli <code>zamowione_uslugi</code> usługę nr <b>6</b> zamówioną do rezerwacji nr <b>9</b>.', 'Delete service <b>6</b> ordered for booking <b>9</b> from <code>zamowione_uslugi</code>.'), 'DELETE FROM zamowione_uslugi WHERE rezerwacja_id = 9 AND usluga_id = 6;', { db: 'hotel', must: ['where'] }),
        CODE(2, T('Usuń wszystkie wypożyczenia <b>zwrócone przed</b> 1 kwietnia 2026.', 'Delete all loans <b>returned before</b> 1 April 2026.'), "DELETE FROM wypozyczenia WHERE data_zwrotu < '2026-04-01';", { db: 'biblioteka' }),
        CODE(2, T('Usuń z <code>pozycje</code> wszystkie pozycje, w których kupiono mniej niż 2 sztuki.', 'Delete all <code>pozycje</code> rows with fewer than 2 items.'), 'DELETE FROM pozycje WHERE ilosc < 2;', { db: 'sklep' }),
        CODE(3, T('Usuń z tabeli <code>oceny</code> <b>dwie najstarsze</b> oceny (wg <code>data_oceny</code>, a przy równej dacie wg <code>id</code>).', 'Delete the <b>two oldest</b> grades (by <code>data_oceny</code>, then <code>id</code>).'), 'DELETE FROM oceny ORDER BY data_oceny, id LIMIT 2;', { db: 'szkola', must: ['limit'] }),
        FILL(1, T('Uzupełnij polecenie usuwające wypożyczenie nr 13.', 'Fill in the statement deleting loan 13.'), '__{DELETE}__ __{FROM}__ wypozyczenia WHERE id = 13;', T('DELETE FROM tabela WHERE …', 'DELETE FROM table WHERE …'), { db: 'biblioteka' }),
        BUG(1, T('Miało zniknąć tylko zamówienie nr 5 z pozycji, a tabela jest pusta. Kliknij linię z błędem.', 'Only order 5\'s items should go, but the table is empty. Click the wrong line.'), 'DELETE FROM pozycje\nWHERE zamowienie_id = 5;', ['WHERE zamowienie_id = 5;', ';'], T('Bez WHERE usunięto wszystkie wiersze.', 'Without WHERE all rows were deleted.'), { db: 'sklep' }),
      ],
    }),
    LES('del2', T('Klucze obce, CASCADE i TRUNCATE', 'Foreign keys, CASCADE and TRUNCATE'), {
      theory: T(`
<p>Gdy inne tabele wskazują usuwany wiersz kluczem obcym, decyduje <b>reguła klucza obcego</b>:</p>
${TABLE(['Reguła', 'Co się dzieje przy DELETE rodzica'], [['<code>RESTRICT</code> / <code>NO ACTION</code> (domyślnie)', 'błąd <code>1451 Cannot delete or update a parent row</code>'], ['<code>ON DELETE CASCADE</code>', 'usuwane są też wiersze potomne'], ['<code>ON DELETE SET NULL</code>', 'klucz obcy w potomkach dostaje NULL']])}
${SNIP("-- w bazie hotel: zamowione_uslugi ma ON DELETE CASCADE do rezerwacji\nDELETE FROM rezerwacje WHERE id = 1;\nSELECT * FROM zamowione_uslugi WHERE rezerwacja_id = 1;", { db: 'hotel' })}
<p>Kolejność przy RESTRICT: najpierw usuń <b>potomków</b>, potem rodzica.</p>
<p>${C('TRUNCATE TABLE t')} błyskawicznie czyści całą tabelę i <b>zeruje AUTO_INCREMENT</b>, ale nie zadziała, gdy tabelę wskazuje klucz obcy innej tabeli.</p>
${SNIP("DELETE FROM pozycje WHERE zamowienie_id = 8;\nDELETE FROM zamowienia WHERE id = 8;", { db: 'sklep' })}`,
      `<p>When other tables point at the deleted row with a foreign key, the <b>foreign key rule</b> decides:</p>
${TABLE(['Rule', 'What happens on DELETE of the parent'], [['<code>RESTRICT</code> / <code>NO ACTION</code> (default)', 'error <code>1451 Cannot delete or update a parent row</code>'], ['<code>ON DELETE CASCADE</code>', 'child rows are deleted too'], ['<code>ON DELETE SET NULL</code>', 'the children\'s foreign key becomes NULL']])}
${SNIP("-- in hotel: zamowione_uslugi has ON DELETE CASCADE to bookings\nDELETE FROM rezerwacje WHERE id = 1;\nSELECT * FROM zamowione_uslugi WHERE rezerwacja_id = 1;", { db: 'hotel' })}
<p>With RESTRICT, delete the <b>children</b> first, then the parent.</p>
<p>${C('TRUNCATE TABLE t')} instantly empties a table and <b>resets AUTO_INCREMENT</b>, but fails if another table's foreign key points at it.</p>
${SNIP("DELETE FROM pozycje WHERE zamowienie_id = 8;\nDELETE FROM zamowienia WHERE id = 8;", { db: 'sklep' })}`),
      tasks: [
        QZ(2, T('Co oznacza <code>ON DELETE CASCADE</code>?', 'What does <code>ON DELETE CASCADE</code> mean?'), [T('Usunięcie rodzica usuwa też wiersze, które go wskazują', 'Deleting the parent also deletes rows pointing at it'), T('Nie można usunąć rodzica', 'The parent cannot be deleted'), T('Klucz obcy dostaje NULL', 'The foreign key becomes NULL'), T('Usunięte dane trafiają do kosza', 'Deleted data goes to a bin')], T('CASCADE = kaskadowo, „pociąga za sobą” potomków.', 'CASCADE drags the children along.')),
        QZ(2, T('Czym różni się <code>TRUNCATE TABLE</code> od <code>DELETE FROM</code> bez WHERE?', 'How does <code>TRUNCATE TABLE</code> differ from <code>DELETE FROM</code> without WHERE?'), [T('TRUNCATE dodatkowo zeruje AUTO_INCREMENT i działa szybciej', 'TRUNCATE also resets AUTO_INCREMENT and is faster'), T('TRUNCATE usuwa tabelę', 'TRUNCATE drops the table'), T('DELETE zeruje AUTO_INCREMENT', 'DELETE resets AUTO_INCREMENT'), T('Niczym', 'No difference')], T('Obie zostawiają pustą tabelę; TRUNCATE to polecenie DDL.', 'Both leave an empty table; TRUNCATE is a DDL command.')),
        OUT(2, T('Co pokaże serwer?', 'What does the server show?'), 'DELETE FROM kategorie WHERE id = 1;', ['Query OK, 1 row affected', 'Query OK, 0 rows affected', 'Empty set'], T('Kategoria 1 ma produkty – klucz obcy (RESTRICT) blokuje usunięcie.', 'Category 1 has products – the foreign key blocks the delete.'), { db: 'sklep' }),
        OUT(2, T('Ile zamówionych usług zostanie po usunięciu rezerwacji nr 3?', 'How many ordered services remain after deleting booking 3?'), 'DELETE FROM rezerwacje WHERE id = 3;\nSELECT COUNT(*) FROM zamowione_uslugi;', ['13', '0', '12'], T('Rezerwacja 3 miała 2 usługi; CASCADE usunął je razem z nią: 13 − 2 = 11.', 'Booking 3 had 2 services; CASCADE removed them: 13 − 2 = 11.'), { db: 'hotel' }),
        OUT(3, T('Jaki numer dostanie nowa kategoria?', 'Which id will the new category get?'), "DELETE FROM pozycje;\nDELETE FROM zamowienia;\nTRUNCATE TABLE pozycje;\nINSERT INTO kategorie (nazwa) VALUES ('Kawa');\nSELECT LAST_INSERT_ID();", ['1', '5', '0'], T('TRUNCATE wyzerował licznik tabeli pozycje, ale nie kategorii – kolejna kategoria ma id 6.', 'TRUNCATE reset pozycje, not kategorie – the next category is 6.'), { db: 'sklep' }),
        CODE(2, T('Usuń <b>zamówienie nr 5</b> razem z jego pozycjami (w tabeli <code>pozycje</code> jest ON DELETE CASCADE – wystarczy jedno polecenie).', 'Delete <b>order 5</b> with its items (<code>pozycje</code> has ON DELETE CASCADE – one statement is enough).'), 'DELETE FROM zamowienia WHERE id = 5;', { db: 'sklep' }),
        CODE(2, T('Usuń <b>klienta nr 4</b>. Najpierw usuń jego zamówienia (pozycje usuną się kaskadowo), potem klienta.', 'Delete <b>customer 4</b>. First delete their orders (items cascade), then the customer.'), 'DELETE FROM zamowienia WHERE klient_id = 4;\nDELETE FROM klienci WHERE id = 4;', { db: 'sklep' }),
        CODE(3, T('Usuń <b>rękopis „Rocznik kapitulny”</b>. Najpierw usuń jego przepisania (klucz obcy RESTRICT) – id rękopisu wyznacz podzapytaniem.', 'Delete the <b>"Rocznik kapitulny"</b> manuscript. First delete its copyings (RESTRICT) – find the id with a subquery.'), "DELETE FROM przepisania WHERE rekopis_id = (SELECT id FROM rekopisy WHERE tytul = 'Rocznik kapitulny');\nDELETE FROM rekopisy WHERE tytul = 'Rocznik kapitulny';", { db: 'skryptorium' }),
        CODE(3, T('Wyczyść całkowicie tabelę <code>zamowione_uslugi</code> poleceniem, które zeruje też licznik i jest najszybsze.', 'Completely empty <code>zamowione_uslugi</code> with the fastest command that also resets counters.'), 'TRUNCATE TABLE zamowione_uslugi;', { db: 'hotel', must: ['truncate'] }),
        QZ(3, T('Skrypt <code>DELETE FROM autorzy WHERE id = 9; DELETE FROM ksiazki WHERE autor_id = 9;</code> kończy się błędem 1451. Jak go naprawić?', 'The script <code>DELETE FROM autorzy WHERE id = 9; DELETE FROM ksiazki WHERE autor_id = 9;</code> fails with 1451. How do you fix it?'), [T('Zamienić kolejność: najpierw książki, potem autor', 'Swap the order: books first, then the author'), T('Dodać LIMIT 1', 'Add LIMIT 1'), T('Użyć TRUNCATE zamiast DELETE', 'Use TRUNCATE instead of DELETE'), T('Usunąć klucz główny', 'Drop the primary key')], T('Przy RESTRICT najpierw usuwamy potomków (książki), potem rodzica (autora).', 'With RESTRICT delete the children (books) first, then the parent.')),
      ],
    }),
    LES('del3', T('Ćwiczenia z DELETE', 'DELETE practice'), {
      theory: T(`<p>Ćwiczenia na bazach <code>szkola</code>, <code>wedkarstwo</code> i <code>hotel</code>. Zanim usuniesz – <b>sprawdź SELECT-em</b>, co usuniesz.</p>${SNIP("SELECT * FROM lowisko WHERE rodzaj = 4;", { db: 'wedkarstwo' })}`, `<p>Practice on <code>szkola</code>, <code>wedkarstwo</code> and <code>hotel</code>. Before deleting – <b>check with SELECT</b> what will go.</p>${SNIP("SELECT * FROM lowisko WHERE rodzaj = 4;", { db: 'wedkarstwo' })}`),
      tasks: [
        CODE(1, T('Usuń z tabeli <code>lowisko</code> wszystkie łowiska typu <b>staw</b> (rodzaj = 4).', 'Delete all <b>pond</b> fisheries (rodzaj = 4) from <code>lowisko</code>.'), 'DELETE FROM lowisko WHERE rodzaj = 4;', { db: 'wedkarstwo' }),
        CODE(1, T('Usuń wszystkie oceny <b>niedostateczne</b> (1).', 'Delete all <b>failing</b> grades (1).'), 'DELETE FROM oceny WHERE ocena = 1;', { db: 'szkola' }),
        CODE(2, T('Usuń oceny z <b>języka angielskiego</b> (przedmiot 4) wystawione w <b>kwietniu</b> 2026.', 'Delete <b>English</b> grades (subject 4) given in <b>April</b> 2026.'), "DELETE FROM oceny WHERE przedmiot_id = 4 AND data_oceny BETWEEN '2026-04-01' AND '2026-04-30';", { db: 'szkola' }),
        CODE(2, T('Usuń ucznia nr <b>8</b> – jego oceny usuną się kaskadowo.', 'Delete student <b>8</b> – their grades cascade.'), 'DELETE FROM uczniowie WHERE id = 8;', { db: 'szkola' }),
        CODE(2, T('Usuń z <code>okres_ochronny</code> wpisy ryb <b>bez okresu ochronnego</b> (od_miesiaca = 0).', 'Delete <code>okres_ochronny</code> rows of fish <b>without a closed season</b> (od_miesiaca = 0).'), 'DELETE FROM okres_ochronny WHERE od_miesiaca = 0;', { db: 'wedkarstwo' }),
        CODE(3, T('Usuń wszystkie <b>nieopłacone</b> rezerwacje z wyjazdem <b>przed dzisiejszą datą</b> (zamówione usługi usuną się kaskadowo).', 'Delete all <b>unpaid</b> bookings with departure <b>before today</b> (services cascade).'), 'DELETE FROM rezerwacje WHERE zaplacono = FALSE AND wyjazd < CURDATE();', { db: 'hotel', must: ['curdate|now'] }),
        OUT(2, T('Ile ocen zostanie w tabeli?', 'How many grades remain?'), 'DELETE FROM uczniowie WHERE klasa_id = 1;\nSELECT COUNT(*) FROM oceny;', ['20', '0', '9'], T('Klasa 1 to 3 uczniów z 9 ocenami – CASCADE usuwa je razem z uczniami: 20 − 9 = 11.', 'Class 1 has 3 students with 9 grades – CASCADE removes them: 20 − 9 = 11.'), { db: 'szkola' }),
        QZ(2, T('Którym poleceniem usuniesz <b>całą tabelę</b> razem ze strukturą?', 'Which statement removes the <b>whole table</b> with its structure?'), ['DROP TABLE oceny;', 'DELETE FROM oceny;', 'TRUNCATE TABLE oceny;', 'DELETE TABLE oceny;'], T('DELETE i TRUNCATE usuwają dane, DROP TABLE – całą tabelę.', 'DELETE and TRUNCATE remove data; DROP TABLE removes the table.')),
        BUG(2, T('Miały zniknąć tylko łowiska z województwa małopolskiego. Kliknij linię z błędem.', 'Only fisheries in małopolskie should go. Click the wrong line.'), "DELETE FROM lowisko\nWHERE wojewodztwo = 'małopolskie';", ["WHERE wojewodztwo = 'małopolskie';", "WHERE wojewodztwo <> 'małopolskie';"], T('<> usuwa wszystkie pozostałe województwa.', '<> deletes all the other provinces.'), { db: 'wedkarstwo' }),
      ],
    }),
  ],
});
