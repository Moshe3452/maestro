// שכבת הנתונים: כניסה, שמירה בענן וקישורים ללקוחות
import { initializeApp } from 'firebase/app';
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from 'firebase/app-check';
import { getAI, getGenerativeModel, GoogleAIBackend } from 'firebase/ai';
import { getAuth, connectAuthEmulator, GoogleAuthProvider, signInWithPopup, signInWithCredential, reauthenticateWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, connectFirestoreEmulator, doc, collection, getDoc, getDocs, writeBatch, setDoc, updateDoc, deleteDoc, onSnapshot, query, where, serverTimestamp, Timestamp } from 'firebase/firestore';

// מפתח האתר של reCAPTCHA. ציבורי מטבעו. ריק: Gemini המובנה כבוי
const SITE_KEY = '';
let app, model, auth, db, uid = null, saved = {}, timer = null, onError = () => {};
export async function init(fail) {
  onError = fail;
  // ב-Firebase Hosting ההגדרות מוגשות לבד, בלי להעתיק מפתחות לקוד
  const cfg = DEV ? { projectId: 'demo-pro', apiKey: 'demo', authDomain: 'localhost' } : await (await fetch('/__/firebase/init.json')).json();
  app = initializeApp(cfg);
  auth = getAuth(app); auth.languageCode = 'he';
  db = initializeFirestore(app, DEV ? {} : { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
  if (DEV) { connectAuthEmulator(auth, 'http://localhost:9099', { disableWarnings: true }); connectFirestoreEmulator(db, 'localhost', 8080); }
}
export const watchUser = cb => onAuthStateChanged(auth, u => { uid = u?.uid || null; cb(u); });
export const signIn = () => DEV
  ? signInWithCredential(auth, GoogleAuthProvider.credential(JSON.stringify({ sub: window.TEST_USER || 'one', email: (window.TEST_USER || 'one') + '@example.com' })))
  : signInWithPopup(auth, new GoogleAuthProvider());
export async function leave() { await flush(); await signOut(auth); }

const plain = o => JSON.parse(JSON.stringify(o));
const root = S => plain({ kind: S.kind, ai: S.ai, biz: S.biz, prices: S.prices, share: S.share, look: S.look, mk: S.mk, chat: S.chat, how: S.how, kp: S.kp, use: S.use, events: S.events, gcal: S.gcal, no: S.no, next: S.next });
const millis = t => t?.toMillis?.() ?? null;

export async function load() {
  const [b, q] = await Promise.all([getDoc(doc(db, 'biz', uid)), getDocs(collection(db, 'biz', uid, 'quotes'))]);
  const quotes = q.docs.map(d => d.data()).sort((a, b) => a.id - b.id);
  saved = Object.fromEntries(quotes.map(x => ['q' + x.id, JSON.stringify(x)]));
  if (b.exists()) saved.root = JSON.stringify(b.data());
  return b.exists() ? { ...b.data(), quotes } : { quotes };
}
let state = null;
export function save(S) { if (!uid) return; state = S; clearTimeout(timer); timer = setTimeout(flush, 500); }
// כותב רק מסמכים שהשתנו
export async function flush() {
  clearTimeout(timer); if (!uid || !state) return;
  const now = { root: JSON.stringify(root(state)) }, S = state, ops = [];
  for (const q of S.quotes) now['q' + q.id] = JSON.stringify(q);
  const ref = k => k === 'root' ? doc(db, 'biz', uid) : doc(db, 'biz', uid, 'quotes', k.slice(1));
  for (const k in now) if (now[k] !== saved[k]) ops.push(b => b.set(ref(k), JSON.parse(now[k])));
  for (const k in saved) if (!(k in now)) ops.push(b => b.delete(ref(k)));
  if (!ops.length) return;
  const before = saved; saved = now;
  try {
    // במנות, כי יש מגבלה על גודל כתיבה אחת (למשל אחרי שחזור גדול)
    for (let i = 0; i < ops.length; i += 100) { const b = writeBatch(db); ops.slice(i, i + 100).forEach(f => f(b)); await b.commit(); }
  } catch (e) { saved = before; onError(e); }
}

export const me = () => uid;
// הרשאה זמנית מ-Google, לאותו חשבון שמחובר
export async function googleToken(scope) {
  if (DEV) return window.mockToken();
  const p = new GoogleAuthProvider(); p.addScope(scope); p.setCustomParameters({ login_hint: auth.currentUser.email || '' });
  try { const t = GoogleAuthProvider.credentialFromResult(await reauthenticateWithPopup(auth.currentUser, p))?.accessToken; if (!t) throw new Error('auth'); return t; }
  catch (e) { throw Object.assign(new Error('google'), { code: /user-mismatch/.test(e.code) ? 'account' : /popup|cancelled/.test(e.code) ? 'popup' : 'auth' }); }
}
export async function gemini(msgs) {
  if (DEV) return window.mockGem(msgs);
  if (!SITE_KEY) throw Object.assign(new Error('off'), { code: 'off' });
  if (!model) {
    initializeAppCheck(app, { provider: new ReCaptchaEnterpriseProvider(SITE_KEY), isTokenAutoRefreshEnabled: true });
    model = getGenerativeModel(getAI(app, { backend: new GoogleAIBackend() }), { model: 'gemini-3.8-flash' });
  }
  try { return (await model.generateContent({ contents: msgs.map(m => ({ role: m.role === 'ai' ? 'model' : 'user', parts: [{ text: m.text }] })) })).response.text(); }
  catch (e) { console.error(e); const t = String(e.message); throw Object.assign(e, { code: /429|quota/i.test(t) ? 'limit' : /50\d|overload/i.test(t) ? 'busy' : /403|app-check|appcheck/i.test(t) ? 'off' : 'bad' }); }
}
export const isMine = owner => owner === uid;
export const newToken = () => [...crypto.getRandomValues(new Uint8Array(24))].map(b => 'abcdefghijkmnpqrstuvwxyz23456789'[b % 32]).join('');
// ללקוח עוברים רק השדות שבהצעה עצמה. בלי טלפון, תזכורות או הערות פנימיות
const PUB = ['id', 'client', 'place', 'at', 'vat', 'pay', 'intro', 'plan', 'excl', 'notes', 'title', 'sealed', 'net', 'list', 'gen', 'marks'];
export function publish(q, biz) {
  const quote = plain(Object.fromEntries(PUB.map(k => [k, q[k] ?? ''])));
  quote.id = q.no ?? q.id;
  // ההצעה מגיעה לכאן כבר בלי החלקים שהעסק בחר להסתיר
  quote.items = q.items.map(i => ({ name: i.name, qty: i.qty, unit: i.unit, price: i.price, sum: i.sum, desc: i.desc }));
  return setDoc(doc(db, 'links', q.token), { owner: uid, status: 'sent', expires: Timestamp.fromMillis(q.at + 14 * 864e5), quote,
    biz: { name: biz.name || '', phone: biz.phone || '', logo: biz.logo || '' }, sig: '', by: '', byAt: null, openedAt: null }).catch(e => { onError(e); throw e; });
}
export const unpublish = token => deleteDoc(doc(db, 'links', token)).catch(onError);
export const watchLinks = cb => onSnapshot(query(collection(db, 'links'), where('owner', '==', uid)), s => cb(s.docs.map(d => { const x = d.data(); return { token: d.id, status: x.status, by: x.by, sig: x.sig, byAt: millis(x.byAt), openedAt: millis(x.openedAt) }; })), onError);

const view = (id, x) => ({ owner: x.owner, biz: x.biz, quote: { ...x.quote, id: +x.quote.id, token: id, status: x.status, by: x.by, sig: /^data:image\/png;base64,/.test(x.sig) ? x.sig : '', byAt: millis(x.byAt) } });
export async function openLink(token) {
  const r = doc(db, 'links', token), s = await getDoc(r); if (!s.exists()) return null;
  const x = s.data();
  if (x.status === 'sent' && !x.openedAt && x.owner !== uid) updateDoc(r, { openedAt: serverTimestamp() }).catch(() => {});
  return view(token, x);
}
export async function sign(token, by, sig) {
  const r = doc(db, 'links', token);
  await updateDoc(r, { status: 'approved', by, sig, byAt: serverTimestamp() });
  return view(token, (await getDoc(r)).data());
}
