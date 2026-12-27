/* Страницы курса «ИИ для научного сотрудника»: обложка, модули, уроки, тренажёры, практика, тесты. */
const T = KYL ? {
  home:'Курс жөнүндө', mods:'Модулдар', prac:'Практика', tests:'Тесттер', prog:'Программа', kick:'Электрондук курс', start:'1-модулду баштоо →', st:['модуль','жума','тренажёр','отчёт жана тест'], soon:'даярдалууда', openM:'ачык',
  mod:n => `${n}-модуль`, les:(i, n) => `${i}-сабак, баары ${n}`, next:'Андан ары →', back:'← Артка', all:'Бардык сабактар', toPr:'Практикага өтүү →', toT:'Модулдун тести →', done:'өтүлдү', q:'суроо', best:p => `эң жакшы жыйынтык ${p} %`, not:'тапшырыла элек',
  y:'Ооба', c:'Шарт менен', n:'Жок', right:'✓ Туура.', wrong:a => `✗ Туура чечим: ${a}.`, score:(a, b) => `Туура чечимдер: ${b} ичинен ${a}`, check:'Текшерүү', again:'Кайра баштоо', cutOk:'✓ Баары туура: ашыкчасы алынды, керектүүсү калды.', miss:'Калып калды:', extra:'Бекер алынды:',
  send:'Окутуучуга тапшыруу', saved:'Жооптор ушул түзмөктө сакталат.', need:'Отчётту тапшыруу үчүн кириңиз.', noConn:'Сервер менен байланыш жок.', empty:'Азырынча бир да жооп жок.', sending:'Жөнөтүлүүдө…', pin:'Отчётто ПИНге же телефонго окшош сан бар. Аны алып салып, кайра жөнөтүңүз.',
  fail:'Жөнөтүлгөн жок. Интернетти текшерип, дагы бир жолу басыңыз.', sent:(d, f, n) => `✓ Отчёт тапшырылды ${d}: ${n} тапшырманын ${f} аткарылды. Баасын «Менин жумуштарымдан» көрүңүз.`, crit:'Кантип бааланат', ex:'Жооптун үлгүсү', exN:'Үлгү ойдон чыгарылган. Көчүрбөңүз, өз ишиңизден жазыңыз.',
  finish:'Тестти бүтүрүү', blank:'Жоопсуз суроолор бар. Тестти бүтүрөсүзбү?', res:(g, n, p) => `${n} ичинен ${g} · ${p} %`, ok:'✓ туура', bad:'✗ туура жооп:', sentT:'✓ Жыйынтык окутуучуга жөнөтүлдү.', loginT:'Жыйынтыкты окутуучу алышы үчүн кириңиз.', local:'Кирбесеңиз, жыйынтык ушул түзмөктө гана калат.',
  tNote:'Тестти бир нече жолу тапшырса болот. Модуль 70 % дан баштап өтүлдү деп эсептелет.', fig:['Сиздин текст','интернет','Компаниянын сервери','Жооп','уюмдун ичинде','уюмдун сыртында'], report:'Отчёт'
} : {
  home:'О курсе', mods:'Модули', prac:'Практика', tests:'Тесты', prog:'Программа', kick:'Электронный курс', start:'Начать модуль 1 →', st:['модулей','недель','тренажёра','отчёт и тест'], soon:'готовится', openM:'открыт',
  mod:n => `Модуль ${n}`, les:(i, n) => `Урок ${i} из ${n}`, next:'Дальше →', back:'← Назад', all:'Все уроки', toPr:'Перейти к практике →', toT:'Тест модуля →', done:'пройден', q:'вопросов', best:p => `лучший результат ${p} %`, not:'не пройден',
  y:'Да', c:'С условием', n:'Нет', right:'✓ Верно.', wrong:a => `✗ Верное решение: ${a}.`, score:(a, b) => `Верных решений: ${a} из ${b}`, check:'Проверить', again:'Начать заново', cutOk:'✓ Всё верно: лишнее убрано, нужное осталось.', miss:'Осталось лишнее:', extra:'Убрано зря:',
  send:'Сдать преподавателю', saved:'Ответы сохраняются на этом устройстве.', need:'Войдите, чтобы сдать отчёт преподавателю.', noConn:'Нет связи с сервером.', empty:'Пока нет ни одного ответа.', sending:'Отправка…', pin:'В отчёте есть число, похожее на ПИН или телефон. Уберите его и отправьте ещё раз.',
  fail:'Не удалось отправить. Проверьте интернет и нажмите ещё раз.', sent:(d, f, n) => `✓ Отчёт сдан ${d}: выполнено ${f} из ${n}. Оценку смотрите в «Мои работы».`, crit:'Как оценивается', ex:'Пример ответа', exN:'Пример вымышленный. Не копируйте его, пишите о своей работе.',
  finish:'Завершить тест', blank:'Есть вопросы без ответа. Завершить тест?', res:(g, n, p) => `${g} из ${n} · ${p} %`, ok:'✓ верно', bad:'✗ верный ответ:', sentT:'✓ Результат отправлен преподавателю.', loginT:'Войдите, чтобы результат теста получил преподаватель.', local:'Без входа результат останется только на этом устройстве.',
  tNote:'Тест можно проходить несколько раз. Модуль считается пройденным от 70 %.', fig:['Ваш текст','интернет','Сервер компании','Ответ','внутри организации','за её пределами'], report:'Отчёт'
};
const tGrade = p => p >= 85 ? 5 : p >= 70 ? 4 : p >= 55 ? 3 : 2;
const OPEN = C.mods.map((m, i) => m.open ? i + 1 : 0).filter(Boolean);
const best = id => { const a = store.get('ai-t-' + id, []); return a.length ? Math.max(...a.map(x => x.pct)) : null; };
const doneL = (m, i) => !!store.get('ai-done', {})[m + '.' + i];
const mark = (m, i) => { const d = store.get('ai-done', {}); if (!d[m + '.' + i]){ d[m + '.' + i] = 1; store.set('ai-done', d); cloudEv('lecture_done', m + '.' + i); } };
const FIG = () => `<figure class="fig"><svg viewBox="0 0 640 170" role="img" aria-label="${esc(T.fig.slice(0, 4).join(', '))}"><rect x="8" y="8" width="240" height="150" rx="10" class="bx2"/><rect x="392" y="8" width="240" height="150" rx="10" class="bx3"/><text x="128" y="34" text-anchor="middle" class="n">${T.fig[4]}</text><text x="512" y="34" text-anchor="middle" class="n">${T.fig[5]}</text><text x="128" y="78" text-anchor="middle" class="tb">${T.fig[0]}</text><text x="512" y="98" text-anchor="middle" class="tb">${T.fig[2]}</text><text x="128" y="128" text-anchor="middle" class="tb">${T.fig[3]}</text><path d="M200 73H396" class="ar"/><path d="M404 73l-10-5v10z" class="ah"/><path d="M440 123H190" class="ar"/><path d="M182 123l10-5v10z" class="ah"/><text x="320" y="64" text-anchor="middle" class="n">${T.fig[1]}</text></svg></figure>`;

const TABS = [['home', T.home], ['mods', T.mods], ['prac', T.prac], ['tests', T.tests]];
const tabOf = id => /^m\d/.test(id) ? 'mods' : /^pz/.test(id) ? 'prac' : /^test\//.test(id) ? 'tests' : id;
const btns = (a, b) => `<div class="nav2">${a ? `<button class="btn" data-go="${a[0]}">${a[1]}</button>` : '<span></span>'}${b ? `<button class="btn pri" data-go="${b[0]}">${b[1]}</button>` : '<span></span>'}</div>`;
const modCards = () => `<div class="cards">${C.mods.map((m, i) => { const n = i + 1, L = (C.lessons[n] || []), d = L.filter((_, k) => doneL(n, k + 1)).length;
  return m.open ? `<button class="card" data-go="m${n}"><b>${T.mod(n)}. ${esc(m.t)}</b><small>${esc(m.d)}</small><span class="mb"><i style="width:${Math.round(100 * d / L.length)}%"></i></span></button>` : `<div class="card off"><b>${T.mod(n)}. ${esc(m.t)}</b><small>${esc(m.d)}</small><small>${T.soon}</small></div>`; }).join('')}</div>`;
function pgHome(){ return `<section class="cover"><div class="cv-main"><p class="cv-org">${C.org}</p><p class="cv-kick">${T.kick}</p><h1 class="cv-title">${esc(C.title)}</h1><p class="cv-sub">${esc(C.sub)}</p>
  <ul class="cv-stats"><li><b>6</b><span>${T.st[0]}</span></li><li><b>12</b><span>${T.st[1]}</span></li></ul><p class="cv-act"><button class="btn cv-go" data-go="m1/1">${T.start}</button></p><p class="cv-au">${C.author}</p></div>
  <div class="cv-art" aria-hidden="true"><div class="lamp"><i class="r">${T.n}</i><i class="a">${T.c}</i><i class="g">${T.y}</i></div></div></section>
  <h2>${T.mods}</h2>${modCards()}<h2>${T.prog}</h2><div class="panel">${C.how}</div>`; }
const pgMods = () => `<h2>${T.mods}</h2>${modCards()}`;
function pgMod(n){ const L = C.lessons[n]; return `<div class="panel"><h2>${T.mod(n)}. ${esc(C.mods[n - 1].t)}</h2><ol class="les">${L.map((l, i) => `<li><button class="linkbtn" data-go="m${n}/${i + 1}">${esc(l.t)}</button>${doneL(n, i + 1) ? ` <span class="cl-ok">✓ ${T.done}</span>` : ''}</li>`).join('')}</ol>
  <p><button class="btn pri" data-go="pz${n}">${T.toPr}</button> <button class="btn" data-go="test/M${n}">${T.toT}</button></p></div>${btns(['mods', T.back], null)}`; }
function pgLes(n, i){ const L = C.lessons[n], l = L[i - 1]; let body = l.h.replace('%FIG%', FIG());
  if (l.kind === 'light') body += `<div id="light">${l.items.map((x, k) => `<div class="q" data-k="${k}"><b>${k + 1}.</b> ${esc(x[0])}<div class="tri">${['y','c','n'].map(v => `<button class="btn t-${v}" data-v="${v}">${T[v]}</button>`).join('')}</div><div class="ex" role="status"></div></div>`).join('')}</div><p class="res" id="l-res"></p>`;
  if (l.kind === 'cut') body += `<p class="cut" id="cut">${l.items.map((x, k) => `<button data-k="${k}" aria-pressed="false">${esc(x[0])}</button>`).join(' ')}</p><p><button class="btn pri" id="c-chk">${T.check}</button> <button class="btn" id="c-new">${T.again}</button></p><div id="c-res" role="status"></div>`;
  return `<div class="panel"><p class="small">${T.mod(n)} · ${T.les(i, L.length)}</p><div class="steps">${L.map((x, k) => `<button data-go="m${n}/${k + 1}" class="${k + 1 === i ? 'cur' : doneL(n, k + 1) ? 'dn' : ''}" aria-label="${esc(T.les(k + 1, L.length) + ': ' + x.t)}"></button>`).join('')}</div><h2>${esc(l.t)}</h2>${body}</div>
  ${btns(i > 1 ? [`m${n}/${i - 1}`, T.back] : ['m' + n, T.all], i < L.length ? [`m${n}/${i + 1}`, T.next] : ['pz' + n, T.toPr])}`; }
function wireLes(n, i){ const l = C.lessons[n][i - 1];
  if (!l.kind) mark(n, i);
  if (l.kind === 'light'){ let got = 0, all = 0; $('#light').onclick = e => { const b = e.target.closest('[data-v]'); if (!b) return; const q = b.closest('.q'), x = l.items[+q.dataset.k]; if (q.dataset.d) return; q.dataset.d = 1; all++;
      const ok = b.dataset.v === x[1]; if (ok) got++; q.classList.add(ok ? 'ok' : 'bad'); q.querySelectorAll('[data-v]').forEach(z => { z.disabled = true; if (z.dataset.v === x[1]) z.classList.add('is'); }); b.classList.add('pick');
      q.querySelector('.ex').textContent = (ok ? T.right : T.wrong(T[x[1]])) + ' ' + x[2]; if (all === l.items.length){ $('#l-res').textContent = T.score(got, all); mark(n, i); } }; }
  if (l.kind === 'cut'){ const B = [...document.querySelectorAll('#cut button')]; $('#cut').onclick = e => { const b = e.target.closest('button'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); };
    $('#c-new').onclick = () => { B.forEach(b => b.setAttribute('aria-pressed', 'false')); $('#c-res').innerHTML = ''; };
    $('#c-chk').onclick = () => { const on = B.map(b => b.getAttribute('aria-pressed') === 'true'), miss = l.items.filter((x, k) => x[1] && !on[k]), ex = l.items.filter((x, k) => !x[1] && on[k]);
      $('#c-res').innerHTML = (miss.length ? `<p class="cl-err">${T.miss} ${esc(miss.map(x => x[2]).join(', '))}.</p>` : '') + (ex.length ? `<p class="cl-err">${T.extra} ${esc(ex.map(x => x[0]).join(' '))}</p>` : '') + (!miss.length && !ex.length ? `<p class="cl-ok">${T.cutOk}</p>${l.after}` : ''); if (!miss.length && !ex.length) mark(n, i); }; } }
/* практика: отчёт уходит в общую базу, преподаватель проверяет его в кабинете */
const REP = {get: n => store.get('ai-rep-' + n, {}), set: (n, v) => store.set('ai-rep-' + n, v)};
const pgPrac = () => `<h2>${T.prac}</h2><div class="cards">${OPEN.map(n => `<button class="card" data-go="pz${n}"><b>${T.prac} ${n}</b><small>${esc(C.pz[n].t)}</small></button>`).join('')}</div>`;
function pgPz(n){ const p = C.pz[n], R = REP.get(n);
  return `<div class="panel"><p class="small">${T.mod(n)}</p><h2>${T.prac} ${n}. ${esc(p.t)}</h2>${p.intro}${p.tasks.map(t => `<div class="rt"><div class="hd" id="h-${t.id}">${t.id}. ${esc(t.t)}</div><textarea class="txt" data-t="${t.id}" aria-labelledby="h-${t.id}" rows="7" placeholder="${esc(t.ph)}">${esc(R[t.id] || '')}</textarea>${t.ex ? `<details class="cr"><summary>${T.ex}</summary><p class="small">${T.exN}</p><div class="exa">${esc(t.ex)}</div></details>` : ''}<details class="cr"><summary>${T.crit}</summary><ul>${t.crit.map(c => `<li>${esc(c)}</li>`).join('')}</ul></details></div>`).join('')}
  <p class="small">${T.saved}</p><p><button class="btn pri" id="r-send">${T.send}</button></p><p id="r-st" role="status"></p></div>${btns(['m' + n, T.all], ['test/M' + n, T.toT])}`; }
const PII = s => /(^|\D)[12]\d{13}(\D|$)/.test(s) || /(\+?996|(^|\D)0)[\s()-]*\d{3}[\s()-]*\d{2,3}[\s-]*\d{2}[\s-]*\d{1,2}(\D|$)/.test(s);
function wirePz(n){ const p = C.pz[n]; document.querySelectorAll('.txt').forEach(a => a.addEventListener('input', () => { const R = REP.get(n); R[a.dataset.t] = a.value; REP.set(n, R); }));
  $('#r-send').onclick = async () => { const st = $('#r-st'), say = (t, ok) => { st.className = ok ? 'cl-ok' : 'cl-err'; st.textContent = t; }, R = REP.get(n), f = p.tasks.filter(t => (R[t.id] || '').trim().length > 15);
    if (!f.length) return say(T.empty); if (p.tasks.some(t => PII(R[t.id] || ''))) return say(T.pin);
    if (!ME){ if (!SB) return say(T.noConn); return authOpen('login', T.need); }
    say(T.sending, 1); $('#r-send').disabled = true;
    const row = {kind:'report', ref:'PR' + n, title:`${T.prac} ${n}. ${p.t}`, score:Math.round(100 * f.length / p.tasks.length), data:{course:COURSE, lang:KYL ? 'ky' : 'ru', tasks:p.tasks.map(t => ({id:t.id, t:t.t, crit:t.crit, code:(R[t.id] || '').slice(0, 6000)}))}};
    let error; try { ({error} = await SB.from('submissions').insert(row)); } catch(e){ error = e; }
    error ? say(T.fail) : say(T.sent(new Date().toLocaleDateString('ru-RU'), f.length, p.tasks.length), 1); $('#r-send').disabled = false; }; }
/* тесты */
const TESTS = C.test; let TCUR = null;
const rng = seed => { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
const shuf = (a, R) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pgTests = () => `<h2>${T.tests}</h2><p class="small">${T.tNote}</p><div class="cards">${Object.entries(TESTS).map(([id, t]) => `<button class="card" data-go="test/${id}"><b>${esc(t.title)}</b><small>${t.items.length} ${T.q} · ${best(id) == null ? T.not : T.best(best(id))}</small></button>`).join('')}</div>`;
function pgTest(id){ const t = TESTS[id], seed = Date.now() % 1e9, R = rng(seed), items = shuf(t.items, R).map(q => ({...q, opts: shuf([q.ok, ...q.bad].map((o, i) => ({o, c: i === 0})), R)}));
  TCUR = {id, seed, items, t0: Date.now(), A: items.map(() => null), done: false}; if (ME) cloudEv('test_start', id);
  return `<div class="panel"><h2>${esc(t.title)}</h2><p class="small">${T.tNote}${ME ? '' : ' ' + T.local}</p>${items.map((q, i) => `<fieldset class="q" data-i="${i}"><legend><b>${i + 1}.</b> ${esc(q.q)}</legend>${q.opts.map((o, j) => `<label><input type="radio" name="q${i}" value="${j}"> ${esc(o.o)}</label>`).join('')}<div class="ex small"></div></fieldset>`).join('')}<p><button class="btn pri" id="t-sub">${T.finish}</button></p><div id="t-res" role="status"></div></div>${btns(['tests', T.back], null)}`; }
function wireTest(){ const X = TCUR; $('#t-sub').onclick = () => { if (X.done) return;
    document.querySelectorAll('.q').forEach(el => { const c = el.querySelector('input:checked'); X.A[+el.dataset.i] = c ? +c.value : null; }); if (X.A.some(a => a == null) && !confirm(T.blank)) return; X.done = true; const lv = {}; let got = 0;
    X.items.forEach((q, i) => { const ok = X.A[i] != null && q.opts[X.A[i]].c; if (ok) got++; (lv[q.lv] ||= [0, 0])[1]++; if (ok) lv[q.lv][0]++; const el = document.querySelector(`.q[data-i="${i}"]`); el.classList.add(ok ? 'ok' : 'bad'); el.querySelectorAll('input').forEach(x => { x.disabled = true; if (+x.value === X.A[i]) x.parentNode.classList.add('pick'); });
      el.querySelector('.ex').innerHTML = (ok ? T.ok : `${T.bad} <span class="corr">${esc(q.ok)}</span>`) + '<br>' + esc(q.ex); });
    const n = X.items.length, pct = Math.round(100 * got / n); $('#t-sub').disabled = true; $('#t-res').innerHTML = `<p class="res">${T.res(got, n, pct)}</p>`; const a = store.get('ai-t-' + X.id, []); a.push({pct, at: Date.now()}); store.set('ai-t-' + X.id, a);
    if (!ME){ $('#t-res').insertAdjacentHTML('beforeend', `<p class="small">${T.local}</p>`); return; }
    const q = CQ.get(); q.push({qid:qid(), t:'submissions', uid:ME.id, row:{kind:'test', ref:X.id, title:TESTS[X.id].title, score:pct, grade:tGrade(pct), data:{course:COURSE, sid:ME.id + '-' + X.seed, lv, sec:Math.round((Date.now() - X.t0) / 1000), typed:0, paste:0, got, auto:n, open:[],
      items:X.items.map((q, i) => ({k:i, lv:q.lv, t:'mc', s:X.A[i] != null && q.opts[X.A[i]].c ? 1 : 0, q:q.q.slice(0, 160), a:X.A[i] != null ? q.opts[X.A[i]].o : ''}))}}}); CQ.set(q); cloudFlush(); $('#t-res').insertAdjacentHTML('beforeend', `<p class="cl-ok">${T.sentT}</p>`); }; }
/* маршруты */
function go(id){ if (location.hash.slice(1) === id) route(); else location.hash = id; }
function route(){ let id = location.hash.slice(1) || 'home', h, w; const a = /^m(\d)\/(\d+)$/.exec(id), b = /^m(\d)$/.exec(id), z = /^pz(\d)$/.exec(id), t = /^test\/(M\d)$/.exec(id);
  if (a && C.lessons[a[1]]?.[a[2] - 1]){ h = pgLes(+a[1], +a[2]); w = () => { wireLes(+a[1], +a[2]); if (ME && sessOnce('ai-l-' + id)) cloudEv('lecture', a[1]); }; }
  else if (b && C.lessons[b[1]]) h = pgMod(+b[1]); else if (z && C.pz[z[1]]){ h = pgPz(+z[1]); w = () => { wirePz(+z[1]); if (ME && sessOnce('ai-pr-' + z[1])) cloudEv('practice', z[1]); }; }
  else if (t && TESTS[t[1]]){ h = pgTest(t[1]); w = wireTest; if (SB && !ME) setTimeout(() => authOpen('login', T.loginT, () => go(id)), 30); }
  else if (id === 'mods') h = pgMods(); else if (id === 'prac') h = pgPrac(); else if (id === 'tests') h = pgTests(); else { id = 'home'; h = pgHome(); }
  curTab = id; $('#tabs').innerHTML = TABS.map(([k, n]) => `<button class="tab" data-go="${k}" ${tabOf(id) === k ? 'aria-selected="true" aria-current="page"' : ''}>${n}</button>`).join(''); $('#main').innerHTML = h; document.body.classList.toggle('is-cover', id === 'home'); if (w) w(); scrollTo(0, 0); }
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g){ e.preventDefault(); go(g.dataset.go); } });
addEventListener('hashchange', route); route(); cloudInit();
