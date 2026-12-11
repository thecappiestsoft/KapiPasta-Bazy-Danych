/* ===== KapiPasta - Bazy Danych: wspólne uruchamianie i sprawdzanie (aplikacja + tools/build.js) =====
   Kod ucznia działa na świeżej kopii bazy zadania. Wynik porównujemy z wynikiem rozwiązania wzorcowego:
   - SQL „rows”: zbiór wierszy (kolejność ważna, gdy wzorzec ma ORDER BY),
   - SQL „state”: stan bazy po wykonaniu (sondy: zawartość tabel, struktura, klucze obce, uprawnienia…),
   - PHP / Python / konsola: wypisany tekst albo stan bazy. */
(function (G) {
'use strict';
const K = G.KSQL;
const lc = s => String(s).toLowerCase();
const CLOCK = '2026-06-15 10:00:00';
const SRV_CACHE = {};
// świeży serwer z bazami zadania (skrypty z COURSE_DBS)
function freshServer(dbs, names, extra) {
  const key = (names || []).join(',') + '|' + (extra || '');
  if (!SRV_CACHE[key]) {
    const srv = K.createServer(); srv.clock = CLOCK; const s = srv.session();
    for (const n of names || []) { const sql = dbs[n]; if (sql === undefined) throw new Error('unknown db ' + n); const r = s.script(sql); const bad = r.find(x => x.err); if (bad) throw new Error(`db ${n}: ${bad.err} :: ${bad.sql.slice(0, 120)}`); }
    if (extra) { const r = s.script(extra); const bad = r.find(x => x.err); if (bad) throw new Error('extra: ' + bad.err); }
    SRV_CACHE[key] = JSON.stringify(srv);
  }
  const srv = K.Server.fromJSON(SRV_CACHE[key]); srv.clock = CLOCK; return srv;
}
const fmtCell = v => { const f = K.fmtVal(v); return f === null ? 'NULL' : f; };
// skrót wyniku: kolumny + wiersze
function resKey(res, ordered, names) {
  const rows = res.rows.map(r => r.map(fmtCell).join('\u241f'));
  if (!ordered) rows.sort();
  return (names ? res.cols.map(c => lc(c.name)).join(',') : String(res.cols.length)) + '#' + rows.join('\u241e');
}
const hasOrder = sql => { try { const st = K.parse(lastStmt(sql)); return !!(st.order && st.order.length); } catch (e) { return /\border\s+by\b/i.test(sql); } };
function lastStmt(sql) { const parts = K.splitScript(sql); return parts.length ? parts[parts.length - 1].sql : ''; }

/* ---------- sondy stanu bazy ---------- */
function probe(srv, p, db) {
  const s = srv.session({ db: db && srv.db(db) ? db : undefined });
  const [kind, arg] = p.includes(':') ? [p.slice(0, p.indexOf(':')), p.slice(p.indexOf(':') + 1)] : [p, ''];
  const tbl = n => { const [d, t] = n.includes('.') ? n.split('.') : [db, n]; const D = srv.db(d); return D && D.tables[lc(t)]; };
  switch (kind) {
    case 'rows': { const t = tbl(arg); if (!t) return `rows ${arg}: brak tabeli`; return `rows ${arg}: ` + t.rows.map(r => r.map(fmtCell).join('|')).sort().join(' / '); }
    case 'rowsc': { const t = tbl(arg); if (!t) return `rowsc ${arg}: brak tabeli`; return `rowsc ${arg}: ` + t.rows.map(r => t.cols.map((c, i) => c.name.toLowerCase() + '=' + fmtCell(r[i])).sort().join(',')).sort().join(' / '); }
    case 'count': { const t = tbl(arg); return `count ${arg}: ` + (t ? t.rows.length : 'brak'); }
    case 'desc': { const t = tbl(arg); if (!t) return `desc ${arg}: brak tabeli`; return `desc ${arg}: ` + t.cols.map(c => [lc(c.name), K.typeStr(c.type), c.notNull ? 'NO' : 'YES', K.keyOfCol(t, c) === 'PRI' ? 'PRI' : '', c.def === undefined || c.def === null ? '' : (c.defExpr ? c.def : fmtCell(c.def)), c.ai ? 'ai' : ''].join(' ')).join(' | '); }
    case 'cols': { const t = tbl(arg); if (!t) return `cols ${arg}: brak tabeli`; return `cols ${arg}: ` + t.cols.map(c => lc(c.name) + ' ' + K.typeStr(c.type)).join(', '); }
    case 'colnames': { const t = tbl(arg); if (!t) return `colnames ${arg}: brak tabeli`; return `colnames ${arg}: ` + t.cols.map(c => lc(c.name)).join(','); }
    case 'pk': { const t = tbl(arg); return `pk ${arg}: ` + (t ? (t.pk || []).map(lc).join(',') : 'brak'); }
    case 'uniq': { const t = tbl(arg); return `uniq ${arg}: ` + (t ? (t.uniques || []).map(u => u.cols.map(lc).join('+')).sort().join(',') : 'brak'); }
    case 'fks': { const t = tbl(arg); return `fks ${arg}: ` + (t ? (t.fks || []).map(f => `${f.cols.map(lc).join('+')}->${lc(f.refTable)}(${f.refCols.map(lc).join('+')})${f.onDel !== 'RESTRICT' && f.onDel !== 'NO ACTION' ? ' del:' + f.onDel : ''}${f.onUpd !== 'RESTRICT' && f.onUpd !== 'NO ACTION' ? ' upd:' + f.onUpd : ''}`).sort().join(', ') : 'brak'); }
    case 'engine': { const t = tbl(arg); return `engine ${arg}: ` + (t ? lc(t.engine) : 'brak'); }
    case 'ai': { const t = tbl(arg); return `ai ${arg}: ` + (t ? t.ai : 'brak'); }
    case 'tables': { const D = srv.db(arg || db); return `tables ${arg || db}: ` + (D ? Object.keys(D.tables).sort().join(',') : 'brak bazy'); }
    case 'dbs': return 'dbs: ' + Object.values(srv.dbs).map(d => lc(d.name)).sort().join(',');
    case 'db': return `db ${arg}: ` + (srv.db(arg) ? 'jest' : 'brak');
    case 'users': return 'users: ' + Object.keys(srv.users).sort().join(',');
    case 'grants': { const [u, h] = arg.split('@'); try { const r = s.query(`SHOW GRANTS FOR '${u}'@'${h || 'localhost'}'`); return `grants ${arg}: ` + r.rows.map(x => x[0].replace(/ IDENTIFIED BY PASSWORD '[^']*'/, '')).sort().join(' ; '); } catch (e) { return `grants ${arg}: brak`; } }
    case 'pass': { const [u, h] = arg.split('@'); const a = srv.users[lc(u) + '@' + lc(h || 'localhost')]; return `pass ${arg}: ` + (a ? a.hash : 'brak'); }
    case 'sql': { try { const r = s.query(arg); return `sql ${arg}: ` + resKey(r, hasOrder(arg), false); } catch (e) { return `sql ${arg}: ERROR ${e.code || e.message}`; } }
    case 'file': return `file ${arg}: ` + (srv.__files && srv.__files[arg] !== undefined ? 'jest' : 'brak');
  }
  return 'unknown probe ' + p;
}
// domyślne sondy dla DML: zawartość wszystkich tabel bazy
function defaultProbes(srv, db, kind) {
  const D = srv.db(db); if (!D) return ['dbs'];
  const tabs = Object.keys(D.tables).sort();
  if (kind === 'ddl') return ['tables:' + db].concat(tabs.flatMap(t => ['desc:' + t, 'fks:' + t, 'uniq:' + t]));
  return tabs.map(t => 'rows:' + t);
}

/* ---------- uruchomienie kodu ucznia ---------- */
// o: { lang, dbs, db:[nazwy], use, post, get, stdin, files }
// wynik: { results:[{sql,res|err}] (SQL), html (PHP), out/err (Python/konsola), srv }
function runSql(code, o) {
  const srv = freshServer(o.dbs, o.db || []);
  const s = srv.session({ db: o.use || (o.db && o.db[0]) });
  if (o.user) s.user = { user: o.user.split('@')[0], host: 'localhost' }, s.acc = srv.users[lc(o.user.split('@')[0]) + '@localhost'] || s.acc;
  const results = s.script(code, { force: !!o.force });
  return { results, srv, sess: s };
}
function runPhp(code, o) {
  const srv = freshServer(o.dbs, o.db || []);
  const r = G.KPHP.run(code, { srv, post: o.post, get: o.get, files: o.files });
  return { html: r.html, err: r.err, srv };
}
function runCli(code, o) {
  const srv = freshServer(o.dbs, o.db || []);
  const files = Object.assign({}, o.files || {});
  const con = new K.Console({ srv, files, cwd: K.isMy() ? undefined : 'C:\\xampp\\mysql\\bin' });
  if (o.inMysql) { con.input('mysql -u root' + (o.use ? ' ' + o.use : '')); }
  const lines = String(code).split('\n'); let out = '';
  for (const l of lines) { if (/^\s*(--|#|rem\b|::)/i.test(l) && con.mode === 'shell') continue; const p = con.prompt(); const r = con.input(l); out += (con.pending ? '' : '') + p + l + '\n' + (r ? r + '\n' : ''); }
  srv.__files = files;
  return { out, srv, con };
}
// tekst widoczny na stronie (porównanie wyników PHP): bez znaczników, z normalizacją odstępów
function visibleText(html) {
  return String(html).replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|tr|li|h\d|table|ul|ol|form|section|header|footer|main)>/gi, '\n').replace(/<\/t[dh]>/gi, ' | ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").split('\n').map(l => l.replace(/\s+/g, ' ').replace(/\s*\|\s*$/, '').trim()).filter(Boolean).join('\n');
}
// HTML strukturalnie: nazwy znaczników i tekst (do zadań, w których liczy się tabela HTML)
function htmlShape(html) { return String(html).replace(/\s+/g, ' ').replace(/>\s+</g, '><').replace(/<(\w+)[^>]*>/g, '<$1>').toLowerCase().trim(); }

/* klucz porównania wyniku zadania (ten sam w build i w aplikacji) */
function taskKey(spec, code, o) {
  const lang = spec.lang || 'sql';
  if (lang === 'sql') {
    const run = runSql(code, Object.assign({}, o, { db: spec.db, use: spec.use, user: spec.user }));
    const err = run.results.find(x => x.err);
    if (spec.mode === 'rows' || spec.mode === 'ordered' || !spec.mode) {
      if (err) return { err: err.err, run };
      const last = run.results.filter(x => x.res && x.res.cols && x.res.cols.length).pop();
      if (!last) return { err: { code: 0, message: 'noresult' }, run };
      return { key: resKey(last.res, spec.mode === 'ordered', !!spec.names), res: last.res, run };
    }
    // stan bazy
    if (err && !spec.allowErr) return { err: err.err, run };
    const db = spec.use || (spec.db && spec.db[0]);
    const probes = spec.probe || defaultProbes(run.srv, db, spec.mode === 'ddl' ? 'ddl' : 'dml');
    return { key: probes.map(p => probe(run.srv, p, db)).join('\n'), probes, run };
  }
  if (lang === 'php') {
    const run = runPhp(code, Object.assign({}, o, { db: spec.db, post: spec.post, get: spec.get }));
    if (spec.mode === 'state') { const db = spec.use || (spec.db && spec.db[0]); const probes = spec.probe || defaultProbes(run.srv, db); return { key: probes.map(p => probe(run.srv, p, db)).join('\n') + (spec.out ? '\n' + visibleText(run.html) : ''), html: run.html, err: run.err, run }; }
    return { key: spec.mode === 'html' ? htmlShape(run.html) : visibleText(run.html), html: run.html, err: run.err, run };
  }
  if (lang === 'cli') {
    const run = runCli(code, Object.assign({}, o, { db: spec.db, files: spec.files, inMysql: spec.inMysql, use: spec.use }));
    const db = spec.use || (spec.db && spec.db[0]);
    const probes = spec.probe || defaultProbes(run.srv, db);
    return { key: probes.map(p => probe(run.srv, p, db)).join('\n'), out: run.out, run };
  }
  throw new Error('lang ' + lang);
}
G.KCHK = { freshServer, runSql, runPhp, runCli, probe, defaultProbes, resKey, visibleText, htmlShape, taskKey, hasOrder, CLOCK, SRV_CACHE };
})(typeof window !== 'undefined' ? window : globalThis);
