// סנכרון ליומן Google: יומן נפרד בשם Maestro. ההרשאה נותנת גישה רק ליומן שהאתר יצר
import * as store from './store.js';

const API = 'https://www.googleapis.com/calendar/v3/';
export const SCOPE = 'https://www.googleapis.com/auth/calendar.app.created';
const err = code => Object.assign(new Error(code), { code });
let token = '', until = 0;
export const live = () => !!token && Date.now() < until;
export const drop = () => { token = ''; until = 0; };
export async function connect() { token = await store.googleToken(SCOPE); until = Date.now() + 55 * 6e4; }

async function call(path, method = 'GET', body) {
  let r; try { r = await fetch(API + path, { method, headers: { authorization: 'Bearer ' + token, ...(body ? { 'content-type': 'application/json' } : {}) }, body: body && JSON.stringify(body) }); } catch { throw err('net'); }
  if (r.status === 204) return null;
  const d = await r.json().catch(() => ({}));
  if (r.ok) return d;
  if (r.status === 401) { drop(); throw err('auth'); }
  const t = JSON.stringify(d.error || '');
  throw err(r.status === 404 || r.status === 410 ? 'gone' : /accessNotConfigured|SERVICE_DISABLED/.test(t) ? 'off' : /insufficient|SCOPE/i.test(t) ? 'auth' : r.status === 429 || /rateLimit/i.test(t) ? 'limit' : 'bad');
}
const hash = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (const c of s) { const n = c.codePointAt(0); a = Math.imul(a ^ n, 2654435761); b = Math.imul(b ^ n, 1597334677); } return (a >>> 0).toString(16).padStart(8, '0') + (b >>> 0).toString(16).padStart(8, '0'); };
const nextDay = d => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + 1); return x.toISOString().slice(0, 10); };
const TZ = 'Asia/Jerusalem';
export function toGoogle(e) {
  const [h, m] = (e.time || '').split(':').map(Number), end = e.time ? [String(Math.min(23, h + 1)).padStart(2, '0'), h >= 23 ? '59' : String(m).padStart(2, '0')].join(':') : '';
  const o = { summary: e.title, description: e.note || '', transparency: 'transparent', reminders: { useDefault: false, overrides: e.alert ? [{ method: 'popup', minutes: 0 }] : [] },
    start: e.time ? { dateTime: `${e.date}T${e.time}:00`, timeZone: TZ } : { date: e.date }, end: e.time ? { dateTime: `${e.date}T${end}:00`, timeZone: TZ } : { date: nextDay(e.date) }, status: 'confirmed' };
  return { ...o, extendedProperties: { private: { h: hash(JSON.stringify(o)) } } };
}
// משווה את מה שביומן למה שצריך להיות, ומעדכן רק הבדלים
export async function sync(id, events) {
  if (id) try { await call('calendars/' + encodeURIComponent(id)); } catch (e) { if (e.code !== 'gone') throw e; id = ''; }
  if (!id) id = (await call('calendars', 'POST', { summary: 'Maestro', timeZone: TZ })).id;
  const base = `calendars/${encodeURIComponent(id)}/events`, have = new Map(); let page = '';
  do { const d = await call(`${base}?maxResults=2500&fields=nextPageToken,items(id,extendedProperties)${page && '&pageToken=' + encodeURIComponent(page)}`); for (const e of d.items || []) have.set(e.id, e.extendedProperties?.private?.h); page = d.nextPageToken || ''; } while (page);
  let n = 0; const want = new Set();
  for (const e of events) {
    const gid = 'm' + hash(e.key), g = toGoogle(e); want.add(gid);
    if (have.get(gid) === g.extendedProperties.private.h) continue;
    // אירוע שנמחק ביומן נשאר שם כמבוטל, ולכן עדכון קודם ליצירה
    try { await call(`${base}/${gid}`, 'PUT', g); } catch (x) { if (x.code !== 'gone') throw x; await call(base, 'POST', { ...g, id: gid }); }
    n++;
  }
  for (const [gid, h] of have) if (h && !want.has(gid)) { try { await call(`${base}/${gid}`, 'DELETE'); } catch (x) { if (x.code !== 'gone') throw x; } n++; }
  return { id, n };
}
export const WHY = { auth: 'ההרשאה של Google פגה או לא אושרה. צריך ללחוץ שוב על סנכרון ולאשר.', off: 'הסנכרון ל-Google עוד לא הופעל. אפשר בינתיים להוסיף אירוע בודד מתוך הלוח.', net: 'אין חיבור כרגע. אפשר לנסות שוב.', limit: 'Google עמוסה כרגע. אפשר לנסות שוב בעוד דקה.', bad: 'הסנכרון לא הצליח. אפשר לנסות שוב.', account: 'צריך לבחור את אותו חשבון Google שאיתו נכנסת ל-Maestro.', popup: 'חלון האישור של Google נסגר. אפשר לנסות שוב.' };
