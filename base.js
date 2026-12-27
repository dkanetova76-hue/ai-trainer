/* Общие помощники. Подключается раньше cloud_*.js и app.js */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store = {get:(k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch(e){ return d; } }, set:(k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }};
const COURSE = 'ai', KYL = document.documentElement.lang === 'ky', C = window.AIC[KYL ? 'ky' : 'ru'];
