// ניסוח בתוך האתר: Gemini מובנה (דרך Firebase) או מפתח אישי של המשתמש.
// המפתח נשמר רק במכשיר ונשלח רק לספק שלו, לא לענן שלנו ולא לגיבוי.
import * as store from './store.js';

const j = r => r.json().catch(() => ({}));
const err = code => Object.assign(new Error(code), { code });
const post = async (url, headers, body, signal) => {
  const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body), signal }), d = await j(r);
  if (!r.ok) fail(r.status, d); return d;
};
function fail(status, d) {
  const t = JSON.stringify(d?.error || d || '').toLowerCase();
  if (/insufficient_quota|credit balance|billing/.test(t)) throw err('credit');
  if (status === 401 || status === 403 || /api.?key.?(not valid|invalid|expired)|api_key_invalid/.test(t)) throw err('key');
  if (status === 429) throw err('limit');
  if (status === 404 || /model/.test(t) && status === 400) throw err('model');
  throw err(status >= 500 ? 'busy' : 'bad');
}
const GOOGLE = 'https://generativelanguage.googleapis.com/v1beta/models', CLAUDE = 'https://api.anthropic.com/v1/', OPENAI = 'https://api.openai.com/v1/';
const claudeHead = k => ({ 'x-api-key': k, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' });

export const PROVIDERS = {
  gemini: {
    name: 'Gemini', test: k => [GOOGLE + '?pageSize=1', { 'x-goog-api-key': k }],
    async run(k, msgs, signal) {
      const d = await post(`${GOOGLE}/gemini-3.8-flash:generateContent`, { 'x-goog-api-key': k }, { contents: msgs.map(m => ({ role: m.role === 'ai' ? 'model' : 'user', parts: [{ text: m.text }] })) }, signal);
      return (d.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('');
    } },
  claude: {
    name: 'Claude', test: k => [CLAUDE + 'models?limit=1', claudeHead(k)],
    async run(k, msgs, signal) {
      const d = await post(CLAUDE + 'messages', claudeHead(k), { model: 'claude-sonnet-5-6', max_tokens: 8000, messages: msgs.map(m => ({ role: m.role === 'ai' ? 'assistant' : 'user', content: m.text })) }, signal);
      return (d.content || []).filter(p => p.type === 'text').map(p => p.text).join('');
    } },
  openai: {
    name: 'ChatGPT', test: k => [OPENAI + 'models', { authorization: 'Bearer ' + k }],
    async run(k, msgs, signal) {
      const d = await post(OPENAI + 'responses', { authorization: 'Bearer ' + k }, { model: 'gpt-6.2-sol', store: false, input: msgs.map(m => ({ role: m.role === 'ai' ? 'assistant' : 'user', content: m.text })) }, signal);
      return (d.output || []).flatMap(o => o.content || []).filter(p => p.type === 'output_text').map(p => p.text).join('');
    } },
};

const BOX = 'pro-keys';
const box = () => { try { const b = JSON.parse(localStorage.getItem(BOX)); return b?.uid === store.me() ? b : { uid: store.me() }; } catch { return { uid: store.me() }; } };
export const getKey = p => box()[p] || '';
export function setKey(p, k) { const b = box(); if (k) b[p] = k; else delete b[p]; localStorage.setItem(BOX, JSON.stringify(b)); }
export const forget = () => { try { localStorage.removeItem(BOX); } catch { /* אין גישה לאחסון */ } };

export async function check(p, k) {
  const [url, headers] = PROVIDERS[p].test(k);
  let r; try { r = await fetch(url, { headers }); } catch { throw err('net'); }
  if (!r.ok) fail(r.status, await j(r));
}
export async function run(how, p, msgs, signal) {
  const stop = AbortSignal.any ? AbortSignal.any([signal, AbortSignal.timeout(120000)]) : signal;
  const quit = new Promise((_, no) => stop.addEventListener('abort', () => no(err(signal.aborted ? 'stop' : 'net'))));
  quit.catch(() => {});
  try {
    const t = await Promise.race([how === 'gem' ? store.gemini(msgs) : PROVIDERS[p].run(getKey(p), msgs, stop), quit]);
    if (!t.trim()) throw err('empty'); return t;
  } catch (e) { throw e.code && typeof e.code === 'string' ? e : err(signal.aborted ? 'stop' : 'net'); }
}
export const WHY = {
  key: 'הטוקן לא התקבל. כדאי לבדוק שהועתק כולו ושהוא עדיין פעיל.', credit: 'אין יתרה בחשבון הזה אצל הספק. צריך להוסיף אמצעי תשלום או יתרה באתר שלו.',
  limit: 'הגעת למגבלת השימוש כרגע. אפשר לנסות שוב מאוחר יותר.', busy: 'העוזר עמוס כרגע. אפשר לנסות שוב.', net: 'לא הצלחנו להתחבר לעוזר. צריך לבדוק את החיבור ולנסות שוב.',
  model: 'המודל לא זמין בחשבון הזה.', bad: 'העוזר לא הצליח לטפל בבקשה. אפשר לנסות שוב.', empty: 'העוזר לא החזיר תשובה. אפשר לנסות שוב.', off: 'Gemini המובנה עוד לא הופעל. בינתיים אפשר לבחור בהגדרות דרך אחרת.',
};
