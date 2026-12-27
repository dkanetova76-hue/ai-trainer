/* Вход, регистрация, «Мои работы», отправка в общую базу. Взято из py-trainer. */
/* ---------- облако: вход, события, сдача ---------- */
const CLOUD = (window.ISU_CLOUD && ISU_CLOUD.url && ISU_CLOUD.key) ? ISU_CLOUD : null;
const SB_URLS = ['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js', 'https://unpkg.com/@supabase/supabase-js@2.45.4/dist/umd/supabase.js'];
let SB = null, ME = null, SB_FAIL = false;
const CQ = {get: () => store.get('ai-cloud-q', []), set: q => store.set('ai-cloud-q', q.slice(-2000))};
const qid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
const sessOnce = k => { try { if (sessionStorage.getItem(k)) return false; sessionStorage.setItem(k, '1'); } catch(e){} return true; };
function cloudLib(){
  if (window.supabase && window.supabase.createClient) return Promise.resolve(window.supabase);
  return new Promise((res, rej) => { let i = 0; const next = () => { if (i >= SB_URLS.length) return rej(new Error('lib'));
    const s = document.createElement('script'); s.src = SB_URLS[i++]; s.onload = () => window.supabase && window.supabase.createClient ? res(window.supabase) : next(); s.onerror = next; document.head.appendChild(s); }; next(); });
}
async function cloudInit(){
  if (!CLOUD) return;
  $('#acct').hidden = false; acctRender();
  try { const lib = await cloudLib(); SB = lib.createClient(CLOUD.url, CLOUD.key, {auth:{persistSession:true, autoRefreshToken:true, detectSessionInUrl:true}}); }
  catch(e){ SB_FAIL = true; acctRender(); return; }
  SB.auth.onAuthStateChange((ev) => { if (ev === 'PASSWORD_RECOVERY') setTimeout(() => authOpen('newpass'), 50); if (ev === 'SIGNED_OUT'){ ME = null; acctRender(); } });
  const {data} = await SB.auth.getSession();
  if (data && data.session) await cloudLoadMe(data.session.user); else acctRender();
}
async function cloudLoadMe(user){
  const {data, error} = await SB.from('profiles').select('id,fio,grp,role,email').eq('id', user.id).single();
  if (error || !data){ ME = null; acctRender(); return false; }
  ME = data; acctRender(); cloudFlush();
  if (sessOnce('ai-login-' + ME.id)) cloudEv('login', null, null, {ua: navigator.userAgent.slice(0, 120), w: innerWidth});
  return true;
}
function cloudEv(kind, ref = null, val = null, data = null){
  if (!CLOUD || !ME) return;
  const q = CQ.get(); q.push({qid:qid(), t:'events', uid:ME.id, row:{kind, ref: ref == null ? null : String(ref), val, data: {...(data || {}), course:COURSE}, at: new Date().toISOString()}}); CQ.set(q); cloudFlushSoon();
}
let cfT = null, cfBusy = false;
const cloudFlushSoon = () => { clearTimeout(cfT); cfT = setTimeout(cloudFlush, 3000); };
async function cloudFlush(){
  if (!SB || !ME || cfBusy) return; cfBusy = true;
  try {
    const ev = CQ.get().filter(x => x.uid === ME.id && x.t === 'events').slice(0, 500);
    if (ev.length){ const {error} = await SB.from('events').insert(ev.map(x => x.row)); if (!error){ const ids = new Set(ev.map(x => x.qid)); CQ.set(CQ.get().filter(x => !ids.has(x.qid))); } }
    for (const s of CQ.get().filter(x => x.uid === ME.id && x.t === 'submissions')){
      const {error} = await SB.from('submissions').insert(s.row); if (!error) CQ.set(CQ.get().filter(x => x.qid !== s.qid));
    }
  } catch(e){}
  cfBusy = false; acctRender();
}
/* время работы: считаются только активные минуты */
let lastAct = Date.now(); const tBuck = {};
['mousemove','keydown','scroll','touchstart','click'].forEach(e => addEventListener(e, () => { lastAct = Date.now(); }, {passive:true, capture:true}));
let curTab = 'home';
const grpOf = id => /^m\d/.test(id) ? 'theory' : /^pz/.test(id) ? 'rep' : /^test/.test(id) ? 'quiz' : id === 'home' ? 'home' : 'start';
setInterval(() => { if (!ME || document.visibilityState !== 'visible' || Date.now() - lastAct > 120000) return; const g = grpOf(curTab); tBuck[g] = (tBuck[g] || 0) + 15; }, 15000);
function timeFlush(){ Object.keys(tBuck).forEach(g => { if (tBuck[g] > 0){ cloudEv('time', g, tBuck[g]); tBuck[g] = 0; } }); }
setInterval(timeFlush, 120000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden'){ timeFlush(); cloudFlush(); } });
addEventListener('online', () => cloudFlush());

/* ---------- панель учётной записи и окно входа ---------- */
const shortFio = f => { const p = String(f).trim().split(/\s+/); return p[0] + (p[1] ? ' ' + p[1][0] + '.' : '') + (p[2] ? p[2][0] + '.' : ''); };
function acctRender(){
  const el = $('#acct'); if (!el || !CLOUD) return; const qn = CQ.get().filter(x => ME && x.uid === ME.id).length;
  if (SB_FAIL){ el.innerHTML = '<span class="small">Сервер жеткиликсиз — иш ушул түзмөктө сакталат</span>'; return; }
  if (!SB){ el.innerHTML = '<span class="small">Туташуу…</span>'; return; }
  if (!ME){ el.innerHTML = '<button class="btn" data-auth="login">Кирүү</button><button class="btn" data-auth="signup">Каттоо</button>'; return; }
  el.innerHTML = `<span><b>${esc(shortFio(ME.fio))}</b> · ${esc(ME.grp || '')}</span>${qn ? `<span class="small">жөнөтүлгөн жок: ${qn}</span>` : ''}`
    + (ME.role === 'teacher' ? '<a class="btn" href="../isu-trainer/teacher.html">Окутуучунун кабинети</a>' : '')
    + '<button class="btn" data-auth="mine">Менин жумуштарым</button><button class="btn" data-auth="logout">Чыгуу</button>';
}
let authAfter = null;
function authOpen(mode, note, after){
  authAfter = after || null; const dl = $('#auth-dlg');
  const F = (id, label, type, ac) => `<label for="${id}">${label}</label><input id="${id}" type="${type}" autocomplete="${ac}">`;
  let h = '';
  if (mode === 'login') h = `<h2>Кирүү</h2>${note ? `<p class="small">${esc(note)}</p>` : ''}${F('au-email','Электрондук почта','email','email')}${F('au-pass','Сыр сөз','password','current-password')}
    <div class="btns"><button class="btn pri" data-au="do-login">Кирүү</button><button class="linkbtn" data-auth="signup">Каттоо</button><button class="linkbtn" data-auth="reset">Сыр сөздү унуттуңузбу?</button></div>`;
  if (mode === 'signup') h = `<h2>Угуучуну каттоо</h2><p class="small">Топтун кодун окутуучу берет. Эгер башка окуу китебинде катталган болсоңуз, ошол эле кирүүнү колдонуңуз. Аты-жөнүңүздү толук жазыңыз.</p>
    ${F('au-fio','Фамилиясы Аты Атасынын аты','text','name')}${F('au-code','Топтун коду','text','off')}<p class="small" id="au-grp"></p>${F('au-email','Электрондук почта','email','email')}${F('au-pass','Сыр сөз (кеминде 6 белги)','password','new-password')}
    <div class="btns"><button class="btn pri" data-au="do-signup">Катталуу</button><button class="linkbtn" data-auth="login">Менде кирүү бар</button></div>`;
  if (mode === 'reset') h = `<h2>Сыр сөздү калыбына келтирүү</h2><p class="small">Почтаңызга шилтеме жөнөтөбүз. Аны ушул эле түзмөктө ачып, жаңы сыр сөздү коюңуз.</p>${F('au-email','Электрондук почта','email','email')}
    <div class="btns"><button class="btn pri" data-au="do-reset">Шилтеме жөнөтүү</button><button class="linkbtn" data-auth="login">Артка</button></div>`;
  if (mode === 'newpass') h = `<h2>Жаңы сыр сөз</h2>${F('au-pass','Жаңы сыр сөз (кеминде 6 белги)','password','new-password')}<div class="btns"><button class="btn pri" data-au="do-newpass">Сактоо</button></div>`;
  if (mode === 'mine') h = `<h2>Менин жумуштарым</h2><div id="au-mine"><p class="small">Жүктөлүүдө…</p></div>`;
  dl.innerHTML = `<form method="dialog" class="au-x"><button class="linkbtn" aria-label="Жабуу">✕</button></form>${h}<p class="au-msg" id="au-msg" role="status"></p>`;
  dl.classList.toggle('wide', mode === 'mine');
  if (!dl.open) dl.showModal();
  const f = dl.querySelector('input'); if (f) f.focus();
  if (mode === 'mine') loadMine();
  const code = $('#au-code'); if (code) code.addEventListener('change', async () => { const r = await SB.rpc('check_group_code', {p_code: code.value.trim()}); $('#au-grp').innerHTML = r.data ? `Топ: <b>${esc(r.data)}</b>` : '<span class="cl-err">Код табылган жок</span>'; });
}
const auMsg = (t, ok) => { const m = $('#au-msg'); m.className = 'au-msg ' + (ok ? 'cl-okt' : 'cl-err'); m.textContent = t; };
const AUERR = e => { const m = (e && e.message) || ''; if (/Invalid login/i.test(m)) return 'Почта же сыр сөз туура эмес.'; if (/not confirmed/i.test(m)) return 'Почта ырасталган жок: каттагы шилтемени ачыңыз.';
  if (/already registered/i.test(m)) return 'Бул почта мурунтан катталган — кириңиз.'; if (/at least 6/i.test(m)) return 'Сыр сөз өтө кыска: кеминде 6 белги керек.';
  if (/Database error/i.test(m)) return 'Каттоо четке кагылды: топтун кодун жана аты-жөнүңүздү текшериңиз.'; if (/valid email|invalid format/i.test(m)) return 'Почта дарегин текшериңиз.';
  if (/rate limit|too many/i.test(m)) return 'Аракет өтө көп. Бир мүнөт күтүңүз.'; return m || 'Сервер менен байланыш жок.'; };
async function loadMine(){
  let {data, error} = await SB.from('submissions').select('id,kind,ref,title,score,grade,teacher_grade,teacher_comment,created_at,course:data->>course').order('created_at', {ascending:false}).limit(300);
  const box = $('#au-mine'); if (!box) return;
  if (error){ box.innerHTML = `<p class="cl-err">${esc(AUERR(error))}</p>`; return; }
  data = data.filter(s => s.course === COURSE);
  if (!data.length){ box.innerHTML = '<p class="small">Азырынча эч нерсе тапшырылган жок.</p>'; return; }
  box.innerHTML = `<div class="tw"><table><thead><tr><th>Күнү</th><th>Иш</th><th>Жыйынтык</th><th>Окутуучунун баасы</th></tr></thead><tbody>${data.map(s => `<tr><td class="small">${new Date(s.created_at).toLocaleString('ky-KG', {dateStyle:'short', timeStyle:'short'})}</td><td>${s.kind === 'test' ? 'Тест: ' : 'Отчёт: '}${esc(s.title || s.ref)}</td><td>${s.kind === 'test' ? s.score + ' %' : 'толтурулду ' + s.score + ' %'}</td><td>${s.teacher_grade ? '<b>' + s.teacher_grade + '</b>' : '<span class="small">текшерилген жок</span>'}${s.teacher_comment ? `<br><span class="small">${esc(s.teacher_comment)}</span>` : ''}</td></tr>`).join('')}</tbody></table></div>`;
}
document.addEventListener('click', async e => {
  const a = e.target.closest('[data-auth]'); if (a){ e.preventDefault(); const m = a.dataset.auth;
    if (m === 'logout'){ timeFlush(); await cloudFlush(); await SB.auth.signOut(); ME = null; acctRender(); return; }
    authOpen(m); return; }
  const b = e.target.closest('[data-au]'); if (!b) return; e.preventDefault(); const v = id => ($('#' + id) || {}).value || '';
  b.disabled = true;
  try {
    if (b.dataset.au === 'do-login'){
      const {data, error} = await SB.auth.signInWithPassword({email: v('au-email').trim(), password: v('au-pass')});
      if (error) auMsg(AUERR(error)); else if (await cloudLoadMe(data.user)){ $('#auth-dlg').close(); const f = authAfter; authAfter = null; if (f) f(); } else auMsg('Профиль табылган жок. Окутуучуга кайрылыңыз.');
    }
    if (b.dataset.au === 'do-signup'){
      const fio = v('au-fio').trim().replace(/\s+/g, ' '), code = v('au-code').trim();
      if (fio.split(' ').length < 2) auMsg('Фамилияңызды жана атыңызды толук жазыңыз.');
      else { const g = await SB.rpc('check_group_code', {p_code: code});
        if (!g.data) auMsg('Топтун коду туура эмес. Аны окутуучудан тактаңыз.');
        else { const {data, error} = await SB.auth.signUp({email: v('au-email').trim(), password: v('au-pass'), options:{data:{fio, code}, emailRedirectTo: location.href.split('#')[0]}});
          if (error) auMsg(AUERR(error));
          else if (data.session){ await cloudLoadMe(data.user); $('#auth-dlg').close(); const f = authAfter; authAfter = null; if (f) f(); }
          else auMsg('Даяр! Почтаңызга кат жөнөтүлдү: даректи ырастоо үчүн шилтемени ачып, андан кийин кириңиз.', true); } }
    }
    if (b.dataset.au === 'do-reset'){ const {error} = await SB.auth.resetPasswordForEmail(v('au-email').trim(), {redirectTo: location.href.split('#')[0]}); if (error) auMsg(AUERR(error)); else auMsg('Шилтеме жөнөтүлдү. Почтаңызды («Спам» папкасын да) текшериңиз.', true); }
    if (b.dataset.au === 'do-newpass'){ const {error} = await SB.auth.updateUser({password: v('au-pass')}); if (error) auMsg(AUERR(error)); else { auMsg('Сыр сөз өзгөртүлдү.', true); const {data} = await SB.auth.getSession(); if (data.session) await cloudLoadMe(data.session.user); } }
  } catch(err){ auMsg(AUERR(err)); }
  b.disabled = false;
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.closest && e.target.closest('#auth-dlg input')){ const b = $('#auth-dlg [data-au]'); if (b){ e.preventDefault(); b.click(); } } });

