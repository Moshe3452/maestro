import * as store from './store.js';
import * as AI from './ai.js';
import * as G from './gcal.js';

// להוספת תחום: מוסיפים כאן רשומה אחת. שאר המסכים קוראים ממנה.
const KINDS=[{id:'build',name:'בנייה ושיפוצים',desc:'שיפוצים, גבס, צבע, ריצוף, חשמל ואינסטלציה',

 cats:{'הכנה ופירוק':[['הגנה וכיסוי הבית','קומפלט','כיסוי רצפות, רהיטים ופתחים ביריעות ובסרט מגן לפני תחילת העבודה.'],['פירוק ריצוף קיים','מ"ר','פירוק האריחים והמצע עד לשכבה יציבה, כולל ריכוז הפסולת.'],['פירוק חיפוי קירות','מ"ר','הסרת אריחי הקיר ויישור התשתית לקראת חיפוי חדש.'],['פירוק מטבח','קומפלט','ניתוק וסגירת נקודות, פירוק ארונות ומשטח.'],['פירוק כלים סניטריים','יח׳','ניתוק ופירוק אסלה, כיור או מקלחון וסגירת הנקודות.'],['פינוי פסולת בניין','קומפלט','ריכוז הפסולת, הורדה ופינוי לאתר מורשה.']],
 'בנייה וגבס':[['קיר גבס','מ"ר','הקמת שלד מתכת, לוחות משני הצדדים, סגירת תפרים והכנה לצבע.'],['הנמכת תקרה בגבס','מ"ר','שלד תלוי, לוחות גבס, סגירת תפרים ופתחים לתאורה.'],['קיר בלוקים','מ"ר','בניית קיר בלוקים כולל קשירה לקירות הקיימים.'],['טיח פנים','מ"ר','הרבצה, יישור בסרגל וגמר חלק מוכן לצבע.'],['פתיחת פתח בקיר לא נושא','יח׳','סימון, ניסור, חיזוק הפתח ותיקון השוליים. נדרש אישור שהקיר אינו נושא.']],
 'ריצוף וחיפוי':[['ריצוף','מ"ר','יישור התשתית, הדבקה בפילוס, רובה וניקוי. האריחים לפי בחירת הלקוח.'],['חיפוי קירות','מ"ר','הדבקת אריחים בפילוס, חיתוכים סביב נקודות ומילוי רובה.'],['פנלים','מטר','חיתוך, הדבקה ומילוי מישקים לאורך הקירות.'],['פרקט','מ"ר','פריסת תשתית, הנחת הלוחות והתאמה למשקופים ולקירות.'],['איטום חדר רטוב','מ"ר','ניקוי, חיזוק פינות, שכבות איטום ובדיקת הצפה לפני הריצוף.']],
 'חשמל':[['נקודת חשמל','יח׳','סימון עם הלקוח, חציבה, צינור וחיווט, קופסה ושקע וסגירה בטיח.'],['נקודת תאורה','יח׳','חיווט מהמפסק לנקודה והכנה לגוף תאורה.'],['החלפת לוח חשמל','יח׳','פירוק הלוח הישן, התקנת לוח חדש, חיבור המעגלים, שילוט ובדיקה.'],['התקנת גוף תאורה','יח׳','קיבוע, חיבור ובדיקת פעולה. הגוף באספקת הלקוח.'],['קו נפרד למזגן או תנור','יח׳','משיכת קו ייעודי מהלוח, מפסק נפרד ובדיקה.']],
 'אינסטלציה':[['נקודת מים','יח׳','חציבה, צנרת, חיבור ובדיקת לחץ לפני הסגירה.'],['נקודת ניקוז','יח׳','התקנת צינור בשיפוע מתאים, חיבור לקו הקיים ובדיקת זרימה.'],['התקנת אסלה','יח׳','קיבוע, חיבור למים ולביוב, אטימה ובדיקה.'],['התקנת כיור וברז','יח׳','קיבוע, חיבור מים וניקוז ובדיקת נזילות.'],['התקנת מקלחון','יח׳','מדידה, קיבוע לקיר, אטימה בסיליקון ובדיקה.'],['החלפת דוד מים','יח׳','ניתוק ופירוק הדוד הישן, התקנה, חיבור למים ולחשמל ובדיקה.']],
 'צבע וגמר':[['צבע','מ"ר','סתימת חורים, שיוף, יסוד במקומות שתוקנו ושתי שכבות צבע.'],['שפכטל ויישור קירות','מ"ר','מריחת שכבות שפכטל ושיוף עד משטח חלק.'],['תיקון רטיבות בקיר','מ"ר','הסרת שכבות פגומות, ייבוש, חומר אטימה ושחזור הטיח.'],['צביעת דלת ומשקוף','יח׳','שיוף, יסוד ושתי שכבות צבע מתאים לעץ או למתכת.'],['ניקיון בסיום העבודה','קומפלט','ניקוי אבק ושאריות חומר ומסירת הבית נקי.']]},
 packs:[['שיפוץ חדר אמבטיה',['פירוק כלים סניטריים','פירוק חיפוי קירות','פירוק ריצוף קיים','נקודת מים','נקודת ניקוז','איטום חדר רטוב','ריצוף','חיפוי קירות','התקנת אסלה','התקנת כיור וברז','התקנת מקלחון','פינוי פסולת בניין']],['שיפוץ מטבח',['פירוק מטבח','נקודת מים','נקודת ניקוז','נקודת חשמל','קו נפרד למזגן או תנור','חיפוי קירות','צבע','פינוי פסולת בניין']],['צביעת דירה',['הגנה וכיסוי הבית','שפכטל ויישור קירות','צבע','צביעת דלת ומשקוף','ניקיון בסיום העבודה']],['חידוש חשמל בדירה',['החלפת לוח חשמל','נקודת חשמל','נקודת תאורה','קו נפרד למזגן או תנור','התקנת גוף תאורה']],['חלוקת חדר בגבס',['הגנה וכיסוי הבית','קיר גבס','נקודת חשמל','שפכטל ויישור קירות','צבע','פינוי פסולת בניין']],['החלפת ריצוף',['הגנה וכיסוי הבית','פירוק ריצוף קיים','ריצוף','פנלים','פינוי פסולת בניין']]],
 terms:'קבלני שיפוצים, חשמלאים ואינסטלטורים בישראל',
 pay:['30% מקדמה, 40% באמצע, 30% בסיום','50% מקדמה, 50% בסיום','תשלום מלא בסיום']}];
const AIS={claude:['Claude','https://claude.ai/new'],chatgpt:['ChatGPT','https://chatgpt.com/','q'],gemini:['Gemini','https://gemini.google.com/app']};
const ICON='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 23 24 8l18 15M11 19v21h26V19M20 40V29h8v11"/></svg>';
const $=i=>document.getElementById(i),app=$('app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const nis=n=>{n=+n||0;return'₪'+n.toLocaleString('he-IL',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})};
const day=t=>new Date(t).toLocaleDateString('he-IL');
const kind=()=>KINDS.find(k=>k.id===S.kind)||KINDS[0],how=()=>S.how||(S.ai==='none'?'none':'copy'),inner=()=>['gem','key'].includes(how()),link0=()=>how()==='copy'&&S.chat?.[S.ai]||'',ai=()=>{const a=how()==='copy'?AIS[S.ai]:undefined;return a&&link0()?[a[0],link0()]:a};
// שיחה או פרויקט קבועים אצל העוזר, במקום שיחה חדשה בכל פעם
const chatLink=(k,v)=>{try{const u=new URL(String(v).trim());return u.protocol==='https:'&&!u.username&&u.hostname===new URL(AIS[k][1]).hostname&&u.pathname.length>5&&!/^\/(share|new)\b/.test(u.pathname)?(u.origin+u.pathname).slice(0,500):''}catch{return''}};
const chatEx={claude:'https://claude.ai/project/...',chatgpt:'https://chatgpt.com/c/...',gemini:'https://gemini.google.com/app/...'};
const again=()=>link0()?'זו בקשה חדשה. אין להשתמש במחירים, בלקוחות או בפרטים מבקשות קודמות.\n\n':'';
const chatBox=()=>how()!=='copy'||!AIS[S.ai]?'':`<label>איפה לפתוח ב-${AIS[S.ai][0]}?<input id="ai-chat" type="url" dir="ltr" inputmode="url" autocomplete="off" value="${esc(link0())}" placeholder="${chatEx[S.ai]}"></label><p class="s" id="ai-chat-h">${link0()?'כל בקשה תיפתח שם. מחיקת הכתובת מחזירה לשיחה חדשה בכל פעם.':`ריק: שיחה חדשה בכל פעם. כדי לרכז הכול במקום אחד, פותחים בדפדפן ${S.ai==='claude'?'פרויקט או שיחה':'שיחה'} ב-${AIS[S.ai][0]}, מעתיקים את הכתובת מלמעלה ומדביקים כאן.`}</p>`;
const STAT={draft:'טיוטה',sent:'ממתינה',approved:'אושרה'};
const fresh=()=>({view:'kind',kind:'',ai:'',biz:{name:'',phone:'',vat:true,about:'',email:'',logo:'',sign:'',stamp:''},share:{image:false,pdf:false,link:true},look:null,chat:{},how:'',kp:'gemini',use:null,events:[],gcal:null,gs:null,cm:'',cd:'',ev:null,ask:null,fu:null,menu:0,rem:0,sure:0,sel:null,trash:null,pt:'',pc:'',pick:'',prices:[],quotes:[],cur:null,next:101,step:1,f:'',at:0,text:'',paste:'',err:'',note:''});
let S=fresh();
const LOCAL='pro-ui';
const save=()=>{if(CLIENT)return;store.save(S);if(['wait','login'].includes(S.view))return;try{const{view,step,cur,text,paste,wait,aw}=S;localStorage.setItem(LOCAL,JSON.stringify({view,step,cur,text,paste,wait,aw}))}catch{}};
const cur=()=>S.quotes.find(q=>q.id===S.cur);
const isGen=q=>q.mode==='general',sumOf=q=>q.items.reduce((a,i)=>a+(+i.qty||0)*(+i.price||0),0);
// בהצעה כללית: עד שמקלידים ידנית, התיאור והמחיר מחושבים מהעבודות
const genText=q=>q.gen??scope(q),genNet=q=>q.gnet!==undefined?+q.gnet||0:q.items.every(i=>+i.price>0)?sumOf(q):0;
const total=q=>{const net=q.sealed?+q.net||0:isGen(q)?genNet(q):sumOf(q),vat=q.vat?Math.round(net*18)/100:0;return{net,vat,all:net+vat}};
// מה הלקוח רואה: מפורטת, כללית או לפי בחירה. מה שמוסתר לא עובר ללקוח בכלל
const PARTS={intro:'פתיחה',items:'רשימת העבודות',desc:'פירוט לכל עבודה',qty:'כמויות',price:'מחיר לכל עבודה',plan:'מהלך העבודה',excl:'מה לא כלול',notes:'הערות'};
const FULL=Object.fromEntries(Object.keys(PARTS).map(k=>[k,true])),GENERAL={...FULL,items:false,desc:false,qty:false,price:false};
const showOf=q=>q.mode==='general'?GENERAL:q.mode==='custom'?{...FULL,...q.show}:FULL;
// חתימה וחותמת של העסק. ברגע השליחה הן ננעלות בהצעה, ושינוי בהגדרות לא נוגע בהצעות שיצאו
const MARKS={sign:'חתימה',stamp:'חותמת'},NOMARK={sign:'',stamp:''};
const marksOf=q=>q.status==='draft'?{sign:q.sgn&&S.biz.sign||'',stamp:q.stm&&S.biz.stamp||''}:q.marks||NOMARK;
const seal=q=>{if(q.sealed)return q;const s=showOf(q),o={...q,sealed:true,net:total(q).net,list:s.items,marks:marksOf(q)};for(const k of['intro','plan','excl','notes'])if(!s[k])o[k]='';
 o.gen=s.items?'':isGen(q)?genText(q):scope(q);o.items=!s.items?[]:q.items.map(i=>({name:i.name||'',unit:i.unit||'',qty:s.items&&s.qty?+i.qty||0:null,price:s.items&&s.qty&&s.price?+i.price||0:null,sum:s.items&&s.price?(+i.qty||0)*(+i.price||0):null,desc:s.items&&s.desc?i.desc||'':''}));return o};
const lineOf=i=>i.sum!==undefined?i:{...i,sum:(+i.qty||0)*(+i.price||0)};
const amount=i=>i.sum==null?'':i.sum>0?nis(i.sum):'חסר מחיר';
const small=i=>i.qty==null?'':`${i.qty} ${i.unit}${i.price==null?'':` × ${nis(i.price)}`}`;
const scope=q=>{const n=q.items.map(i=>i.name).filter(Boolean);return n.length?`העבודה כוללת: ${n.join(', ')}.`:''};
const no=q=>q.demo?'לדוגמה':q.no??q.id;
const nextNo=()=>{const used=S.quotes.filter(q=>!q.demo).map(no);let n=+S.no>0?+S.no:Math.max(S.next,...used.map(x=>x+1));while(used.includes(n))n++;return n};
const titleOf=q=>(q.title||'').trim()||'הצעת מחיר '+no(q);
const CUT='<!--cut-->',TINTS=['#bfe8dc','#ffd98a','#f7bfa5','#bbd6f2'];
const hd=(t,to,l,x='')=>`<div class="hd">${to?`<button class="back" data-go="${to}" aria-label="חזרה: ${l}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`:''}<h1>${t}</h1>${x}</div>`;
const err=()=>S.err?`<p class="bad" role="alert">${S.err}</p>`:'';
const LIMIT=30,HOWS={copy:['העתקה והדבקה','מול Claude, ChatGPT או Gemini שכבר יש לך. בלי עלות נוספת.'],gem:['Gemini מובנה','לוחצים והנוסח מגיע לחלון בתוך האתר. בלי להגדיר כלום.'],key:['טוקן אישי','אותו חלון, על חשבון ה-API שלך. מתאים לשימוש רב.'],none:['בלי AI','כותבים לבד.']};
const month=()=>ymd().slice(0,7),used=()=>S.use?.m===month()?S.use.n:0;
const picks=()=>`<div class="hows">${Object.entries(HOWS).map(([k,[t,d]])=>`<button class="pick" data-how="${k}" aria-pressed="${how()===k}"><b>${t}</b><span class="s">${d}</span></button>`).join('')}</div>${how()==='copy'?`<p><b>איזה עוזר?</b></p><div class="three">${Object.entries(AIS).map(([k,a])=>`<button class="pick" data-ai="${k}" aria-pressed="${S.ai===k}"><b>${a[0]}</b></button>`).join('')}</div>`:how()==='gem'?`<p class="s">נשארו ${Math.max(0,LIMIT-used())} ניסוחים מתוך ${LIMIT} החודש. הטקסט נשלח ל-Google, והיא עשויה להשתמש בו לשיפור המוצרים שלה. לא לכתוב בו פרטים אישיים של לקוחות.</p>`:how()==='key'?keyBox():''}`;
// טוקן אישי: איפה מוציאים ואיך
const GUIDE={
 gemini:['https://aistudio.google.com/apikey','aistudio.google.com',['נכנסים עם חשבון Google ומאשרים את התנאים, אם מתבקשים.','לוחצים Create API key. אם מבקשים, בוחרים פרויקט או יוצרים חדש.','מעתיקים את המפתח.'],'יש מסלול חינמי עם מגבלת שימוש. במסלול הזה Google עשויה להשתמש בטקסט לשיפור המוצרים שלה.'],
 claude:['https://platform.claude.com/keys/api-keys','platform.claude.com',['נכנסים או נרשמים. החשבון הזה נפרד מהמנוי ב-Claude.','מוסיפים יתרה בעמוד Billing. השימוש יורד ממנה.','לוחצים Create key. אם שואלים איפה ישתמשו בו, בוחרים Somewhere else.','נותנים שם, למשל Maestro. ב-Scope בוחרים סביבת עבודה ולא Organization.','מעתיקים את המפתח מיד. הוא מוצג רק פעם אחת.'],'תשלום לפי שימוש, בנפרד מהמנוי. במנויי Max, Ultra ו-Team יש זיכוי חודשי.'],
 openai:['https://platform.openai.com/api-keys','platform.openai.com',['נכנסים או נרשמים. החיוב נפרד מהמנוי ב-ChatGPT.','מוסיפים אמצעי תשלום או יתרה בעמוד Billing.','לוחצים Create new secret key ונותנים שם, למשל Maestro.','מעתיקים את המפתח מיד. הוא מוצג רק פעם אחת.'],'תשלום לפי שימוש, בנפרד מהמנוי.']};
const keyBox=()=>{const p=S.kp,n=AI.PROVIDERS[p].name,k=AI.getKey(p),[url,site,l,cost]=GUIDE[p],w=S.kw||{};
 return`<section class="look"><p><b>של מי הטוקן?</b></p><div class="three">${Object.entries(AI.PROVIDERS).map(([k,x])=>`<button class="pick" data-kp="${k}" aria-pressed="${p===k}"><b>${x.name}</b></button>`).join('')}</div>${k?`<p>טוקן של ${n} שמור במכשיר הזה, ומסתיים ב-<span dir="ltr">${esc(k.slice(-4))}</span>.</p><div class="row"><button class="text" data-do="keytest" ${w.busy?'disabled':''}>לבדוק שוב</button><button class="text" data-do="keydel">להסיר</button></div>`
 :`<p><b>איך מוציאים טוקן?</b></p><ol class="steps2"><li>פותחים את <a href="${url}" target="_blank" rel="noopener">${site}</a>.</li>${l.map(x=>`<li>${x}</li>`).join('')}<li>חוזרים לכאן, מדביקים ולוחצים "לשמור ולבדוק".</li></ol><p class="s">${cost}</p><label>הטוקן<input id="ai-key" type="password" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="להדביק כאן"></label><button class="go" data-do="keysave" ${w.busy?'disabled':''}>${w.busy?'בודק':'לשמור ולבדוק'}</button>`}${w.ok?`<p role="status">${w.ok}</p>`:''}${w.err?`<p class="bad" role="alert">${w.err}</p>`:''}<p class="s">הטוקן נשמר רק במכשיר הזה, ונמחק ביציאה מהחשבון. הוא לא נכנס לגיבוי, ונשלח רק ל-${n}. הוא כמו סיסמה: מי שמחזיק בו משתמש על חשבונך. כדאי לקבוע תקרת הוצאה אצל הספק.</p></section>`};
// --- "לנסח" ליד כל שדה: חלון צף עם הנוסח, ומשם לשדה ---
const FIELDS={quote:['ההצעה'],about:['על העסק'],
 gen:['תיאור העבודה','תיאור כללי של כל העבודה, ב-3 עד 6 משפטים: מה עושים, באיזה סדר, ומה הלקוח מקבל בסוף. בלי חלוקה לסעיפים ובלי מחירים'],
 desc:['פירוט העבודה','פירוט של עבודה אחת בלבד, ב-3 עד 5 משפטים: הכנה, שלבי הביצוע, סוג החומרים, גימור ומה הלקוח מקבל'],
 intro:['פתיחה ללקוח','פתיחה של 2 עד 4 משפטים אל הלקוח, על הצורך שלו ועל הפתרון. בלי שם ובלי מחירים'],
 plan:['מהלך העבודה','סדר השלבים מההתחלה עד המסירה, כל שלב בשורה. בלי מספר ימים אם לא נכתב'],
 excl:['מה לא כלול','רשימה קצרה של מה שלא כלול בעבודות האלה, מופרדת בפסיקים'],
 notes:['הערות','2 עד 4 הערות קצרות: מה צריך מהלקוח לפני שמתחילים, ומה עלול לשנות את המחיר']};
const getF=(f,i)=>{const q=cur();return f==='about'?S.biz.about:f==='desc'?q.items[i]?.desc||'':f==='gen'?genText(q):q[f]||''};
const context=q=>[S.text.trim(),isGen(q)?genText(q):q.items.filter(i=>i.name).map(i=>`${i.name}, ${i.qty} ${i.unit}${i.desc?': '+i.desc:''}`).join('\n')].filter(Boolean).join('\n');
const fieldPrompt=(f,i)=>{const q=cur(),it=q.items[i],now=getF(f,i).trim();return`אתה עוזר לבעל מקצוע ותיק בתחום ${kind().name} לנסח הצעת מחיר ללקוח.

העבודות בהצעה:
${context(q)}
${f==='desc'?`\nהעבודה לפירוט: ${it.name}\n`:''}${now?`\nמה שכבר כתוב, ואותו צריך לשפר ולהשלים:\n${now}\n`:''}
מה לכתוב: ${FIELDS[f][1]}.

כללים:
- עברית פשוטה וברורה, במונחים של ${kind().terms}.
- אל תמציא: מחיר, מותג, תקן, אחריות, ניסיון או מספר ימים.
- בלי משפטים כלליים כמו "שירות מקצועי ואיכותי".

החזר רק את הטקסט עצמו, בלי כותרת, בלי הסבר ובלי עיצוב.`};
const bare=t=>{const m=t.match(/```[^\n]*\n([\s\S]*?)```/);return(m?m[1]:t).replace(/\*\*/g,'').replace(/^\s*["“”]+|["“”]+\s*$/g,'').trim().slice(0,5000)};
const fld=(f,i,html)=>!inner()?html:`<div class="fld"><button class="wand" data-ask="${f}" ${i===''?'':`data-n="${i}"`} aria-label="לנסח: ${FIELDS[f][0]}"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 14l.9 2.600 2.600.9-2.600.9L19 21l-.9-2.600-2.600-.9 2.600-.9z"/></svg>לנסח</button>${html}${S.fu?.f===f&&S.fu.i===i?`<div class="row"><p class="s" role="status">הנוסח נכנס. כדאי לקרוא.</p><button class="text" data-do="unfill">ביטול</button></div>`:''}</div>`;
async function ask(change){const a=S.ask;a.err='';a.busy=true;a.out='';a.ctl=new AbortController;draw();
 const msgs=change?[...a.msgs,{role:'user',text:`לשנות בנוסח האחרון: ${change}\nלהחזיר את הנוסח המלא מחדש, באותו מבנה ובאותם כללים.`}]:a.msgs.slice(0,1);
 try{const t=await AI.run(how(),S.kp,msgs,a.ctl.signal);if(S.ask!==a)return;if(how()==='gem')S.use={m:month(),n:used()+1};a.out=a.f==='quote'?t:bare(t);a.msgs=[...msgs,{role:'ai',text:t}];
  if(a.f==='quote'&&!read(t).items.length){a.out='';a.err='התשובה הגיעה במבנה לא צפוי. אפשר לנסות שוב.'}
 }catch(e){if(S.ask!==a)return;a.err=AI.WHY[e.code]||AI.WHY.bad;a.key=e.code==='key'||e.code==='off'}
 a.busy=false;draw()}
function openAsk(f,i){S.menu=0;S.fu=null;const a=S.ask={f,i,msgs:[],out:'',err:''},no=(m,k)=>{a.err=m;a.stop=true;a.key=k;draw()};
 if(how()==='key'&&!AI.getKey(S.kp))return no('עוד לא נשמר טוקן במכשיר הזה.',1);
 if(how()==='gem'&&used()>=LIMIT)return no(`נגמרו ${LIMIT} הניסוחים של החודש. אפשר לעבור להעתקה והדבקה, או לטוקן אישי.`,1);
 if(f==='about'&&S.biz.about.trim().length<3)return no('קודם לכתוב בשדה כמה מילים על העסק.');
 if(f==='quote'&&S.text.trim().length<3)return no('קודם לכתוב מה צריך לעשות.');
 if(f==='desc'&&!cur().items[i].name.trim())return no('קודם לכתוב את שם העבודה.');
 if(!['about','quote'].includes(f)&&!context(cur()))return no('קודם לכתוב מה כוללת העבודה, כדי שיהיה על מה לנסח.');
 a.msgs=[{role:'user',text:f==='quote'?prompt():f==='about'?aboutPrompt():fieldPrompt(f,i)}];ask()}
const askOut=a=>{if(a.f!=='quote')return`<p class="pre">${esc(a.out)}</p>`;const r=read(a.out);
 return`${r.intro?`<p class="pre">${esc(r.intro)}</p>`:''}${r.items.map(i=>`<div class="line"><b>${esc(i.name)}</b><b>${+i.price>0?nis(i.qty*i.price):'חסר מחיר'}</b><span class="s">${esc(i.qty)} ${esc(i.unit)}</span>${i.desc?`<p class="d">${esc(i.desc)}</p>`:''}</div>`).join('')}${[['מהלך העבודה',r.plan],['לא כלול',r.excl],['הערות',r.notes]].map(([t,v])=>v?`<div><b>${t}</b><p class="pre">${esc(v)}</p></div>`:'').join('')}`};
const askSheet=a=>`<div class="over"><button class="scrim" data-do="askx" aria-label="סגירה"></button><section class="pop" role="dialog" aria-modal="true" aria-label="לנסח: ${FIELDS[a.f][0]}"><div class="row"><h2>${FIELDS[a.f][0]}</h2><button class="text" data-do="askx">סגירה</button></div>${a.busy?`<div class="think" role="status"><i></i><i></i><i></i><span>${how()==='gem'?'Gemini':AI.PROVIDERS[S.kp].name} מנסח</span></div>`:''}${a.err?`<p class="bad" role="alert">${a.err}</p>${a.key?'<button class="alt" data-go="settings">להגדרות</button>':a.stop?'':'<button class="alt" data-do="askagain">לנסות שוב</button>'}`:''}${a.out?`<div class="draft">${askOut(a)}</div><button class="go" data-do="askin">להכניס${a.f==='quote'?' להצעה':''}</button><label>מה לשנות?<input id="ask-c" placeholder="למשל: קצר יותר" enterkeyhint="send"></label><button class="alt" data-do="askmore">לנסח מחדש</button><p class="s">כדאי לקרוא לפני שמכניסים. מה שכתוב בהצעה מחייב אותך.</p>`:''}</section></div>`;

// הבקשה שמועתקת לעוזר. בלי שם הלקוח ובלי הכתובת.
const TAIL='כתוב עכשיו את ההצעה המלאה.';
const prompt=()=>`${again()}אתה כותב הצעות מחיר עבור בעל מקצוע ותיק בתחום ${kind().name}. כתוב הצעה מלאה ומשכנעת, שהלקוח יבין ממנה בדיוק מה הוא מקבל.

מה צריך לעשות:
${S.text.trim()}
${(S.biz.about||'').trim()?`
על העסק שלי:
${S.biz.about.trim()}
`:''}
המחירון שלי, לפני מע"מ:
${S.prices.filter(p=>p.name&&+p.price>0).map(p=>`${p.name}: ${p.price} ₪ ל${p.unit}`).join('\n')||'אין מחירון. השתמש רק במחירים שכתבתי למעלה.'}

איך לכתוב:
- לכל עבודה כתוב פירוט של 3 עד 5 משפטים: הכנה והגנה על הסביבה, שלבי הביצוע, סוג החומרים, גימור, ומה הלקוח מקבל בסוף.
- השתמש במונחים של ${kind().terms}, והסבר מונח שלקוח לא מכיר.
- התייחס לפרטים שכתבתי. בלי משפטים שמתאימים לכל עבודה, כמו "שירות מקצועי ואיכותי".
- אל תמציא: מחיר, מותג, תקן, אחריות, ניסיון או מספר ימים. אם מחיר חסר, כתוב ?
- פצל עבודה גדולה לכמה שורות רק אם יש לכל חלק מחיר.

החזר הכול בתוך בלוק קוד אחד, במבנה הזה:
פתיחה: 2 עד 4 משפטים אל הלקוח, על הצורך שלו ועל הפתרון. בלי שם.
שם העבודה | כמות | יחידה | מחיר ליחידה | פירוט
מהלך העבודה: סדר השלבים מההתחלה עד המסירה.
לא כלול: מה לא נכלל, מופרד בפסיקים.
הערות: מה צריך מהלקוח לפני שמתחילים, ומה עלול לשנות את המחיר.

${TAIL}`;
// קריאת התשובה: שורות עם |, טבלה שהועתקה עם טאבים, תא בכל שורה, "כמות: 2", או רשימה חופשית
const num=s=>{const m=String(s??'').match(/\d[\d,]*(\.\d+)?/);return m?+m[0].replace(/,/g,''):0};
const HEADS=[['desc',/^(ה)?פירוט|^מה כולל|^(מה )?כלול$|^details?$/i],['total',/סה"כ|סך|כולל|total/i],['price',/^(ה)?מחיר|^עלות|price/i],['qty',/^(ה)?כמות|qty|quantity/i],['unit',/^(סוג )?(ה)?יחיד(ה|ת)|^יח['׳.]*$|^unit$/i],['name',/^(שם )?(ה)?(עבודה|פריט|שירות|סעיף)$|^(שם|תיאור)( .*)?$|^item$|description/i],['no',/^#$|^מס['׳.]*$|^מספר$/]];
const head=c=>{c=c.replace(/[:：]\s*$/,'').trim();return c.length<28&&!/\d/.test(c)?HEADS.find(h=>h[1].test(c))?.[0]:undefined};
const UNIT='מ"ר|מ"א|מטר(?:ים)?(?: רבוע| אורך)?|יח(?:ידות|ידה|[\'׳])?|נק(?:ודות|ודה|[\'׳])|שעות|שעה|ימים|יום|קומפלט|פריט(?:ים)?|קוב';
const isUnit=c=>new RegExp(`^(?:${UNIT}|יח)$`).test(c),isNum=c=>/^[₪\s]*\d[\d,.]*\s*(₪|ש"ח|שקל(ים)?)?(\s*(ל|\/).*)?$/.test(c),none=c=>/^(\?+|-+|–|—|לא (צוין|ידוע)|חסר.*|להשלמה.*)?$/.test(c);
const clean=t=>t.replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g,'').replace(/[\u00a0\u202f]/g,' ').replace(/[״”“„]|''/g,'"').replace(/[│¦｜]/g,'|').replace(/\*\*|__|`+/g,'').replace(/\r/g,'');
function read(raw){
 let t=clean(raw);
 const tail=TAIL;if(t.includes('המחירון שלי, לפני מע"מ')&&t.includes(tail)){t=t.slice(t.lastIndexOf(tail)+tail.length);if(!t.trim())return{items:[],excl:'',own:true}}
 const sec={intro:[],plan:[],excl:[],notes:[]};let on='';
 const items=[];
 const add=o=>{const name=(o.name||'').replace(/^\s*(?:[-*•–]|\d+[.)])\s+/,'').replace(/[\s:,\-–(]+$/,'').trim();if(!/[א-תa-z]{2}/i.test(name)||head(name)||/^(סה"כ|סך |מע"מ|הנחה)/.test(name))return;
  const qty=num(o.qty)||1;let price=num(o.price)||(num(o.total)?Math.round(num(o.total)/qty*100)/100:0);
  const p=S.prices.find(p=>p.name&&+p.price>0&&name.includes(p.name)),fill=!price&&p;if(fill)price=+p.price||0;
  const known=S.prices.some(p=>+p.price===price)||(clean(S.text).match(/\d[\d,]*(\.\d+)?/g)||[]).some(n=>num(n)===price);
  let unit=(o.unit||(String(o.qty||'').match(new RegExp(`\\d\\s*(${UNIT})(?![א-ת])`))||[])[1]||'').trim();if(!unit||/^יח/.test(unit))unit=fill?p.unit:'יח׳';items.push({name,qty,unit,price,desc:(o.desc||'').trim(),check:price>0&&!known})};
 const row=(c,cols)=>{const o={};if(cols){c.forEach((x,i)=>{const k=cols[i]==='name'&&'name' in o?'desc':cols[i];if(k&&!(k in o))o[k]=x});return add(o)}
  if(c.length>3&&/^\d+[.)]?$/.test(c[0])&&!isNum(c[1]))c=c.slice(1);
  const rest=[...c],k=rest.findIndex(x=>/[א-תa-z]{2}/i.test(x)&&!isUnit(x)&&!isNum(x));if(k<0)return;o.name=rest.splice(k,1)[0];
  const w=rest.findIndex((x,i)=>/[א-ת]{2}/.test(x)&&!isNum(x)&&!isUnit(x)&&!none(x)&&(x.length>14&&/\s/.test(x)||i===rest.length-1&&i>2));if(w>=0)o.desc=rest.splice(w).join(' ');
  const u=rest.findIndex(x=>isUnit(x));if(u>=0)o.unit=rest.splice(u,1)[0];
  const n=rest.filter(x=>isNum(x)||none(x)||/\d/.test(x));if(!n.length)return;
  if(n.length===1){/₪|ש"ח/.test(n[0])||num(n[0])>=100?o.price=n[0]:o.qty=n[0]}else{o.qty=n[0];o.price=n[1]}
  const q=(o.qty||'').match(new RegExp(`\\d\\s*(${UNIT})`));if(q&&!o.unit)o.unit=q[1];add(o)};
 const free=l=>{if(/^(סה"כ|סך|מע"מ|לפני מע|תוקף|תנאי|הערה|הערות|לתשלום|מקדמה)/.test(l))return false;
  const cash=/₪\s*\d|\d\s*(₪|ש"ח|שקל)/.test(l);if(!cash&&!/[×✕]|(:|\s[-–—])\s*\?\s*$/.test(l)&&!new RegExp(`\\d\\s*(${UNIT})(?![א-ת])`).test(l))return false;
  const o={};let r=l;const tot=r.match(/(?:סה"כ|סך הכ[ו]?ל|=)\s*:?\s*₪?\s*(\d[\d,.]*)\s*(?:₪|ש"ח)?/);if(tot){o.total=tot[1];r=r.replace(tot[0],' ')}
  const lead=r.match(/^(\d+)\s+([א-ת].*)$/);if(lead&&!isUnit(lead[2].split(' ')[0])){o.qty=lead[1];r=lead[2]}
  const m=r.match(/^(.*?)(?=\s*[:×✕(]|\s[-–—]\s|,\s|\s*₪?\d|\s*\?)/);o.name=m?m[1]:r;r=r.slice(o.name.length);
  o.name=o.name.replace(/\s(ב|של|כ)-?$/,'');
  const c=r.match(/₪\s*(\d[\d,.]*)|(\d[\d,.]*)\s*(?:₪|ש"ח|שקל)/);if(c){o.price=c[1]||c[2];r=r.replace(c[0],' ')}
  const q=r.match(new RegExp(`(\\d[\\d,.]*)\\s*(${UNIT})(?![א-ת])`));if(q){o.qty=q[1];o.unit=q[2];r=r.replace(q[0],' ')}
  const left=r.match(/\d[\d,.]*/g)||[];if(!o.qty&&left.length)o.qty=left.shift();if(!o.price&&left.length)o.price=left.shift();
  const n=items.length;add(o);if(items.length>n)items[n].loose=true;return items.length>n};
 const L=t.split('\n').map(l=>l.trim());let cols=null,kv=null,title='',last=false;
 const flush=()=>{if(kv&&(kv.qty||kv.price||kv.total))add(kv);kv=null};
 // תא בכל שורה: כותרות ברצף ואחריהן התאים
 const F=L.filter(l=>l&&!/^```/.test(l)),h0=F.findIndex((l,i)=>head(l)==='name'&&['qty','unit','price'].includes(head(F[i+1]||'')));
 if(h0>=0&&!/[|\t]/.test(F[h0])){const cs=[];let i=h0;while(i<F.length&&head(F[i]))cs.push(head(F[i++]));if(cs.length>=3)for(;i+cs.length<=F.length&&!/^לא (כלול|כולל)/.test(F[i]);i+=cs.length)row(F.slice(i,i+cs.length),cs)}
 const stacked=items.length>0;
 for(const [n,l0] of L.entries()){
  const l=l0.replace(/^#+\s*/,'');if(!l||/^```/.test(l)){last=false;continue}
  const x=l.match(/^[\s|•*\-–\d.)]*(לא (?:כלול|כולל)(?: בהצעה| במחיר)?|פתיחה|הקדמה|מהלך העבודה|שלבי העבודה|לוח זמנים|הערות(?: ותנאים)?|תנאים)\s*(?:[:：|–-]\s*(.*))?$/);
  if(x){flush();on=/^לא/.test(x[1])?'excl':/^(פת|הק)/.test(x[1])?'intro':/^(מה|של|לו)/.test(x[1])?'plan':'notes';const v=(x[2]||'').replace(/\|/g,' ').trim();if(v)sec[on].push(v);continue}
  const table=/[|\t]/.test(l),key0=head((l.match(/^([^:]{2,24}):/)||[])[1]||'');
  if(on&&!table&&!key0&&!(sec[on].length&&L[n-1]===''&&!/^\s*([-*•–]|\d+[.)])\s/.test(l))){sec[on].push(l.replace(/^[-*•–]\s*/,''));continue}
  on='';
  if(stacked)continue;
  if(/[|\t]/.test(l)){flush();const c=l.replace(/^[\s\-*•]*\||\|\s*$/g,'').split(/\||\t+/).map(v=>v.trim());if(c.every(v=>/^[:\-\s]*$/.test(v)))continue;
   const hs=c.map(head);if(hs.filter(Boolean).length>=2){cols=hs.includes('name')?hs:null;continue}if(c.length>=2){const z=items.length;row(c,cols&&cols.length===c.length?cols:null);last=items.length>z}continue}
  const b=l.replace(/^(?:[-*•–]|\d+[.)])\s+/,''),k=b.match(/^([^:]{2,24}):\s*(.*)$/),key=k&&head(k[1]);
  if(key&&key!=='no'){if(key==='name'){flush();kv={name:k[2]}}else{if(!kv||key in kv){flush();kv={name:title}}kv[key]=k[2]}continue}
  if(last&&/^[-*•–]\s/.test(l)&&!/₪|ש"ח/.test(l)){const i=items[items.length-1];i.desc=[i.desc,b].filter(Boolean).join('\n');continue}
  if(free(b)){title='';last=true;continue}
  flush();title=b.replace(/:$/,'')}
 flush();const firm=items.filter(i=>!i.loose),out=firm.length?firm:items;out.forEach(i=>delete i.loose);return{items:out,excl:sec.excl.join(', '),intro:sec.intro.join('\n'),plan:sec.plan.join('\n'),notes:sec.notes.join('\n')}}
const canRead=()=>{try{return!!navigator.clipboard?.readText&&(document.featurePolicy?document.featurePolicy.allowsFeature('clipboard-read'):window===top)}catch{return false}};

const logo=(c='')=>S.biz.logo?`<img class="logo ${c}" src="${esc(S.biz.logo)}" alt="הלוגו של ${esc(S.biz.name)}">`:'';
const stages=q=>{const all=total(q).all,p=(q.pay||'').split(',').map(x=>x.trim().match(/^(\d+)%\s*(.+)$/));if(p.length<2||p.some(x=>!x)||p.reduce((a,x)=>a+ +x[1],0)!==100)return[[q.pay,'']];
 let left=all;return p.map((x,i)=>{const v=i===p.length-1?left:Math.round(all*x[1])/100;left=Math.round((left-v)*100)/100;return[`${x[1]}% ${x[2]}`,nis(v)]})};
const paper=q0=>{const q=seal(q0),t=total(q),flat=q.list===false;return`<section class="paper"><div class="row"><div class="row" style="justify-content:start">${logo()}<h2>${esc(S.biz.name)}</h2></div><span class="s">הצעה ${no(q)}</span></div>${(q.title||'').trim()?`<h2 class="qt">${esc(q.title)}</h2>`:''}<p>לכבוד ${esc(q.client||'הלקוח')}${q.place?`, ${esc(q.place)}`:''}</p>${q.intro?`<p class="pre">${esc(q.intro)}</p>`:''}
${flat?`<p class="pre">${esc(q.gen||scope(q))}</p>`:q.items.map(lineOf).map(i=>`<div class="line"><b>${esc(i.name)}</b><b>${amount(i)}</b>${small(i)?`<span class="s">${esc(small(i))}</span>`:''}${i.desc?`<p class="d">${esc(i.desc)}</p>`:''}</div>`).join('')}
<div class="tot">${q.vat?`<span class="s">לפני מע"מ</span><span class="s">${nis(t.net)}</span><span class="s">מע"מ 18%</span><span class="s">${nis(t.vat)}</span>`:''}<strong>לתשלום</strong><strong>${nis(t.all)}</strong></div>
<div><b>תשלום</b>${stages(q).map(([a,b])=>`<p class="row"><span>${esc(a)}</span><span>${b}</span></p>`).join('')}</div>
${[['מהלך העבודה',q.plan],['לא כלול',q.excl],['הערות',q.notes]].map(([t,v])=>v?`<div><b>${t}</b><p class="pre">${esc(v)}</p></div>`:'').join('')}<p class="s">בתוקף עד ${day(q.at+14*864e5)}${S.biz.phone?`. טלפון ${esc(S.biz.phone)}`:''}</p>
${q.marks?.sign||q.marks?.stamp?`<div class="marks"><b>מטעם ${esc(S.biz.name)}</b><div>${Object.entries(MARKS).map(([k,t])=>isImg(q.marks[k])?`<img src="${esc(q.marks[k])}" alt="${t} של העסק">`:'').join('')}</div></div>`:''}
${q.status==='approved'?`<div class="signed"><b>אושר ונחתם</b><p>${esc(q.by)}, ${new Date(q.byAt).toLocaleString('he-IL',{dateStyle:'short',timeStyle:'short'})}</p>${q.sig?`<img src="${esc(q.sig)}" alt="חתימת הלקוח">`:''}${q.idname?`<p class="s">צורף מסמך מזהה</p>`:''}</div>`:''}</section>`};
const link=q=>`${location.origin}/h/${q.token||''}`;
const message=(q,withLink=S.share.link)=>(withLink=withLink&&!(off(q)&&q.status==='approved'),`שלום ${q.client}, ${q.status==='approved'?'מצורפת ההצעה החתומה':'מצורפת הצעת מחיר'}${(q.title||'').trim()?` (${q.title.trim()})`:''} מ${S.biz.name} על סך ${nis(total(q).all)}.${withLink?` ${q.status==='approved'?'לצפייה':'לצפייה ולחתימה'}: ${link(q)}`:''}`);
const intl=p=>{const d=String(p||'').replace(/\D/g,'');return d.startsWith('0')?'972'+d.slice(1):d};
const waUrl=q=>`https://wa.me/${intl(q.phone)}?text=${encodeURIComponent(message(q))}`;
const missing=q=>!q.client.trim()?['חסר שם הלקוח.',1]:bad(q)?[bad(q),2]:null;
// הצעת דוגמה שעוד לא שותפה: אין לה קישור פעיל
const off=q=>q.demo&&!q.live;
const markSent=q=>{if(off(q)&&q.status==='sent'){q.live=true;store.publish(seal(q),S.biz).then(()=>store.flush(),()=>{q.live=false;draw()});return store.save(S)}
 if(q.status!=='draft')return;q.marks=marksOf(q);q.status='sent';if(q.demo)q.live=true;q.at=Date.now();q.openedAt=null;q.token||=store.newToken();store.publish(seal(q),S.biz).then(()=>store.flush(),()=>{q.status='draft';draw()});store.save(S)};
const mails=q=>q.status==='sent'?`<p class="s">${q.openedAt?`הלקוח פתח את ההצעה ב-${new Date(q.openedAt).toLocaleString('he-IL',{dateStyle:'short',timeStyle:'short'})}`:'הלקוח עוד לא פתח את הקישור.'}</p>`:'';
const ymd=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const due=q=>q.remind&&q.remind<=ymd();
const remText=q=>q.remind===ymd()?'תזכורת להיום':q.remind<ymd()?'תזכורת שעברה':q.remind===ymd(1)?'תזכורת למחר':'תזכורת ל-'+q.remind.split('-').reverse().map(Number).join('.');
const nudge=q=>`https://wa.me/${intl(q.phone)}?text=${encodeURIComponent(`שלום ${q.client}, רציתי לבדוק אם הספקת לעבור על הצעת המחיר ששלחתי, על סך ${nis(total(q).all)}. אשמח לענות על כל שאלה.${S.share.link?' '+link(q):''}`)}`;
const acts=q=>S.rem===q.id?`<div class="acts"><p><b>מתי להזכיר לך?</b></p>${[['מחר',1],['בעוד 3 ימים',3],['בעוד שבוע',7]].map(([t,n])=>`<button data-remind="${ymd(n)}">${t}</button>`).join('')}<label>תאריך אחר<input type="date" id="r-date" min="${ymd()}" value="${q.remind||''}"></label>${q.remind?'<button data-remind="">להסיר תזכורת</button>':''}<button data-act="back">חזרה</button></div>`
:`<div class="acts">${q.status==='approved'?'<button data-act="open">צפייה</button>':'<button data-act="edit">עריכה</button>'}${q.status==='draft'?'':'<button data-act="open">שיתוף ו-PDF</button>'}${q.status==='sent'&&!off(q)?`<a href="${esc(nudge(q))}" target="_blank" rel="noopener">תזכורת ללקוח בוואטסאפ</a>`:''}<button data-act="remind">${q.remind?'שינוי התזכורת שלי':'תזכורת לי להמשך'}</button><button data-act="more">הצעה נוספת ללקוח</button><button data-act="copy">שכפול ללקוח אחר</button>${q.phone?`<a href="tel:${esc(q.phone.replace(/[^\d+]/g,''))}">להתקשר <span dir="ltr">${esc(q.phone)}</span></a>`:''}<button data-act="select">בחירת כמה הצעות</button><button data-act="del" class="del">${S.sure===q.id?'ההצעה חתומה. למחוק בכל זאת?':'מחיקה'}</button></div>`;
const hello=()=>{const h=new Date().getHours();return h<5?'לילה טוב':h<12?'בוקר טוב':h<17?'צהריים טובים':h<21?'ערב טוב':'לילה טוב'};
const round=n=>'₪'+Math.round(n).toLocaleString('he-IL');
// הצעד הבא: דבר אחד שכדאי לעשות עכשיו
const next=()=>{const days=q=>Math.floor((Date.now()-q.at)/864e5),who=q=>esc(q.client||'לקוח בלי שם'),open=(q,t)=>`<button class="nx" data-open="${q.id}">${t}</button>`,Q=[...S.quotes].sort((a,b)=>a.at-b.at),find=f=>Q.find(f);let q;
 if(q=find(due))return[`הגיע הזמן לחזור ל${who(q)}`,open(q,'לפתוח')];
 if(q=find(q=>q.status==='sent'&&days(q)>=2)){const d=days(q),left=14-d;return[left<=0?`ההצעה ל${who(q)} כבר לא בתוקף`:left<=3?`ההצעה ל${who(q)} עומדת לפוג`:`אין תשובה מ${who(q)} כבר ${d===2?'יומיים':d+' ימים'}`,q.phone&&left>0?`<a class="nx" href="${esc(nudge(q))}" target="_blank" rel="noopener">להזכיר</a>`:open(q,'לפתוח')]}
 if(q=find(q=>q.status==='draft'&&!missing(q)))return[`ההצעה ל${who(q)} מוכנה לשליחה`,open(q,'להמשיך')];
 if(q=find(q=>q.status==='draft'))return[`ההצעה ל${who(q)} מחכה להשלמה`,open(q,'להשלים')];
 if(q=find(q=>q.status==='sent'))return[`ההצעה אצל ${who(q)}. ממתינים לתשובה`,open(q,'לפתוח')];
 return[S.quotes.length?'הכול מטופל. זמן טוב להצעה חדשה':'ההצעה הראשונה תדליק כאן חלון','']};
// הבניין: כל הצעה היא חלון. חתומה מוארת, ממתינה מוארת חצי, טיוטה כבויה
const tower=()=>{const q=[...S.quotes].sort((a,b)=>a.id-b.id).slice(-12),n=Math.max(2,Math.ceil(q.length/3)),fh=30,top=158-n*fh-8,c=k=>q.filter(x=>x.status===k).length;
 const win=(i)=>{const x=57+(i%3)*27,y=158-(Math.floor(i/3)+1)*fh+5,k=q[i]?.status;return`<rect x="${x}" y="${y}" width="17" height="19" rx="2.500" fill="${k==='approved'?'#ffc46b':'#10363b'}" ${k?'':'opacity=".35"'}/>${k==='approved'?`<path d="M${x+8.5} ${y}v19M${x} ${y+9}h17" stroke="#e09a35" stroke-width="1.500"/>`:k==='sent'?`<rect x="${x}" y="${y+10}" width="17" height="9" rx="2" fill="#ffc46b"/>`:k==='draft'?`<rect x="${x+.75}" y="${y+.75}" width="15.500" height="17.500" rx="2" fill="none" stroke="#7fa6a5" stroke-width="1.500"/>`:''}`};
 return`<svg class="tower" viewBox="0 0 150 160" role="img" aria-label="בניין שבו כל חלון הוא הצעה: ${c('approved')} חתומות, ${c('sent')} ממתינות, ${c('draft')} טיוטות"><g fill="#fff"><circle cx="138" cy="34" r="1.300"/><circle cx="60" cy="8" r="1"/><circle cx="112" cy="5" r="1.300"/><circle cx="144" cy="70" r="1"/></g>
 <g stroke="#3d7a72" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 160V16M30 160V16M20 16h10M20 30l10 14-10 14 10 14-10 14 10 14-10 14 10 14-10 14 10 14" /><path d="M4 22h112M25 4 4 22M25 4l70 18M25 4v14"/></g><rect x="3" y="22" width="14" height="13" rx="2" fill="#3d7a72"/>
 <g class="hook"><path d="M98 22v${Math.max(8,top-46)}" stroke="#b9d3d1" stroke-width="1.500"/><rect x="87" y="${22+Math.max(8,top-46)}" width="22" height="9" rx="2" fill="#ff9d6b"/></g>
 <rect x="48" y="${top}" width="90" height="${160-top}" rx="4" fill="#2a5960"/><rect x="118" y="${top}" width="20" height="${160-top}" fill="#1c4a50"/><rect x="44" y="${top-5}" width="98" height="8" rx="3" fill="#3d7a72"/>${Array.from({length:n-1},(_,i)=>`<path d="M48 ${158-(i+1)*fh}h90" stroke="#1c4a50" stroke-width="1.500"/>`).join('')}${Array.from({length:n*3},(_,i)=>win(i)).join('')}</svg>`};
const flip=q=>`<div class="seg" role="group" aria-label="רמת הפירוט">${[['full','פירוט מלא'],['general','כללי']].map(([k,t])=>`<button data-flip="${k}" aria-pressed="${isGen(q)===(k==='general')}">${t}</button>`).join('')}</div>`;
const general=q=>`<div id="items" class="gen">${fld('gen','',`<label>מה כוללת העבודה?<textarea id="q-gen" data-q="gen" rows="6" placeholder="למשל: שיפוץ מלא של חדר האמבטיה, כולל פירוק, אינסטלציה, איטום, ריצוף וחיפוי">${esc(genText(q))}</textarea></label>`)}<label>מחיר לכל העבודה${q.vat?', לפני מע"מ':''}<input id="q-gnet" data-q="gnet" type="number" min="0" inputmode="decimal" value="${q.gnet!==undefined?esc(q.gnet):genNet(q)||''}" placeholder="₪"></label>${q.items.length&&(q.gen!==undefined||q.gnet!==undefined)?'<button class="text" data-do="regen">למלא מחדש לפי העבודות</button>':''}</div>`;
const steps=()=>`<div class="steps" role="group" aria-label="שלבי ההצעה"><p>שלב ${S.step} מתוך 3</p><ol>${['לקוח','עבודות','תנאים'].map((t,i)=>{const n=i+1,q=cur(),done=n===1?!!q.client.trim():n===2?!bad(q):false;return`<li class="${n<=S.step?'on':''}"><button data-step="${n}" ${n===S.step?'aria-current="step"':''}><i>${done&&n!==S.step?'✓':n}</i>${t}</button></li>`}).join('')}</ol></div>`;
const item=(i,n)=>`<div class="it"><input class="n" id="i-n${n}" data-i="${n}.name" value="${esc(i.name)}" aria-label="שם העבודה"><button class="x" data-idel="${n}" aria-label="מחיקת ${esc(i.name)}">×</button>
<input id="i-q${n}" data-i="${n}.qty" type="number" min="0" inputmode="decimal" value="${esc(i.qty)}" aria-label="כמות"><div class="c"><input id="i-p${n}" data-i="${n}.price" type="number" min="0" inputmode="decimal" value="${esc(i.price||'')}" placeholder="מחיר" aria-label="מחיר ליחידה"><span>₪ ל${esc(i.unit)}</span></div><strong id="i-t${n}">${nis(i.qty*i.price)}</strong>${fld('desc',n,`<textarea class="d" id="i-d${n}" data-i="${n}.desc" rows="2" placeholder="פירוט העבודה ללקוח" aria-label="פירוט">${esc(i.desc)}</textarea>`)}
${!(+i.price>0)?'<p class="bad">חסר מחיר</p>':i.check?'<p class="bad">המחיר לא מופיע במחירון שלך. כדאי לבדוק.</p>':''}</div>`;
const helper=()=>{const a=ai();if(inner())return`<section class="chat"><div class="bub me"><label>מה צריך לעשות?<textarea id="q-text" rows="3" placeholder="לכתוב, או להקליט במקלדת">${esc(S.text)}</textarea></label></div><button class="go" data-ask="quote">לנסח את ההצעה</button>${S.at?err():''}</section>`;if(!a)return'';return`<section class="chat">
<div class="bub me"><label>מה צריך לעשות?<textarea id="q-text" rows="3" placeholder="לכתוב, או להקליט במקלדת">${esc(S.text)}</textarea></label></div>
<a class="go" id="jump" href="${a[1]}" target="_blank" rel="noopener">להעתיק ולפתוח את ${a[0]}</a>
${S.note&&S.at?`<p role="status">${S.note}</p>`:''}${S.at?err():''}
<details><summary>מה מועתק? בלי שם הלקוח ובלי הכתובת</summary><p class="msg s" id="pr">${esc(prompt())}</p></details>
<div class="bub they">${canRead()?`<button class="go" data-do="clip">להדביק את התשובה מ-${a[0]}</button>`:''}<label>${canRead()?'או להדביק ידנית':`להדביק כאן את התשובה מ-${a[0]}`}<textarea id="q-paste" rows="3" placeholder="העבודות ייכנסו להצעה לבד">${esc(S.paste)}</textarea></label>${S.paste.trim()?'<button class="text" data-do="take">לנסות שוב</button>':''}</div></section>`};

// --- לוח שנה: לועזי ועברי. האירועים נאספים מההצעות, ועליהם אירועים שמוסיפים ידנית ---
const iso=t=>{const d=new Date(t);return[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')},at12=d=>new Date(d+'T12:00:00');
const HP=new Intl.DateTimeFormat('en-u-ca-hebrew',{day:'numeric',year:'numeric',month:'long'}),HM=new Intl.DateTimeFormat('he-u-ca-hebrew',{month:'long'});
const letters=n=>{n%=1000;let r='';for(const[v,l]of[[400,'ת'],[300,'ש'],[200,'ר'],[100,'ק'],[90,'צ'],[80,'פ'],[70,'ע'],[60,'ס'],[50,'נ'],[40,'מ'],[30,'ל'],[20,'כ'],[10,'י'],[9,'ט'],[8,'ח'],[7,'ז'],[6,'ו'],[5,'ה'],[4,'ד'],[3,'ג'],[2,'ב'],[1,'א']])while(n>=v){r+=l;n-=v}return r.replace('יה','טו').replace('יו','טז')};
const gersh=x=>x.length>1?x.slice(0,-1)+'״'+x.slice(-1):x+'׳';
const heb=d=>{const p=HP.formatToParts(at12(d)),g=t=>+p.find(x=>x.type===t).value.replace(/\D/g,'');return{day:letters(g('day')),month:HM.format(at12(d)),year:gersh(letters(g('year')))}};
const hebFull=d=>{const h=heb(d);return`${gersh(h.day)} ב${h.month} ${h.year}`};
const EV={remind:['תזכורות','#ff9d6b'],mine:['אירועים שלי','#0b6b5c'],sent:['נשלחו','#6ea3d8'],opened:['נפתחו','#9a86d6'],signed:['נחתמו','#e0a02e'],ends:['תוקף מסתיים','#a13a16']};
const allEvents=()=>{const l=[];for(const q of S.quotes){const w=q.client||'לקוח בלי שם',t=titleOf(q),put=(type,date,title,x={})=>l.push({type,date,title,q:q.id,demo:q.demo,key:type+'-'+q.token,note:`${t}, ${nis(total(q).all)}`,...x});
  if(q.remind)put('remind',q.remind,`לחזור ל${w}`,{time:'09:00',alert:true});
  if(q.status!=='draft')put('sent',iso(q.at),`נשלחה הצעה ל${w}`);
  if(q.openedAt)put('opened',iso(q.openedAt),`${w}: ההצעה נפתחה`);
  if(q.status==='approved'&&q.byAt)put('signed',iso(q.byAt),`${w}: ההצעה נחתמה`);
  if(q.status==='sent')put('ends',iso(q.at+14*864e5),`ההצעה ל${w} מסתיימת`)}
 for(const e of S.events)l.push({type:'mine',date:e.date,time:e.time,title:e.title,e:e.id,key:'mine-'+e.id,alert:!!e.time,note:''});
 return l.sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')))};
const gLink=e=>{const d=e.date.replace(/-/g,''),n=iso(at12(e.date).getTime()+864e5).replace(/-/g,''),t=(e.time||'').replace(':','');return'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(e.title)+'&dates='+(t?`${d}T${t}00/${d}T${t}00`:`${d}/${n}`)+'&ctz=Asia/Jerusalem&details='+encodeURIComponent(e.note)};
// מתג אחד לסנכרון, בלוח ובהגדרות
const gBox=()=>{const g=S.gs||{},on=!!S.gcal?.at;return`<section class="look"><button class="sw2" role="switch" aria-checked="${on||!!g.busy}" data-do="${on?'goff':'gsync'}" ${g.busy?'disabled':''}><b>סנכרון ליומן Google</b><span>${g.busy?'מסנכרן':on?'פעיל':'כבוי'}</span><i></i></button>${g.note?`<p role="status">${g.note}</p>`:''}${g.err?`<p class="bad" role="alert">${g.err}</p>`:''}<p class="s">${on?`סונכרן לאחרונה ${new Date(S.gcal.at).toLocaleString('he-IL',{dateStyle:'short',timeStyle:'short'})}. ${G.live()?'שינויים עוברים לבד כל עוד האתר פתוח.':'לחיצה על "לסנכרן עכשיו" מעדכנת את השינויים מאז.'}`:'התזכורות, האירועים וההצעות יופיעו ביומן נפרד בשם Maestro, עם שמות הלקוחות והסכומים. לתזכורות ולאירועים עם שעה תקפוץ התראה בטלפון. האתר לא רואה את היומן האישי שלך.'}</p>${on?`<button class="alt" data-do="gsync" ${g.busy?'disabled':''}>לסנכרן עכשיו</button>`:''}</section>`};
const calView=()=>{const m=S.cm||=ymd().slice(0,7),sel=S.cd||=ymd(),[y,mo]=m.split('-').map(Number),first=new Date(y,mo-1,1,12),n=new Date(y,mo,0).getDate(),all=allEvents(),by=Map.groupBy?Map.groupBy(all,e=>e.date):all.reduce((a,e)=>a.set(e.date,[...(a.get(e.date)||[]),e]),new Map),d=i=>`${m}-${String(i).padStart(2,'0')}`,h1=heb(d(1)),h2=heb(d(n)),day=by.get(sel)||[],soon=all.filter(e=>e.date>ymd()&&['remind','mine','ends'].includes(e.type)).slice(0,4);
 const arrow=(k,l,p)=>`<button class="arr" data-do="${k}" aria-label="${l}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg></button>`;
 const row=e=>`<div class="ev"><i style="background:${EV[e.type][1]}"></i><button ${e.q?`data-open="${e.q}"`:`data-ev="${e.e}"`}><b>${e.time?`<span dir="ltr">${e.time}</span> `:''}${esc(e.title)}</b><span class="s">${esc([e.demo?'דוגמה':'',e.note].filter(Boolean).join(', '))}</span></button>${e.demo||S.gcal?.at?'':`<a class="text" href="${esc(gLink(e))}" target="_blank" rel="noopener" aria-label="להוסיף ליומן Google: ${esc(e.title)}">ל-Google</a>`}</div>`;
 return`<div class="hd"><h1>לוח שנה</h1>${ymd().startsWith(m)&&sel===ymd()?'':'<button class="peek" data-do="today">היום</button>'}</div><div class="mon">${arrow('prevm','החודש הקודם','M9 5l7 7-7 7')}<div><b>${first.toLocaleDateString('he-IL',{month:'long',year:'numeric'})}</b><span>${h1.month===h2.month?h1.month:h1.month+' – '+h2.month} ${h2.year}</span></div>${arrow('nextm','החודש הבא','M15 5l-7 7 7 7')}</div>`+CUT+
 `<div class="cal" role="group" aria-label="ימי החודש">${['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','שבת'].map(x=>`<span class="dow">${x}</span>`).join('')}${'<span></span>'.repeat(first.getDay())}${Array.from({length:n},(_,i)=>{const k=d(i+1),h=heb(k),l=by.get(k)||[],ts=[...new Set(l.map(e=>e.type))];return`<button data-day="${k}" class="${k===ymd()?'now':''}" aria-pressed="${k===sel}" aria-label="${i+1}, ${gersh(h.day)} ב${h.month}${l.length?`, ${count(l.length,'אירוע אחד','אירועים')}`:''}"><b>${i+1}</b><span>${h.day==='א'?h.month:h.day}</span><em>${ts.slice(0,4).map(t=>`<i style="background:${EV[t][1]}"></i>`).join('')}</em></button>`}).join('')}</div>
<div class="key">${Object.values(EV).map(([t,c])=>`<span><i style="background:${c}"></i>${t}</span>`).join('')}</div>
<section class="dayb"><div class="row"><div><h2>${at12(sel).toLocaleDateString('he-IL',{weekday:'long',day:'numeric',month:'long'})}</h2><p class="s">${hebFull(sel)}</p></div>${S.ev?'':'<button class="add" data-do="newev">אירוע חדש</button>'}</div>
${S.ev?`<div class="evf"><label>מה באירוע?<input id="ev-t" value="${esc(S.ev.title)}" placeholder="למשל: תחילת עבודה אצל לוי"></label><div class="two"><label>תאריך<input id="ev-d" type="date" value="${S.ev.date}"></label><label>שעה, לא חובה<input id="ev-h" type="time" value="${S.ev.time}"></label></div>${err()}<button class="go" data-do="saveev">לשמור</button><div class="row"><button class="text" data-do="noev">ביטול</button>${S.ev.id?'<button class="text del" data-do="delev">מחיקה</button>':''}</div></div>`:day.map(row).join('')||'<p class="s">אין אירועים ביום הזה.</p>'}</section>
${S.ev||!soon.length?'':`<section class="dayb"><h2>בהמשך</h2>${soon.map(e=>row({...e,note:at12(e.date).toLocaleDateString('he-IL',{weekday:'short',day:'numeric',month:'numeric'})})).join('')}</section>`}
${gBox()}`};
const evKey=()=>JSON.stringify(allEvents().filter(e=>!e.demo).map(e=>[e.key,e.date,e.time,e.title,e.note]));let gLast='',gTimer=0;
async function gRun(ask){const g=S.gs={busy:true},me=S;if(ask)draw();try{if(!G.live()){if(!ask)return;await G.connect()}const k=evKey(),r=await G.sync(S.gcal?.id,allEvents().filter(e=>!e.demo));if(S!==me)return;gLast=k;S.gcal={id:r.id,at:Date.now()};if(ask)g.note=r.n?`הסנכרון הסתיים: ${count(r.n,'שינוי אחד','שינויים')}.`:'היומן כבר מעודכן.'}catch(e){if(S!==me)return;g.err=G.WHY[e.code]||G.WHY.bad}finally{g.busy=false}if(S===me&&(S.view==='cal'&&!S.ev||S.view==='settings'&&ask))draw();else save()}
// כל עוד ההרשאה פעילה, שינוי בהצעות או באירועים עובר ליומן לבד
const gAuto=()=>{if(CLIENT||!S.gcal?.at||!G.live()||S.gs?.busy||evKey()===gLast)return;clearTimeout(gTimer);gTimer=setTimeout(()=>{if(S.gcal?.at&&G.live()&&evKey()!==gLast)gRun(false)},4000)};

const V={
cal:()=>calView(),
login:()=>`<h1>Maestro</h1><p>הצעות מחיר מהטלפון, עד החתימה.</p><p class="s">כותבים או מקליטים מה צריך לעשות, שולחים ללקוח בוואטסאפ, והוא חותם באצבע.</p>`+CUT+`${err()}<button class="go" data-do="signin">כניסה עם Google</button><p class="s">הנתונים שמורים בחשבון שלך ונגישים רק לך.</p>`,
wait:()=>`<h1>רק רגע</h1>`+CUT+(S.slow?'<p>הטעינה נמשכת יותר מהרגיל. אפשר לבדוק את החיבור ולנסות שוב.</p><button class="go" data-do="reload">לנסות שוב</button>':'<p>טוען את הנתונים.</p>'),
gone:()=>`<h1>ההצעה לא זמינה</h1>`+CUT+'<p>ייתכן שהקישור הוחלף, שההצעה עודכנה או שפג תוקפה. כדאי לבקש קישור חדש ממי ששלח אותה.</p>',
kind:()=>`<h1>מה תחום העסק שלך?</h1><p class="s">לפי התחום נכין מחירון ותנאי תשלום.</p>`+CUT+KINDS.map(k=>`<button class="pick kindp" data-kind="${k.id}" aria-pressed="${S.kind===k.id}">${ICON}<span><b>${k.name}</b><span class="s">${k.desc}</span></span></button>`).join('')+`<p class="s">תחומים נוספים יתווספו בהמשך.</p><button class="go" data-go="biz" ${S.kind?'':'disabled'}>להמשיך</button>`,
biz:()=>hd('פרטי העסק','kind','תחום העסק')+CUT+bizForm()+`<h2>איך לנסח עם AI?</h2>${picks()}<p class="s">אפשר להחליף בכל רגע בהגדרות.</p>${err()}<button class="go" data-do="enter">כניסה לשירות</button>`,
home:()=>{const w=S.quotes.filter(q=>q.status==='sent'),dues=S.quotes.filter(due),f=S.f,l=[...S.quotes].reverse().filter(q=>!f||(f==='due'?due(q):q.status===f));const[nt,nb]=next(),won=S.quotes.filter(q=>{const a=new Date(q.byAt),b=new Date();return q.status==='approved'&&a.getMonth()===b.getMonth()&&a.getFullYear()===b.getFullYear()}),chips=`<div class="tabs" role="group" aria-label="סינון ההצעות">${[['','הכול'],['due','לטיפול'],['sent','ממתין'],['approved','חתום'],['draft','טיוטה']].map(([k,t])=>`<button data-f="${k}" aria-pressed="${f===k}">${t}${k==='due'&&dues.length?`<i aria-label="${dues.length} הצעות">${dues.length}</i>`:''}</button>`).join('')}</div>`;return`<div class="hd">${logo()}<div><p class="s">${hello()}</p><h1>${esc(S.biz.name)}</h1></div></div><div class="scene"><div class="tell"><p class="s">ממתין לחתימה</p><p class="big">${round(w.reduce((a,q)=>a+total(q).all,0))}</p>${won.length?`<p class="s">נחתמו החודש ${round(won.reduce((a,q)=>a+total(q).all,0))}</p>`:''}<p class="nt">${nt}</p>${nb}</div>${tower()}</div>`+CUT+(S.sel?`<div class="bar"><b>${S.sel.length===1?'נבחרה הצעה אחת':`נבחרו ${S.sel.length} הצעות`}</b><button data-do="selall">לבחור הכול</button><button data-do="seldel" ${S.sel.length?'':'disabled'}>מחיקה</button><button data-do="selend">סיום</button></div>`:`<button class="go" data-do="new">הצעת מחיר חדשה</button>`)+chips+(S.trash?`<div class="row"><p role="status">${S.trash.n===1?'ההצעה נמחקה.':`${S.trash.n} הצעות נמחקו.`}</p><button class="text" data-do="untrash">ביטול</button></div>`:S.note?`<p role="status">${S.note}</p>`:'')+`<section class="list">${l.map(q=>{const on=S.sel?.includes(q.id);return`<div class="qr"><button class="q" ${S.sel?`data-pickq="${q.id}" aria-pressed="${on}"`:`data-open="${q.id}"`}><i style="background:${on?'var(--deep);color:var(--amber)':TINTS[q.id%4]}">${on?'✓':esc((q.client||'?').trim()[0]||'?')}</i><b>${esc(q.client||'בלי שם')}</b><b>${nis(total(q).all)}</b><span class="s ${due(q)?'now':''}">${q.remind?remText(q):q.status==='sent'&&q.openedAt?'הלקוח פתח את ההצעה':`${(q.title||'').trim()?esc(q.title):`${esc((isGen(q)&&genText(q))||q.items[0]?.name||'עוד אין עבודות')}${!isGen(q)&&q.items.length>1?` ועוד ${q.items.length-1}`:''}`}`}</span><span class="tag ${q.status}">${q.demo?'דוגמה, ':''}${STAT[q.status]}</span></button>${S.sel?'':`<button class="dots" data-menu="${q.id}" aria-expanded="${S.menu===q.id}" aria-label="פעולות: ${esc(q.client||'בלי שם')}"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg></button>`}</div>`}).join('')||`<p class="s">${f==='due'?'אין כרגע הצעות לטיפול.':'אין כאן הצעות.'}</p>`}</section>${S.quotes.length?S.quotes.some(q=>q.demo)&&!S.sel?'<button class="text" data-do="undemo">להסיר את לקוחות הדוגמה</button>':'':'<button class="alt" data-do="demo">להוסיף לקוחות דוגמה</button>'}`},
prices:()=>{const cs=kind().cats,c=cs[S.pc]?S.pc:Object.keys(cs)[0],has=n=>S.prices.some(p=>p.name===n);return hd('מחירון','settings','הגדרות')+`<div class="chips">${[['',`המחירון שלי (${S.prices.length})`],['cat','עבודות לתחום'],['pack','הצעות מוכנות']].map(([k,t])=>`<button data-pt="${k}" aria-pressed="${S.pt===k}">${t}</button>`).join('')}</div>`+CUT+(S.pt==='cat'?`<p class="s">עבודות נפוצות ב${kind().name}, במחיר 0. מוסיפים למחירון שלך וקובעים מחיר.</p><div class="chips lite">${Object.keys(cs).map(k=>`<button data-pc="${k}" aria-pressed="${k===c}">${k}</button>`).join('')}</div><section>${cs[c].map(([n,u,d],i)=>`<div class="w"><div><b>${n}</b><p class="s">${d}</p><p class="s">₪0 ל${u}</p></div>${has(n)?'<span class="tag approved">במחירון</span>':`<button class="add" data-cadd="${i}" aria-label="הוספת ${n}">הוספה</button>`}</div>`).join('')}</section>${cs[c].every(x=>has(x[0]))?'':`<button class="alt" data-do="addcat">להוסיף את כל הקבוצה</button>`}`
:S.pt==='pack'?`<p class="s">הצעה מוכנה עם העבודות והפירוט, במחיר 0. מחיר שכבר קבעת במחירון ייכנס לבד.</p><section>${kind().packs.map(([n,l],i)=>`<div class="w"><div><b>${n}</b><p class="s">${l.join(', ')}</p></div><button class="add" data-pack="${i}" aria-label="הצעה חדשה: ${n}">הוספה</button></div>`).join('')}</section>`
:(S.prices.length?`<p class="s">המחירון מצורף לבקשה שעוברת לעוזר, כדי שלא ימציא מחירים.</p>`:`<p>המחירון עוד ריק. אפשר להוסיף עבודות מוכנות לתחום ולקבוע מחיר לכל אחת.</p><button class="go" data-pt="cat">לבחור עבודות לתחום</button>`)+S.prices.map((p,i)=>`<div class="it"><input class="n" id="p-n${i}" data-p="${i}.name" value="${esc(p.name)}" aria-label="עבודה"><button class="x" data-pdel="${i}" aria-label="מחיקת ${esc(p.name)}">×</button><input id="p-u${i}" data-p="${i}.unit" value="${esc(p.unit)}" aria-label="יחידה"><div class="c"><input id="p-p${i}" data-p="${i}.price" type="number" min="0" inputmode="decimal" value="${+p.price>0?esc(p.price):''}" placeholder="0" aria-label="מחיר"><span>₪ ליחידה</span></div></div>`).join('')+`<button class="alt" data-do="addprice">להוסיף עבודה משלי</button>`)},
settings:()=>`<h1>הגדרות</h1>${CUT}<button class="navrow" data-go="prices"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TABS.prices}</svg><span><b>מחירון</b><span class="s">${S.prices.length?count(S.prices.length,'עבודה אחת','עבודות'):'עבודות מוכנות, הצעות מוכנות והמחירים שלך'}</span></span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><h2>פרטי העסק</h2>${bizForm()}<h2>מספור ההצעות</h2><label>מספר ההצעה הבאה<input id="b-no" type="number" min="1" max="999999999" step="1" inputmode="numeric" value="${nextNo()}"></label><p class="s" id="no-h">משם ממשיכים לספור לבד. מספרים של הצעות קיימות לא משתנים.</p><h2>איך לנסח עם AI?</h2>${picks()}${chatBox()}${err()}${markBox()}<h2>יומן</h2>${gBox()}${backupBox()}<h2>לקוחות דוגמה</h2>${S.quotes.some(q=>q.demo)?'<p class="s">מסומנים "דוגמה", בלי מספר טלפון, ולא תופסים מספר הצעה.</p><button class="alt" data-do="undemo">להסיר את הדוגמאות</button>':'<p class="s">חמש הצעות במצבים שונים, כדי לראות איך הכול נראה.</p><button class="alt" data-do="demo">להוסיף לקוחות דוגמה</button>'}<button class="text" data-do="signout">יציאה מהחשבון</button>`,
edit:()=>{const q=cur(),t=total(q);return hd(['למי ההצעה?','מה עושים?','נוסח ותנאים'][S.step-1],'home','כל ההצעות','<button class="peek" data-go="view">תצוגה מקדימה</button>')+steps()+(S.step===1?CUT+`<button class="alt" data-do="contact">לבחור מאנשי הקשר</button>${S.pick!==''&&!hasContacts()?contactList():''}<label>שם הלקוח<input id="q-client" data-q="client" value="${esc(q.client)}"></label><label>טלפון<input id="q-phone" data-q="phone" type="tel" dir="ltr" value="${esc(q.phone)}" placeholder="050-5550111"></label><label class="ck"><input type="checkbox" id="q-wa" data-ck="wa" ${q.wa!==false?'checked':''}><span>לשלוח בוואטסאפ ישירות למספר הזה</span></label><label>שם ההצעה<input id="q-title" data-q="title" value="${esc(q.title)}" placeholder="למשל: שיפוץ חדר אמבטיה"></label><label>כתובת העבודה<input id="q-place" data-q="place" value="${esc(q.place)}"></label>${err()}<button class="go" data-do="s2">להמשיך</button><button class="text" data-do="delq">למחוק את ההצעה</button>`
:S.step===2?`${flip(q)}${helper()}${CUT}${S.note&&!S.at?`<div class="row"><p role="status">${S.note}</p>${S.undo?'<button class="text" data-do="undo">ביטול</button>':''}</div>`:''}${isGen(q)?general(q):`<div id="items" style="display:grid;gap:10px">${q.items.map(item).join('')}</div>`}${q.items.length||q.gen?'':`<h2>להתחיל מהצעה מוכנה</h2><div class="chips lite">${kind().packs.map((p,i)=>`<button data-fill="${i}">${p[0]}</button>`).join('')}</div>`}${isGen(q)?'':`<label>להוסיף עבודה<select id="add"><option value="">לבחור עבודה</option><option value="new">עבודה אחרת</option>${S.prices.length?`<optgroup label="המחירון שלי">${S.prices.filter(p=>p.name).map(p=>`<option value="${esc(p.name)}">${esc(p.name)}, ${nis(p.price)}</option>`).join('')}</optgroup>`:''}${Object.entries(kind().cats).map(([k,l])=>`<optgroup label="${k}">${l.map(x=>`<option value="${esc(x[0])}">${x[0]}</option>`).join('')}</optgroup>`).join('')}</select></label>`}<div class="row"><h2>סה"כ${q.vat?' כולל מע"מ':''}</h2><h2 id="tot">${nis(t.all)}</h2></div>${S.at?'':err()}<button class="go" data-do="s3">להמשיך</button>`
:CUT+`<section class="look"><h2>איך הלקוח יראה את ההצעה?</h2><div class="three">${[['full','מפורטת'],['general','כללית'],['custom','לפי בחירה']].map(([k,t])=>`<button class="pick" data-mode="${k}" aria-pressed="${(q.mode||'full')===k}"><b>${t}</b></button>`).join('')}</div><p class="s">${{full:'כל העבודות, עם פירוט, כמויות ומחיר לכל אחת.',general:'תיאור כללי אחד ומחיר סופי, בלי חלוקה לעבודות. את התיאור והמחיר כותבים בשלב העבודות.',custom:'מסמנים מה יופיע. המחיר הסופי ותנאי התשלום מופיעים תמיד.'}[q.mode||'full']}</p>${q.mode==='custom'?`<div class="cks">${Object.entries(PARTS).map(([k,t])=>{const s=showOf(q),sub=['desc','qty','price'].includes(k);return sub&&!s.items?'':`<label class="ck ${sub?'sub':''}"><input type="checkbox" id="s-${k}" data-show="${k}" ${s[k]?'checked':''}><span>${t}</span></label>`}).join('')}</div>`:''}</section>${fld('intro','',`<label>פתיחה ללקוח<textarea class="g" id="q-intro" data-q="intro" rows="2">${esc(q.intro)}</textarea></label>`)}${fld('plan','',`<label>מהלך העבודה<textarea class="g" id="q-plan" data-q="plan" rows="2">${esc(q.plan)}</textarea></label>`)}<label>תשלום<select id="q-pay" data-q="pay">${kind().pay.map(p=>`<option ${p===q.pay?'selected':''}>${p}</option>`).join('')}</select></label>${fld('excl','',`<label>מה לא כלול<textarea id="q-excl" data-q="excl" class="g" rows="2" placeholder="למשל: חומרי גמר, היתרים">${esc(q.excl)}</textarea></label>`)}${fld('notes','',`<label>הערות<textarea class="g" id="q-notes" data-q="notes" rows="2">${esc(q.notes)}</textarea></label>`)}<section class="look"><h2>חתימה וחותמת שלי</h2><div class="cks">${[['sgn','sign','להוסיף חתימה'],['stm','stamp','להוסיף חותמת']].map(([k,b,t])=>S.biz[b]?`<label class="ck"><input type="checkbox" id="m-${k}" data-mk="${k}" ${q[k]?'checked':''}><span>${t}</span><img src="${esc(S.biz[b])}" alt=""></label>`:`<div class="ck"><span class="s">עוד לא נשמרה ${MARKS[b]}.</span><button class="text" data-go="settings">להוסיף</button></div>`).join('')}</div></section><p class="s">מה שכתוב כאן מחייב אותך מול הלקוח. כדאי לקרוא לפני ששולחים.</p>${err()}<button class="go" data-do="preview">תצוגה מקדימה ושליחה</button>`)},
view:()=>{const q=cur(),m=q.status==='draft'&&missing(q),pdf='<button class="text" data-do="pdf">להוריד PDF</button>',cp='<button class="text" data-do="copy">להעתיק קישור</button>';
return hd(q.status==='approved'?'אושרה ונחתמה':q.status==='sent'?'ממתינה לחתימה':'תצוגה מקדימה','home','כל ההצעות')+CUT+paper(q)+(S.note?`<p role="status">${S.note}</p>`:'')+(q.demo?'<p class="s">הצעה לדוגמה, בלי מספר טלפון. אפשר לשתף אותה עם עצמך כדי לנסות.</p>':'')+(m?`<p class="bad" role="alert">${m[0]}</p><button class="go" data-step="${m[1]}">להשלים</button><p class="s">השיתוף בוואטסאפ והקישור לחתימה ייפתחו אחרי ההשלמה.</p>${pdf}`:q.status==='approved'?shareBox(q)+pdf+mails(q):shareBox(q)+`<div class="row">${cp}${pdf}</div>`+(q.status==='draft'?'<button class="text" data-step="3">לערוך</button>':''+(off(q)?'':`<a class="alt" href="${esc(link(q))}" target="_blank" rel="noopener">לחתימה על המכשיר הזה</a>`)+'<button class="text" data-do="reopen">להחזיר לטיוטה ולערוך</button>'+mails(q)))},
client:()=>{const q=cur(),ok=q.status==='approved',must=q.idreq==='must';return hd(ok?'תודה, ההצעה אושרה':'הצעת מחיר עבורך')+`<p class="s">מאת ${esc(S.biz.name)}</p>`+CUT+paper(q)+(ok?`<button class="go" data-do="pdf">להוריד את ההצעה החתומה</button>`:
`<h2>אישור וחתימה</h2><label>שם מלא<input id="c-name" autocomplete="off"></label>
<div><div class="row"><b>חתימה באצבע</b><button class="text" data-do="wipe">לנקות</button></div><canvas id="sig" role="img" aria-label="אזור חתימה"></canvas></div><p class="bad" role="alert" id="c-err"></p><button class="go" data-do="approve">לאשר ולחתום</button><p class="s">בלחיצה על הכפתור ההצעה, השם, החתימה ושעת האישור נשמרים ונשלחים לעסק.</p>`)}
};
// "על העסק": כמה מילים, העוזר מנסח, והתשובה מודבקת בחזרה
const A_TAIL='כתוב עכשיו את הטקסט על העסק.';
const aboutPrompt=()=>`${again()}אני בעל מקצוע בתחום ${kind().name}. עזור לי לנסח כמה משפטים על העסק שלי, שיעזרו ללקוח להכיר אותי.

מה שכתבתי:
${S.biz.about.trim()}

איך לכתוב:
- 2 עד 4 משפטים קצרים, בגוף ראשון, בעברית פשוטה, כמו שאדם מדבר.
- השתמש רק במה שכתבתי. אפשר לסדר, להבהיר ולהסביר מה זה נותן ללקוח.
- אל תמציא: שנות ניסיון, הסמכות, אחריות, מחירים, זמנים או לקוחות.
- בלי סיסמאות כמו "שירות מקצועי ואיכותי" ובלי שם העסק.

החזר רק את הטקסט, בתוך בלוק קוד אחד.
${A_TAIL}`;
function takeAbout(raw,quiet){let t=String(raw||'').replace(/\r/g,'');const k=S.ab||={};
 const own=t.lastIndexOf(A_TAIL);if(own>=0)t=t.slice(own+A_TAIL.length);
 const m=t.match(/```[^\n]*\n([\s\S]*?)```/);t=(m?m[1]:t).replace(/^\s*["“”']+|["“”']+\s*$/g,'').trim();
 if(t.length<10||t===S.biz.about.trim()){if(!quiet){k.err=own>=0?'הודבקה הבקשה שלנו ולא התשובה. צריך להעתיק את התשובה של העוזר.':'לא נמצא טקסט להדבקה. צריך להעתיק את התשובה של העוזר.';k.note='';draw()}return false}
 k.was=S.biz.about;S.biz.about=t.slice(0,1500);S.aw=0;k.err='';k.note='הטקסט הוחלף. כדאי לוודא שהכול נכון, כי הוא נכנס להצעות.';draw();$('b-about').scrollIntoView({block:'center'});return true}
const aboutHelp=()=>{const a=ai(),k=S.ab||{};
 const head=`${k.note?`<div class="row"><p role="status">${k.note}</p>${k.was!==undefined?'<button class="text" data-do="unabout">ביטול</button>':''}</div>`:''}${k.err?`<p class="bad" role="alert">${k.err}</p>`:''}`;if(!a)return head&&`<div class="ab">${head}</div>`;
 return`<div class="ab">${head}<a class="${S.aw?'text':'alt'}" id="ajump" href="${a[1]}" target="_blank" rel="noopener">${S.aw?`להעתיק שוב ולפתוח את ${a[0]}`:`לנסח עם ${a[0]}`}</a>${S.aw?`${canRead()?`<button class="go" data-do="aclip">להדביק את התשובה מ-${a[0]}</button>`:''}<label>${canRead()?'או להדביק ידנית':`להדביק כאן את התשובה מ-${a[0]}`}<textarea id="a-paste" rows="2" placeholder="הטקסט ייכנס לשדה לבד"></textarea></label>`:''}</div>`};
const bizForm=()=>`<div class="logorow">${logo()||'<span class="logo empty">לוגו</span>'}<div><label class="up">${S.biz.logo?'להחליף לוגו':'להעלות לוגו'}<input id="b-logo" type="file" accept="image/*"></label>${S.biz.logo?'<button class="text" data-do="nologo">להסיר</button>':''}<p class="s">יופיע בהצעה, ב-PDF ובמסך הלקוח.</p></div></div><label>שם העסק<input id="b-name" data-b="name" value="${esc(S.biz.name)}" placeholder="למשל: כהן שיפוצים"></label><label>טלפון<input id="b-phone" data-b="phone" type="tel" dir="ltr" value="${esc(S.biz.phone)}" placeholder="050-5550100"></label><label>סוג העוסק<select id="b-vat" data-b="vat"><option value="1" ${S.biz.vat?'selected':''}>מורשה או חברה, עם מע"מ</option><option value="" ${S.biz.vat?'':'selected'}>עוסק פטור, בלי מע"מ</option></select></label>${fld('about','',`<label>מה כדאי שהלקוח יידע עליך?<textarea id="b-about" data-b="about" class="g" rows="2" placeholder="למשל: 15 שנות ניסיון, עובד לבד, מנקה בסוף כל יום">${esc(S.biz.about)}</textarea></label>`)}<p class="s">לא חובה. מספיק לכתוב כמה מילים${ai()?` ו-${ai()[0]} ינסח`:inner()?' וללחוץ "לנסח"':''}. נכנס לבקשה מהעוזר, כדי שההצעה תישמע כמוך.</p>${aboutHelp()}`;
const sheet=()=>{if(S.ask)return askSheet(S.ask);const q=S.view==='home'&&!S.sel&&S.menu&&S.quotes.find(q=>q.id===S.menu);return q?`<div class="over"><button class="scrim" data-act="close" aria-label="סגירה"></button><section class="pop" role="dialog" aria-modal="true" aria-label="פעולות: ${esc(q.client||'בלי שם')}"><div class="q"><i style="background:${TINTS[q.id%4]}">${esc((q.client||'?').trim()[0]||'?')}</i><b>${esc(q.client||'בלי שם')}</b><b>${nis(total(q).all)}</b><span class="s">${esc(titleOf(q))}</span><span class="tag ${q.status}">${STAT[q.status]}</span></div>${acts(q)}<button class="alt" data-act="close">סגירה</button></section></div>`:''};
const TABS={cal:'<rect x="3.500" y="5" width="17" height="15.500" rx="2.500"/><path d="M3.500 10h17M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>',home:'<path d="M7.500 3.500h7l4 4v11a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2zM9 11h6M9 15h4"/>',prices:'<path d="M17.500 8V5.500a2 2 0 0 0-2-2h-10a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h-13a2 2 0 0 1-2-2M20.500 12.500H17a1.750 1.750 0 0 0 0 3.500h3.500"/>',settings:'<circle cx="12" cy="12" r="2.800"/><path d="M12 3l2 2.600 3.300-.4.900 3.200 2.800 1.700L19.700 12l1.300 1.900-2.800 1.700-.9 3.200-3.300-.4L12 21l-2-2.600-3.300.4-.9-3.200L3 13.900 4.300 12 3 10.100l2.800-1.700.9-3.200 3.300.4z"/>'};
const draw=()=>{if(['edit','view','client'].includes(S.view)&&!cur())S.view='home';{const [h,b]=V[S.view]().split(CUT);app.innerHTML=`<header class="head${S.view==='home'?' home':''}">${h}</header><div class="sheet">${b}</div>`}
 ready=S.view==='view'&&(S.share.image||S.share.pdf)&&!(cur().status==='draft'&&missing(cur()))?files(cur()):null;ready?.catch(()=>{});sigInit();document.querySelectorAll('.chips').forEach(c=>{const a=c.querySelector('[aria-pressed=true],[aria-current]');if(a){const r=a.getBoundingClientRect(),b=c.getBoundingClientRect();if(r.left<b.left)c.scrollLeft-=b.left-r.left+20}});$('over').innerHTML=sheet();document.documentElement.classList.toggle('lock',!!$('over').firstChild);$('nav').innerHTML=['home','cal','prices','settings'].includes(S.view)?`<nav><div>${[['home','הצעות'],['cal','לוח שנה'],['settings','הגדרות']].map(([v,t])=>`<button data-go="${v}" ${v===(S.view==='prices'?'settings':S.view)?'aria-current="page"':''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TABS[v]}</svg>${t}</button>`).join('')}</div></nav>`:'';save();gAuto()};
const go=v=>{S.view=v;S.ask?.ctl?.abort();S.bk=S.ab=S.ask=S.fu=S.kw=S.ev=null;if(S.gs&&!S.gs.busy)S.gs=null;S.pad=0;S.me='';S.undo=S.sel=S.trash=null;S.menu=S.rem=S.sure=0;S.err='';S.note='';S.at=0;draw();scrollTo(0,0)};
const fail=(m,at=0)=>{S.err=m;S.at=at;if(at)S.note='';draw();document.querySelector('[role=alert]')?.scrollIntoView({block:'center'})};
const bad=q=>isGen(q)?!genText(q).trim()?'צריך לכתוב מה כוללת העבודה.':genNet(q)>0?'':'חסר מחיר לכל העבודה.':!q.items.length?'צריך להוסיף לפחות עבודה אחת.':q.items.some(i=>!i.name.trim()||!(+i.qty>0)||!(+i.price>0))?'לכל עבודה צריך שם, כמות ומחיר.':'';
const step=n=>{S.step=n;go('edit')};
const drafts=()=>S.quotes.forEach(q=>{if(q.status==='draft')q.vat=S.biz.vat});
// קולט תשובה שהודבקה ומכניס ישר להצעה
function take(raw,quiet){const r=read(raw);
 if(!r.items.length){if(quiet)return false;S.paste=raw;fail(r.own?'הודבקה הבקשה שלנו ולא התשובה. צריך להעתיק את התשובה של העוזר.':'לא נמצאו עבודות בטקסט הזה. צריך להעתיק את התשובה המלאה.',1);return false}
 const q=cur(),old=JSON.stringify(q),news=[];
 r.items.forEach(n=>{const i=q.items.find(i=>i.name===n.name);if(!i)return news.push(n);if(n.desc)i.desc=n.desc;if(!(+i.price>0)&&n.price)Object.assign(i,{price:n.price,check:n.check})});
 q.items.push(...news);for(const k of['intro','plan','excl','notes'])if(r[k])q[k]=r[k];
 if(isGen(q)&&news.length){delete q.gen;delete q.gnet}
 S.undo=old;S.paste='';S.err='';S.at=0;S.wait=0;const miss=news.filter(i=>!i.price).length;
 S.note=(!news.length?'ההצעה עודכנה.':news.length===1?'נוספה עבודה אחת.':`נוספו ${news.length} עבודות.`)+(miss?` ${miss===1?'לאחת חסר':`ל-${miss} חסר`} מחיר.`:'');
 if(isGen(q)&&r.items.length)S.note='התיאור מולא לפי התשובה.'+(genNet(q)>0?'':' חסר מחיר.');
 draw();$('items').scrollIntoView({block:'start'});return true}
const work=n=>Object.values(kind().cats).flat().find(x=>x[0]===n);
const addWork=x=>{if(!S.prices.some(p=>p.name===x[0]))S.prices.push({name:x[0],unit:x[1],price:0})};
const line=n=>{const w=work(n),p=S.prices.find(p=>p.name===n);return{name:n,unit:p?.unit||w?.[1]||'יח׳',qty:1,price:+p?.price>0?p.price:'',desc:w?.[2]||''}};
const hasContacts=()=>{try{return!!navigator.contacts?.select&&window===top}catch{return false}};
const setClient=(n,t)=>{const q=cur();if(n)q.client=n;if(t)q.phone=t;S.pick='';S.err='';draw()};
// כשאין גישה לאנשי הקשר: לקוחות קודמים ואנשי קשר לדוגמה
const people=()=>{const m=new Map();S.quotes.forEach(q=>{if(q.client&&!q.demo&&q.id!==S.cur)m.set(q.client,q.phone||'')});return[...m].filter(([a,b])=>(a+b.replace(/\D/g,'')).includes(S.pick.trim().replace(/-/g,'')))};
const rows=()=>people().map(([a,b])=>`<button class="w" data-who="${esc(a)}" data-tel="${esc(b)}"><b>${esc(a)}</b><span class="s" dir="ltr">${esc(b)}</span></button>`).join('')||'<p class="s">אין לקוח קודם מתאים. אפשר להקליד למטה.</p>';
const contactList=()=>`<section class="pp"><label>חיפוש לפי שם או מספר<input id="who" value="${esc(S.pick.trim())}" autocomplete="off"></label><div id="wl">${rows()}</div><p class="s">לקוחות מהצעות קודמות. בחירה מאנשי הקשר של הטלפון עובדת ב-Chrome באנדרואיד.</p></section>`;
function sigInit(){const c=$('sig');if(!c)return;const r=c.getBoundingClientRect(),d=2;c.width=r.width*d;c.height=r.height*d;const x=c.getContext('2d');x.scale(d,d);x.lineWidth=2.6;x.lineCap=x.lineJoin='round';x.strokeStyle='#10363b';let on=false;const at=e=>{const b=c.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};c.dataset.n=0;
 c.onpointerdown=e=>{on=true;c.setPointerCapture(e.pointerId);x.beginPath();x.moveTo(...at(e))};c.onpointermove=e=>{if(!on)return;x.lineTo(...at(e));x.stroke();c.dataset.n=+c.dataset.n+1};c.onpointerup=c.onpointercancel=()=>on=false}
const img=src=>new Promise(r=>{if(!src)return r(null);const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
// PDF: כל עמוד מצויר כתמונה, כדי שהעברית תיראה זהה בכל מכשיר
async function drawPages(q0,pic){const q=seal(q0);
 await Promise.all(['400','500','600','700'].map(w=>document.fonts.load(w+' 24px Rubik','אב').catch(()=>{})));
 const[lg,sg,ms,mt]=await Promise.all([img(S.biz.logo),img(q.sig),img(isImg(q.marks?.sign)),img(isImg(q.marks?.stamp))]),[W,H,M,K]=pic?[800,1422,48,1.35]:[1240,1754,96,1],pages=[];let c,x,y;
 const font=(z,w)=>x.font=`${w} ${z}px Rubik, Arial, sans-serif`;
 const page=()=>{c=document.createElement('canvas');c.width=Math.round(W*K);c.height=Math.round(H*K);x=c.getContext('2d');x.scale(K,K);x.fillStyle='#fff';x.fillRect(0,0,W,H);x.direction='rtl';x.textBaseline='top';pages.push(c);y=M};
 const need=h=>{if(y+h>H-110)page()};
 const text=(t,z=25,w=400,col='#14292c',width=W-2*M)=>{font(z,w);for(const p of String(t).split('\n')){let l='';const out=()=>{need(z*1.5);font(z,w);x.fillStyle=col;x.textAlign='right';x.fillText(l,W-M,y);y+=z*1.5};for(const v of p.split(' ')){if(l&&x.measureText(l+' '+v).width>width){out();l=v}else l=l?l+' '+v:v}out()}};
 const pair=(a,b,z=25,w=400,col='#14292c')=>{need(z*1.6);font(z,w);const bw=x.measureText(b).width,y0=y,n=pages.length;text(a,z,w,col,W-2*M-bw-40);const x2=pages[n-1].getContext('2d');x2.font=`${w} ${z}px Rubik, Arial, sans-serif`;x2.fillStyle=col;x2.textAlign='left';x2.direction='rtl';x2.fillText(b,M,y0)};
 page();x.fillStyle='#10363b';x.fillRect(0,0,W,190);let r=W-M;if(lg){const k=Math.min(120/lg.height,(pic?130:220)/lg.width),w=lg.width*k,h=lg.height*k;x.fillStyle='#fff';x.beginPath();x.roundRect(r-w-20,95-h/2-10,w+20,h+20,16);x.fill();x.drawImage(lg,r-w-10,95-h/2,w,h);r-=w+50}
 x.textAlign='right';font(pic?36:44,700);x.fillStyle='#fff';x.fillText(S.biz.name,r,S.biz.phone?52:72,r-M-270);if(S.biz.phone){font(24,400);x.fillStyle='#b9d3d1';x.fillText('טלפון '+S.biz.phone,r,112)}x.textAlign='left';font(32,600);x.fillStyle='#ffc46b';x.fillText('הצעת מחיר '+no(q),M,56);font(24,400);x.fillStyle='#b9d3d1';x.fillText(day(q.at),M,108);
 y=230;if((q.title||'').trim()){text(q.title,34,700);y+=4}text('לכבוד '+(q.client||'הלקוח')+(q.place?', '+q.place:''),30,600);y+=8;if(q.intro){text(q.intro);y+=14}
 if(q.list===false){const g=q.gen||scope(q);if(g){text(g);y+=20}}else for(const i of q.items.map(lineOf)){need(130);pair(i.name,amount(i),28,600);if(small(i))text(small(i),22,400,'#4c6063');if(i.desc)text(i.desc,24);y+=20}
 const t=total(q);need(190);x.fillStyle='#0b6b5c';x.fillRect(M,y,W-2*M,3);y+=20;if(q.vat){pair('לפני מע"מ',nis(t.net),24,400,'#4c6063');pair('מע"מ 18%',nis(t.vat),24,400,'#4c6063')}pair('לתשלום',nis(t.all),38,700);y+=16;
 need(140);text('תשלום',27,600);stages(q).forEach(([a,b])=>pair(a,b));y+=12;
 for(const[h,v]of[['מהלך העבודה',q.plan],['לא כלול',q.excl],['הערות',q.notes]])if(v){need(110);text(h,27,600);text(v);y+=12}
 text('בתוקף עד '+day(q.at+14*864e5),22,400,'#4c6063');
 if(ms||mt){need(230);y+=14;text('מטעם '+S.biz.name,24,600);y+=6;let r=W-M;for(const m of[ms,mt])if(m){const k=Math.min(150/m.height,300/m.width),w=m.width*k;x.drawImage(m,r-w,y+(150-m.height*k)/2,w,m.height*k);r-=w+40}y+=165}
 if(q.status==='approved'){need(300);y+=14;const y0=y;x.fillStyle='#ddefea';x.beginPath();x.roundRect(M-20,y0,W-2*M+40,sg?260:110,24);x.fill();y+=20;text('אושר ונחתם על ידי '+q.by,28,600);text(new Date(q.byAt).toLocaleString('he-IL'),22,400,'#4c6063');if(sg){const k=Math.min(130/sg.height,520/sg.width);x.drawImage(sg,W-M-sg.width*k,y,sg.width*k,sg.height*k)}}
 // בתחתית כל עמוד: שם ההצעה, שם הלקוח, תאריך ומספר עמוד
 pages.forEach((c,i)=>{const x=c.getContext('2d');x.direction='rtl';x.fillStyle='#d7e4e1';x.fillRect(M,H-88,W-2*M,2);x.font='500 21px Rubik, Arial, sans-serif';x.fillStyle='#4c6063';
  const end=`${day(q.at)} | עמוד ${i+1} מתוך ${pages.length}`;x.textAlign='left';x.fillText(end,M,H-66);
  const room=W-2*M-x.measureText(end).width-30,fit=(t,w)=>{if(x.measureText(t).width<=w)return t;while(t&&x.measureText(t+'…').width>w)t=t.slice(0,-1);return t.trim()+'…'};
  const who=fit(q.client||'',room*.45),sep=who?' | ':'';x.textAlign='right';x.fillText(fit(titleOf(q),room-x.measureText(sep+who).width)+sep+who,W-M,H-66)});
 return pages}
async function pdfBlob(q){const pages=await drawPages(q),W=1240,H=1754;
 const enc=new TextEncoder,parts=[],off=[];let len=0;const put=v=>{const b=typeof v==='string'?enc.encode(v):v;parts.push(b);len+=b.length},obj=(n,v)=>{off[n]=len;put(`${n} 0 obj\n`);v();put('\nendobj\n')};
 put('%PDF-1.4\n');obj(1,()=>put('<</Type/Catalog/Pages 2 0 R>>'));obj(2,()=>put(`<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_,i)=>`${3+i*3} 0 R`).join(' ')}]>>`));
 pages.forEach((c,i)=>{const n=3+i*3,j=Uint8Array.from(atob(c.toDataURL('image/jpeg',.9).split(',')[1]),a=>a.charCodeAt(0)),d='q 595 0 0 842 0 0 cm /I Do Q';
  obj(n,()=>put(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I ${n+2} 0 R>>>>/Contents ${n+1} 0 R>>`));obj(n+1,()=>put(`<</Length ${d.length}>>stream\n${d}\nendstream`));obj(n+2,()=>{put(`<</Type/XObject/Subtype/Image/Width ${W}/Height ${H}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>stream\n`);put(j);put('\nendstream')})});
 const x0=len,N=off.length;put(`xref\n0 ${N}\n0000000000 65535 f \n${off.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')}trailer<</Size ${N}/Root 1 0 R>>\nstartxref\n${x0}\n%%EOF`);
 return new Blob(parts,{type:'application/pdf'})}
const base=q=>`הצעת מחיר ${no(q)}${q.status==='approved'?' חתומה':''}`;
const files=async q=>{const out=[];if(S.share.image){const p=await drawPages(q,true);for(const[i,c]of p.entries())out.push(new File([await new Promise(r=>c.toBlob(r,'image/png'))],`${base(q)}${p.length>1?` ${i+1}`:''}.png`,{type:'image/png'}))}if(S.share.pdf)out.push(new File([await pdfBlob(q)],base(q)+'.pdf',{type:'application/pdf'}));return out};
// שיתוף קבצים ישיר לוואטסאפ: דרך חלון השיתוף של הטלפון, באתר עצמו
const canShare=()=>{try{return!!navigator.canShare?.({files:[new File(['a'],'a.png',{type:'image/png'})]})}catch{return false}};
let ready=null;
const NAMES={image:'תמונה',pdf:'PDF',link:'קישור'};
// בוחרים מה לשתף, וכפתור אחד משתף את הבחירה
const direct=q=>q.phone&&q.wa!==false;
const shareBox=q=>{const f=S.share.image||S.share.pdf,ks=Object.keys(NAMES).filter(k=>k!=='link'||!(off(q)&&q.status==='approved')),none=!ks.some(k=>S.share[k]);
 return`<section class="share"><h2>מה לשתף?</h2><div class="three">${ks.map(k=>`<button class="pick tick" data-sh="${k}" aria-pressed="${S.share[k]}"><i aria-hidden="true">${S.share[k]?'✓':''}</i><b>${NAMES[k]}</b></button>`).join('')}</div>${none?'':`<p class="msg wa">${esc(message(q))}</p>`}<button class="go" data-do="share" ${none?'disabled':''}>לשתף</button><p class="s">${none?'צריך לבחור תמונה או PDF.':f&&canShare()?'נפתח חלון השיתוף של הטלפון, ושם בוחרים את וואטסאפ ואת הלקוח.':f?'הדפדפן הזה לא מעביר קבצים ישירות. הקבצים יישמרו במכשיר, ואז ייפתח וואטסאפ לצירוף.':direct(q)?`נפתח וואטסאפ ישירות אצל ${esc(q.client)}.`:'בוחרים למי לשלוח.'}</p></section>`};
async function savePdf(q){return saveFile(await pdfBlob(q),base(q)+'.pdf')}
async function saveFile(data,filename){const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)}
const trash=ids=>{S.quotes.forEach(q=>{if(ids.includes(q.id)&&q.status==='sent'&&!off(q))store.unpublish(q.token)});S.trash={n:ids.length,was:S.quotes};S.quotes=S.quotes.filter(q=>!ids.includes(q.id));S.menu=S.sure=0};
const setRemind=v=>{cur().remind=v;S.menu=S.rem=0;S.note=v?`נקבעה ${remText(cur())}. ההצעה תופיע אז ב"לטיפול".`:'התזכורת הוסרה.';draw()};
const ACT={
 close(){const id=S.menu;S.menu=S.rem=S.sure=0;draw();document.querySelector(`[data-menu="${id}"]`)?.focus()},
 open(){go('view')},edit(){const q=cur();if(q.status==='sent'){q.status='draft';if(!off(q))store.unpublish(q.token);q.live=false;q.token=store.newToken();step(2);S.note='ההצעה חזרה לטיוטה.'+(q.demo?'':' אחרי השינוי צריך לשלוח אותה שוב.');return draw()}step(q.client?2:1)},
 remind(){S.rem=S.cur;draw()},back(){S.rem=0;draw()},
 more(){const{client,phone,place,wa}=cur();DO.new();Object.assign(cur(),{client,phone,place,wa});step(2)},
 copy(){const o=cur();DO.new(JSON.parse(JSON.stringify(o.items)));const q=cur();for(const k of['pay','excl','intro','plan','notes','idreq','title','mode','show','gen','gnet','sgn','stm'])if(o[k])q[k]=o[k];draw()},
 select(){S.sel=[S.cur];S.menu=0;draw()},
 del(){const q=cur();if(q.status==='approved'&&S.sure!==q.id){S.sure=q.id;return draw()}trash([q.id]);draw()}
};
// הצעות לדוגמה: בלי טלפון. קישור נוצר רק אם משתפים
const DEMO=[
 {client:'משפחת לוי',place:'רמת גן',title:'שיפוץ חדר אמבטיה',status:'approved',days:9,by:'אורית לוי',items:[['פירוק כלים סניטריים',3,250],['נקודת מים',4,450],['איטום חדר רטוב',12,140],['ריצוף',6,180],['חיפוי קירות',24,190],['התקנת אסלה',1,450],['פינוי פסולת בניין',1,1200]],notes:'האריחים והכלים באספקת הלקוח.'},
 {client:'ועד בית הדקל',place:'פתח תקווה',title:'צביעת חדר מדרגות',status:'sent',days:4,mode:'general',gen:'צביעת חדר המדרגות בכל הקומות, כולל תיקוני שפכטל, הגנה על דלתות ומעקות וניקיון בסיום.',gnet:'9800',items:[]},
 {client:'דנה כץ',place:'גבעתיים',title:'חלוקת חדר בגבס',status:'sent',days:1,opened:1,items:[['קיר גבס',11,260],['נקודת חשמל',3,280],['צבע',30,38]]},
 {client:'רונית אברהם',place:'חולון',title:'החלפת ריצוף',status:'draft',days:3,remind:1,items:[['פירוק ריצוף קיים',45,70],['ריצוף',45,175],['פנלים',38,35]]},
 {client:'יוסי מזרחי',place:'בת ים',title:'חידוש חשמל בדירה',status:'draft',days:0,items:[['החלפת לוח חשמל',1,''],['נקודת חשמל',6,280],['נקודת תאורה',5,220]]}];
// --- גיבוי ושחזור ---
const WHAT={quotes:'הצעות',prices:'מחירון',all:'הכול'};
const count=(n,one,many)=>n===1?one:`${n} ${many}`;
const realQuotes=()=>S.quotes.filter(q=>!q.demo);
const makeBackup=w=>JSON.parse(JSON.stringify({app:'maestro',v:1,at:Date.now(),what:w,...(w!=='prices'?{quotes:realQuotes()}:{}),...(w!=='quotes'?{prices:S.prices}:{}),...(w==='all'?{events:S.events}:{}),...(w==='all'?{settings:{kind:S.kind,how:how(),kp:S.kp,ai:S.ai,biz:S.biz,share:S.share,look:S.look,chat:S.chat,no:nextNo()}}:{})}));
// קובץ שמגיע מבחוץ: לוקחים רק שדות מוכרים, בסוג הנכון
const str=(v,n=5000)=>typeof v==='string'||typeof v==='number'?String(v).slice(0,n):'',nn=v=>v===''||v==null||!(+v>=0)||!isFinite(v)?'':+v,time=v=>Number.isFinite(v)?v:null;
const isImg=v=>typeof v==='string'&&v.length<9e5&&/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(v)?v:'';
const cleanShow=o=>o&&typeof o==='object'?Object.fromEntries(Object.keys(PARTS).map(k=>[k,o[k]!==false])):null,cleanMode=m=>['general','custom'].includes(m)?m:'full';
const cleanPrice=p=>({name:str(p?.name,200),unit:str(p?.unit,40)||'יח׳',price:nn(p?.price)});
function cleanQuote(o){if(!o||typeof o!=='object'||!Object.hasOwn(STAT,o.status)||!Array.isArray(o.items))return null;
 const q={no:Math.floor(nn(o.no??o.id))||0,id:0,status:o.status,at:time(o.at)??Date.now(),vat:!!o.vat,wa:o.wa!==false,mode:cleanMode(o.mode),show:cleanShow(o.show),idreq:'no',openedAt:time(o.openedAt),
  token:/^[a-z0-9]{20,40}$/.test(o.token)?o.token:store.newToken(),remind:/^\d{4}-\d\d-\d\d$/.test(o.remind)?o.remind:'',sgn:!!o.sgn,stm:!!o.stm,...(o.marks?{marks:{sign:isImg(o.marks.sign),stamp:isImg(o.marks.stamp)}}:{}),
  items:o.items.slice(0,300).filter(i=>i&&typeof i==='object').map(i=>({name:str(i.name,300),unit:str(i.unit,40),qty:nn(i.qty),price:nn(i.price),desc:str(i.desc),...(i.check?{check:true}:{})}))};
 for(const k of['client','place','phone','title','pay'])q[k]=str(o[k],300);for(const k of['excl','intro','plan','notes'])q[k]=str(o[k],2e4);
 if(o.gen!==undefined)q.gen=str(o.gen,2e4);if(o.gnet!==undefined)q.gnet=nn(o.gnet);
 if(q.status==='approved'){q.by=str(o.by,80);q.byAt=time(o.byAt);q.sig=isImg(o.sig)}
 return q.no?q:null}
function readBackup(t){let d;try{d=JSON.parse(t)}catch{return null}if(d?.app!=='maestro'||d.v!==1)return null;
 const r={at:time(d.at)};if(Array.isArray(d.quotes))r.quotes=d.quotes.map(cleanQuote).filter(Boolean);if(Array.isArray(d.prices))r.prices=d.prices.map(cleanPrice).filter(p=>p.name);
 if(Array.isArray(d.events))r.events=d.events.slice(0,2000).map(e=>({id:/^[a-z0-9]{6,40}$/.test(e?.id)?e.id:store.newToken().slice(0,12),title:str(e?.title,200),date:/^\d{4}-\d\d-\d\d$/.test(e?.date)?e.date:'',time:/^\d\d:\d\d$/.test(e?.time)?e.time:''})).filter(e=>e.title&&e.date);
 const g=d.settings,b=g?.biz;if(b&&typeof b==='object')r.settings={kind:KINDS.some(k=>k.id===g.kind)?g.kind:S.kind,how:Object.hasOwn(HOWS,g.how)?g.how:g.ai==='none'?'none':'copy',kp:Object.hasOwn(AI.PROVIDERS,g.kp)?g.kp:'gemini',chat:Object.fromEntries(Object.keys(AIS).map(k=>[k,chatLink(k,g.chat?.[k])]).filter(x=>x[1])),ai:Object.hasOwn(AIS,g.ai)||g.ai==='none'?g.ai:S.ai,no:Math.min(999999999,Math.floor(nn(g.no))||0),look:g.look?{mode:cleanMode(g.look.mode),show:cleanShow(g.look.show)}:null,share:g.share&&Object.keys(NAMES).some(k=>g.share[k]===true)?Object.fromEntries(Object.keys(NAMES).map(k=>[k,g.share[k]===true])):S.share,biz:{name:str(b.name,200),phone:str(b.phone,40),vat:!!b.vat,about:str(b.about),email:str(b.email,200),logo:isImg(b.logo),sign:isImg(b.sign),stamp:isImg(b.stamp)}};
 return r.quotes||r.prices||r.settings?r:null}
const has=(r,k)=>k==='all'?!!(r.quotes&&r.prices&&r.settings):!!r[k];
const bkPicks=(attr,on,r)=>`<div class="three">${Object.entries(WHAT).map(([k,t])=>`<button class="pick" ${attr}="${k}" aria-pressed="${on===k}" ${r&&!has(r,k)?'disabled':''}><b>${t}</b></button>`).join('')}</div>`;
const markBox=()=>`<h2>חתימה וחותמת</h2><p class="s">נשמרות כאן פעם אחת. בכל הצעה בוחרים אם להוסיף אותן.</p>${S.me?`<p class="bad" role="alert">${S.me}</p>`:''}<div class="two">${Object.entries(MARKS).map(([k,t])=>`<div class="mk"><b>${t}</b><div class="mkv">${S.biz[k]?`<img src="${esc(S.biz[k])}" alt="ה${t} שלי">`:`<span class="s">אין ${t}</span>`}</div>${k==='sign'?`<button class="text" data-do="pad">${S.biz.sign?'לחתום מחדש':'לחתום באצבע'}</button>`:''}<label class="up">${S.biz[k]?'להחליף תמונה':'להעלות תמונה'}<input type="file" accept="image/*" id="mk-${k}" data-mark="${k}"></label>${S.biz[k]?`<button class="text del" data-unmark="${k}">להסיר</button>`:''}</div>`).join('')}</div>${S.pad?`<div class="look"><div class="row"><b>לחתום באצבע במסגרת</b><button class="text" data-do="wipe">לנקות</button></div><canvas id="sig" role="img" aria-label="אזור חתימה"></canvas><button class="go" data-do="padok">לשמור חתימה</button><button class="text" data-do="pad">ביטול</button></div>`:''}<p class="s">אפשר לצלם חותמת על דף לבן. הרקע מוסר לבד.</p>`;
// מנקה רקע בהיר, חותך שוליים ומקטין
function cleanMark(src,max=480){const w0=src.naturalWidth||src.width,h0=src.naturalHeight||src.height,k=Math.min(1,900/Math.max(w0,h0)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w0*k));c.height=Math.max(1,Math.round(h0*k));const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(src,0,0,c.width,c.height);const im=x.getImageData(0,0,c.width,c.height),p=im.data,n=p.length/4;let clear=0;const hist=[0,0,0].map(()=>new Uint32Array(256));for(let i=0;i<n;i++){if(p[i*4+3]<128)clear++;else for(let j=0;j<3;j++)hist[j][p[i*4+j]]++}
 if(clear<n*.05){const bg=hist.map(h=>{let a=0,v=255;for(;v>0&&(a+=h[v])<n*.3;v--);return v});for(let i=0;i<n;i++){const o=i*4,d=Math.max(bg[0]-p[o],bg[1]-p[o+1],bg[2]-p[o+2]),a=Math.min(1,Math.max(0,(d-28)/70));p[o+3]=Math.round(255*a)}x.putImageData(im,0,0)}
 let l=c.width,t=c.height,r=-1,b=-1;for(let i=0;i<n;i++)if(p[i*4+3]>60){const X=i%c.width,Y=i/c.width|0;if(X<l)l=X;if(X>r)r=X;if(Y<t)t=Y;if(Y>b)b=Y}if(r-l<8||b-t<4)return'';
 const w=r-l+1,h=b-t+1;for(let m=max;m>=120;m*=.75){const q=Math.min(1,m/Math.max(w,h)),o=document.createElement('canvas');o.width=Math.max(1,Math.round(w*q));o.height=Math.max(1,Math.round(h*q));o.getContext('2d').drawImage(c,l,t,w,h,0,0,o.width,o.height);const u=o.toDataURL('image/png');if(u.length<140000)return u}return''}
const backupBox=()=>{const k=S.bk,r=k?.file,Q=realQuotes().length,p=n=>count(n,'עבודה אחת במחירון','עבודות במחירון'),h=n=>count(n,'הצעה אחת','הצעות');
 return`<button class="fold" data-do="bk" aria-expanded="${!!k}"><h2>גיבוי ושחזור</h2><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>${!k?'':`<section class="look" id="bk">${k.note?`<div class="row"><p role="status">${k.note}</p>${k.was?'<button class="text" data-do="unrestore">ביטול</button>':''}</div>`:''}
<h2>מה לגבות?</h2>${bkPicks('data-bw',k.w)}<p class="s">${{quotes:`${h(Q)}, כולל לקוחות וחתימות.`,prices:`${p(S.prices.length)}.`,all:`${h(Q)}, ${p(S.prices.length)}, פרטי העסק וההגדרות.`}[k.w]}${S.quotes.length>Q?' לקוחות הדוגמה לא נכנסים לגיבוי.':''}</p><button class="go" data-do="backup">לשמור גיבוי</button>${k.w==='prices'?'':'<p class="s">הקובץ כולל פרטי לקוחות ולא מוצפן. כדאי לשמור אותו במקום פרטי.</p>'}
<h2>שחזור</h2><label class="up">${r?'לבחור קובץ אחר':'לבחור קובץ גיבוי'}<input id="bk-file" type="file" accept=".json,application/json"></label>${r?`<p>גיבוי מ-${r.at?day(r.at):'תאריך לא ידוע'}: ${[r.quotes&&h(r.quotes.length),r.prices&&p(r.prices.length),r.settings&&'פרטי העסק וההגדרות'].filter(Boolean).join(', ')}.</p><p><b>מה לשחזר?</b></p>${bkPicks('data-br',k.r,r)}<p class="s">${{quotes:'הצעות שחסרות יחזרו, וטיוטות יחזרו לגרסה שבגיבוי. הצעות שנשלחו או נחתמו לא ישתנו.',prices:'המחירים שבגיבוי יחליפו את הקיימים. עבודות שהוספת מאז יישארו.',all:'ההצעות והמחירון ישוחזרו, ופרטי העסק וההגדרות יוחלפו באלה שבגיבוי. שום הצעה לא תימחק.'}[k.r]}</p><button class="go" data-do="restore" ${k.busy?'disabled':''}>${k.busy?'משחזר':'לשחזר'}</button>`:''}</section>`}`};
async function restoreQuotes(list){let n=0;const pub=[];
 for(const b of list){const c=S.quotes.find(q=>!q.demo&&q.token===b.token);
  if(c){if(c.status!=='draft'||b.status!=='draft')continue;const i=S.quotes.indexOf(c),next={...b,id:c.id};if(JSON.stringify(cleanQuote(c))!==JSON.stringify(b)){S.quotes[i]=next;n++}continue}
  const q={...b,id:S.next=Math.max(S.next,...S.quotes.map(q=>q.id+1))};S.next=q.id+1;
  // הצעה שנשלחה: אם נחתמה בינתיים לוקחים את החתימה, אם הקישור נמחק מפרסמים שוב, ואם הוא לא שלנו היא חוזרת כטיוטה
  if(q.status==='sent')try{const l=await store.openLink(q.token);if(!l){await store.publish(seal(q),S.biz);pub.push(q.token)}else if(!store.isMine(l.owner))throw 0;else if(l.quote.status==='approved')Object.assign(q,{status:'approved',by:l.quote.by,byAt:l.quote.byAt,sig:l.quote.sig})}catch{q.status='draft';q.openedAt=null;q.token=store.newToken()}
  S.quotes.push(q);n++}
 return{n,pub}}
const wrong=m=>{S.note=m;draw()};
const shift=n=>{const[y,m]=S.cm.split('-').map(Number),d=new Date(y,m-1+n,1,12);S.cm=iso(d).slice(0,7);S.cd=ymd().startsWith(S.cm)?ymd():S.cm+'-01';S.ev=null;S.err='';draw()};
const DO={
 pad(){S.pad=!S.pad;S.me='';draw();if(S.pad)$('sig').scrollIntoView({block:'center'})},
 padok(){const c=$('sig'),m=+c.dataset.n>5&&cleanMark(c);if(!m){S.me='צריך לחתום במסגרת לפני ששומרים.';return draw()}S.biz.sign=m;S.pad=0;S.me='';draw()},
 prevm(){shift(-1)},nextm(){shift(1)},today(){S.cm=ymd().slice(0,7);S.cd=ymd();S.ev=null;S.err='';draw()},
 newev(){S.ev={id:'',title:'',date:S.cd,time:''};S.err='';draw();$('ev-t').focus()},noev(){S.ev=null;S.err='';draw()},
 saveev(){const v={title:$('ev-t').value.trim().slice(0,200),date:$('ev-d').value,time:$('ev-h').value};Object.assign(S.ev,v);if(!v.title)return fail('צריך לכתוב מה באירוע.');if(!/^\d{4}-\d\d-\d\d$/.test(v.date))return fail('צריך לבחור תאריך.');
  const o=S.events.find(e=>e.id===S.ev.id);if(o)Object.assign(o,v);else S.events.push({id:store.newToken().slice(0,12),...v});S.cd=v.date;S.cm=v.date.slice(0,7);S.ev=null;S.err='';draw()},
 delev(){S.events=S.events.filter(e=>e.id!==S.ev.id);S.ev=null;S.err='';draw()},
 gsync(){gRun(true)},goff(){S.gcal={...S.gcal,at:0};G.drop();S.gs={note:'הסנכרון הופסק. מה שכבר ביומן Google נשאר שם, ואפשר למחוק את היומן Maestro משם.'};draw()},
 askx(){S.ask?.ctl?.abort();S.ask=null;draw()},askagain(){ask()},askmore(){const c=$('ask-c').value.trim();if(how()==='gem'&&used()>=LIMIT){S.ask.err='נגמרו הניסוחים של החודש.';S.ask.stop=true;return draw()}ask(c)},
 askin(){const{f,i,out}=S.ask;S.ask=null;if(f==='quote')return take(out);if(f==='about')return takeAbout(out);
  const q=cur(),o=f==='desc'?q.items[i]:q;S.fu={f,i,was:o[f]};o[f]=out;draw();$({desc:'i-d'+i,gen:'q-gen'}[f]||'q-'+f)?.scrollIntoView({block:'center'})},
 unfill(){const{f,i,was}=S.fu,q=cur(),o=f==='desc'?q.items[i]:q;if(was===undefined)delete o[f];else o[f]=was;S.fu=null;draw()},
 async keycheck(k){const p=S.kp;S.kw={busy:true};draw();try{await AI.check(p,k);AI.setKey(p,k);S.kw={ok:'הטוקן עובד. אפשר לנסח.'}}catch(e){S.kw={err:AI.WHY[e.code]||'לא הצלחנו לשמור את הטוקן במכשיר הזה.'}}if(S.view==='settings'||S.view==='biz')draw()},
 keysave(){const k=$('ai-key').value.trim();if(k.length<20||/\s/.test(k)){S.kw={err:'צריך להדביק את הטוקן המלא, בלי רווחים.'};return draw()}DO.keycheck(k)},keytest(){DO.keycheck(AI.getKey(S.kp))},keydel(){AI.setKey(S.kp,'');S.kw={ok:'הטוקן הוסר מהמכשיר. כדי לבטל אותו לגמרי, מוחקים אותו גם באתר של הספק.'};draw()},
 async aclip(){let t='';try{t=await navigator.clipboard.readText()}catch{(S.ab||={}).err='הדפדפן חסם את הקריאה מהלוח. אפשר להדביק ידנית בשדה.';return draw()}takeAbout(t)},
 unabout(){S.biz.about=S.ab.was;S.ab={note:'הטקסט הקודם חזר.'};draw()},
 bk(){S.bk=S.bk?null:{w:'all',r:'all',file:null};draw()},
 async backup(){const k=S.bk,d=makeBackup(k.w);try{await saveFile(new Blob([JSON.stringify(d)],{type:'application/json'}),`גיבוי Maestro ${WHAT[k.w]} ${ymd()}.json`);k.note='קובץ הגיבוי ירד למכשיר, לתיקיית ההורדות.'}catch{k.note='השמירה לא זמינה כאן. אפשר לנסות בדפדפן אחר.'}k.was=null;draw()},
 async restore(){const k=S.bk,r=k.file,w=k.r;if(k.busy||!has(r,w))return;k.busy=true;k.note='';k.was=null;draw();
  const was=JSON.parse(JSON.stringify({kind:S.kind,how:S.how,kp:S.kp,ai:S.ai,biz:S.biz,share:S.share,look:S.look,chat:S.chat,no:S.no??null,prices:S.prices,events:S.events,quotes:S.quotes})),out=[];let pub=[];
  if(w==='all'){const{no:n,...g}=r.settings;S.no=Math.max(nextNo(),n);Object.assign(S,g);drafts();for(const e of r.events||[]){const o=S.events.find(x=>x.id===e.id);o?Object.assign(o,e):S.events.push(e)}out.push('פרטי העסק')}
  if(w!=='quotes'){for(const p of r.prices){const c=S.prices.find(x=>x.name===p.name);c?Object.assign(c,p):S.prices.push({...p})}out.push(count(r.prices.length,'עבודה אחת במחירון','עבודות במחירון'))}
  if(w!=='prices'){const x=await restoreQuotes(r.quotes);pub=x.pub;out.push(x.n?count(x.n,'הצעה אחת','הצעות'):'אין הצעות שהיה צריך לשחזר')}
  k.busy=false;k.was=was;k.pub=pub;k.note=`השחזור הסתיים: ${out.join(', ')}.`;draw();$('bk')?.scrollIntoView({block:'start'})},
 unrestore(){const k=S.bk;k.pub.forEach(t=>store.unpublish(t));Object.assign(S,k.was);k.was=null;k.note='השחזור בוטל.';draw()},
 demo(){if(S.quotes.some(q=>q.demo))return;S.no=nextNo();const D=864e5;
  for(const d of DEMO){const id=S.next=Math.max(S.next,...S.quotes.map(q=>q.id+1)),at=Date.now()-d.days*D;S.next=id+1;
   S.quotes.push({id,demo:true,live:false,token:store.newToken(),client:d.client,place:d.place,title:d.title,status:d.status,at,vat:S.biz.vat,pay:kind().pay[0],excl:'',intro:'',plan:'',notes:d.notes||'',phone:'',wa:false,idreq:'no',mode:d.mode||'full',show:null,...(d.gen?{gen:d.gen,gnet:d.gnet}:{}),openedAt:d.opened?at+36e5:null,...(d.by?{by:d.by,byAt:at+D,sig:''}:{}),...(d.remind?{remind:ymd()}:{}),items:d.items.map(([n,qty,price])=>({...line(n),qty,price}))})}
  go('home');S.note='נוספו 5 לקוחות דוגמה.';draw()},
 undemo(){const v=S.view;S.quotes.forEach(q=>{if(q.demo&&q.live&&q.status==='sent')store.unpublish(q.token)});S.quotes=S.quotes.filter(q=>!q.demo);go(v);S.note='הדוגמאות הוסרו.';draw()},
 regen(){const q=cur();delete q.gen;delete q.gnet;draw()},
 selall(){const f=S.f;S.sel=S.quotes.filter(q=>!f||(f==='due'?due(q):q.status===f)).map(q=>q.id);draw()},selend(){S.sel=null;draw()},
 seldel(){trash(S.sel);S.sel=null;draw()},
 untrash(){const old=S.quotes;S.quotes=S.trash.was;S.quotes.forEach(q=>{if(q.status==='sent'&&!off(q)&&!old.includes(q))store.publish(seal(q),S.biz).catch(()=>{})});S.trash=null;draw()},
 enter(){if(!S.biz.name.trim())return fail('צריך למלא את שם העסק.');if(how()==='copy'&&!AIS[S.ai])return fail('צריך לבחור עוזר, או "בלי AI".');drafts();go('home')},
 reload(){location.reload()},
 new(items=[],excl=''){const n=nextNo();S.no=n+1;const q={no:n,id:S.next=Math.max(S.next,...S.quotes.map(q=>q.id+1)),client:'',place:'',status:'draft',at:Date.now(),vat:S.biz.vat,pay:kind().pay[0],excl,intro:'',plan:'',notes:'',title:'',sgn:!!S.mk?.sgn,stm:!!S.mk?.stm,mode:S.look?.mode||'full',show:S.look?.show||null,phone:'',wa:true,idreq:'no',token:store.newToken(),items};S.quotes.push(q);S.next=q.id+1;S.cur=q.id;S.text=S.paste='';step(1)},
 s2(){cur().client.trim()?step(2):fail('חסר שם הלקוח.')},
 s3(){const m=bad(cur());m?fail(m):step(3)},
  
 take(){take(S.paste)},
 async clip(){let t='';try{t=await navigator.clipboard.readText()}catch{return fail('הדפדפן חסם את הקריאה מהלוח. אפשר להדביק ידנית בשדה.',1)}take(t)},
 undo(){const q=cur();if(S.undo)delete q.gen,delete q.gnet,Object.assign(q,{intro:'',plan:'',notes:''},JSON.parse(S.undo));S.undo=null;S.note='ההוספה בוטלה.';draw()},
 preview(){const q=cur();if(!q.client.trim()){S.step=1;return fail('חסר שם הלקוח.')}const m=bad(q);if(m){S.step=2;return fail(m)}go('view')},
 async copy(){const q=cur();let ok=true;try{await navigator.clipboard.writeText(message(q,true))}catch{ok=false}if(ok)markSent(q);S.note=ok?'ההודעה עם הקישור הועתקה.':'ההעתקה נחסמה. אפשר לסמן את ההודעה ולהעתיק ידנית.';draw()},
 async share(){const q=cur(),f=S.share.image||S.share.pdf,text=message(q);
  if(!f){
   if(direct(q)||!navigator.share){const w=open(waUrl(q),'_blank');if(w)w.opener=null;else return wrong('וואטסאפ לא נפתח. אפשר להעתיק את הקישור ולשלוח ידנית.');markSent(q);S.note='וואטסאפ נפתח עם ההודעה. נשאר ללחוץ שם על שליחה.';return draw()}
   try{await navigator.share({text})}catch(e){return e.name==='AbortError'?0:wrong('השיתוף לא הצליח. אפשר להעתיק את הקישור ולשלוח ידנית.')}
   markSent(q);S.note='ההודעה הועברה לשיתוף.';return draw()}
  // יש אפליקציות שמשמיטות את הטקסט כשמצורפים קבצים, אז ההודעה גם מועתקת
  let cp=null;if(S.share.link)try{cp=navigator.clipboard.writeText(text).then(()=>true,()=>false)}catch{}
  const tail=async()=>await cp?' אם הקישור לא מופיע בהודעה, להדביק: הוא כבר הועתק.':'';
  if(canShare()){try{await navigator.share({files:await(ready||files(q)),text})}catch(e){return e.name==='AbortError'?0:wrong('השיתוף לא הצליח. אפשר לנסות שוב, או להוריד PDF ולצרף ידנית.')}
   markSent(q);S.note='הבחירה הועברה לשיתוף.'+await tail();return draw()}
  let n=0;try{for(const x of await(ready||files(q))){await saveFile(x,x.name);n++}}catch{return wrong(n?'חלק מהקבצים לא נשמרו.':'השמירה לא זמינה כאן. אפשר לנסות בדפדפן אחר.')}
  const w=open(waUrl(q),'_blank');if(w)w.opener=null;markSent(q);S.note=w?'הקבצים נשמרו ווואטסאפ נפתח. נשאר לצרף אותם שם.':'הקבצים נשמרו. עכשיו לפתוח את וואטסאפ ולצרף אותם.';draw()},
 async pdf(){const q=cur();try{await savePdf(q);S.note='ה-PDF מוכן.'}catch(e){if(e?.code==='declined')return;S.note=e?.code==='host_unavailable'?'האפליקציה הזו לא יכולה לשמור קבצים. אפשר לנסות בדפדפן אחר.':'ההורדה לא זמינה כאן. אפשר לנסות בדפדפן אחר.'}if(S.view==='view')draw()},
 wipe(){const c=$('sig');c.getContext('2d').clearRect(0,0,c.width,c.height);c.dataset.n=0},
 nologo(){S.biz.logo='';draw()},
 addcat(){const cs=kind().cats,c=cs[S.pc]?S.pc:Object.keys(cs)[0];cs[c].forEach(addWork);draw()},
 async contact(){if(!hasContacts()){S.pick=S.pick===''?' ':'';return draw()}
  try{const[c]=await navigator.contacts.select(['name','tel'],{multiple:false});if(c)setClient(c.name?.[0],c.tel?.[0])}catch{fail('לא ניתן לפתוח את אנשי הקשר. אפשר להקליד ידנית.')}},
 reopen(){ACT.edit()},
 async approve(){const q=cur(),n=$('c-name').value.trim(),c=$('sig'),b=document.querySelector('[data-do=approve]'),no=m=>{$('c-err').textContent=m;$('c-err').scrollIntoView({block:'center'});b.disabled=false};
  if(n.length<2)return no('צריך לכתוב שם מלא.');if(!(+c.dataset.n>5))return no('צריך לחתום באצבע במסגרת.');b.disabled=true;
  try{const r=await store.sign(q.token,n,c.toDataURL('image/png'));S.quotes=[r.quote];go('client')}catch(e){no(e.code==='permission-denied'?'ההצעה עודכנה, נחתמה או שפג תוקפה. כדאי לרענן את הדף.':'אין חיבור כרגע. החתימה לא נשלחה, אפשר לנסות שוב.')}},
 delq(){const id=S.cur;go('home');trash([id]);draw()},
 addprice(){S.prices.push({name:'',unit:'יח׳',price:''});draw();$('p-n'+(S.prices.length-1)).focus()},
 async signin(){try{await store.signIn()}catch(e){if(!/popup-closed|cancelled/.test(e.code))fail('הכניסה לא הצליחה. אפשר לנסות שוב.')}},
 async signout(){AI.forget();G.drop();await store.leave()}
};
document.addEventListener('click',e=>{
 if(e.target.closest('#ajump')){const k=S.ab||={};k.note='';k.was=undefined;
  if(S.biz.about.trim().length<3){e.preventDefault();k.err='קודם לכתוב כמה מילים על העסק.';draw();return $('b-about').focus()}
  const p=aboutPrompt(),a=ai();$('ajump').href=a[1]+(a[2]?'?'+a[2]+'='+encodeURIComponent(p):'');k.err='';S.aw=Date.now();save();
  (navigator.clipboard?.writeText(p)||Promise.reject()).then(()=>k.note=a[2]?'הבקשה הועתקה, ואמורה להופיע שם לבד. אם לא, להדביק.':'הבקשה הועתקה. להדביק ולשלוח שם, ואז להעתיק את התשובה.',()=>k.err='ההעתקה נחסמה. אפשר לנסות שוב.').then(()=>{if(['biz','settings'].includes(S.view))draw()});return}
 if(e.target.closest('#jump')){
  if(!S.text.trim()){e.preventDefault();return fail('קודם צריך לכתוב מה צריך לעשות.',1)}
  const enc=ai()[2]&&encodeURIComponent(prompt()),fits=enc&&enc.length<6000;$('jump').href=ai()[1]+(fits?'?'+ai()[2]+'='+enc:'');S.err='';S.at=1;S.wait=Date.now();save();const p=navigator.clipboard?.writeText(prompt())||Promise.reject();
  p.then(()=>S.note='הבקשה הועתקה. '+(fits?'היא אמורה להופיע שם לבד. אם לא, להדביק.':'להדביק ולשלוח שם.'),()=>S.note='ההעתקה נחסמה. אפשר להעתיק ידנית מתוך "מה מועתק?".').then(()=>{if(S.view==='edit')draw()});return}
 const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
 if(d.day){S.cd=d.day;S.ev=null;S.err='';draw()}else if(d.ev){const e=S.events.find(e=>e.id===d.ev);S.cd=e.date;S.cm=e.date.slice(0,7);S.ev={...e};draw();$('ev-t').scrollIntoView({block:'center'})}else if(d.ask)openAsk(d.ask,'n' in d?+d.n:'');else if(d.go)go(d.go);else if(d.do)DO[d.do]();else if(d.menu){S.menu=S.cur=+d.menu;S.rem=S.sure=0;S.note='';draw();$('over').querySelector('.acts button')?.focus()}else if(d.act)ACT[d.act]();else if('remind' in d)setRemind(d.remind);else if(d.pickq){const id=+d.pickq;S.sel=S.sel.includes(id)?S.sel.filter(x=>x!==id):[...S.sel,id];draw()}else if(d.flip){const q=cur();if(isGen(q)!==(d.flip==='general')){q.mode=d.flip;S.look={mode:q.mode,show:q.show||null};S.err='';S.note='';S.undo=null}draw()}else if(d.bw){S.bk.w=d.bw;S.bk.note='';S.bk.was=null;draw()}else if(d.br){S.bk.r=d.br;draw()}else if(d.unmark){S.biz[d.unmark]='';draw()}else if(d.mode){const q=cur();if(d.mode==='custom'&&!q.show)q.show={...showOf(q)};q.mode=d.mode;S.look={mode:q.mode,show:q.show||null};draw()}else if(d.sh){const v=!S.share[d.sh];if(v||Object.values(S.share).filter(Boolean).length>1)S.share[d.sh]=v;S.note='';draw()}else if('pt' in d){S.pt=d.pt;draw();scrollTo(0,0)}else if(d.pc){S.pc=d.pc;draw()}else if(d.cadd){const cs=kind().cats;addWork((cs[S.pc]||Object.values(cs)[0])[d.cadd]);draw()}else if(d.pack){DO.new(kind().packs[d.pack][1].map(line));cur().title=kind().packs[d.pack][0];draw()}else if(d.fill){const q=cur();q.items.push(...kind().packs[d.fill][1].map(line));q.title||=kind().packs[d.fill][0];draw()}else if('who' in d)setClient(d.who,d.tel);else if(d.step)step(+d.step);else if('f' in d){S.f=d.f;draw()}
 else if(d.kind){S.kind=d.kind;draw()}else if(d.how){S.how=d.how;if(S.ai==='none')S.ai='';S.err='';S.kw=null;draw()}else if(d.kp){S.kp=d.kp;S.kw=null;draw()}else if(d.ai){S.ai=d.ai;S.err='';draw()}
 else if(d.open){S.cur=+d.open;S.text=S.paste='';cur().status==='draft'?step(2):go('view')}
 else if(d.idel){cur().items.splice(d.idel,1);draw()}else if(d.pdel){S.prices.splice(d.pdel,1);draw()}
});
const onEdit=()=>S.view==='edit'&&S.step===2&&ai();
app.addEventListener('input',e=>{const {id,value,dataset:d}=e.target;
 if(id==='q-paste'&&value.trim().length-S.paste.trim().length>12)return void take(value);
 if(id==='q-text'&&(value.match(/[|│\t]/g)||[]).length>(S.text.match(/[|│\t]/g)||[]).length+2&&take(value.replace(S.text,''),true))return;
 if(id==='ai-chat'){const v=value.trim(),l=v&&chatLink(S.ai,v),h=$('ai-chat-h');if(v&&!l){h.textContent=/\/share\//.test(v)?'זה קישור שיתוף, ואי אפשר להמשיך בו את השיחה. צריך את הכתובת שמופיעה בדפדפן כשהשיחה פתוחה.':`זו לא כתובת של שיחה ב-${AIS[S.ai][0]}. היא אמורה להיראות כך: ${chatEx[S.ai]}`;return}S.chat={...S.chat,[S.ai]:l};h.textContent=l?'נשמר. מעכשיו כל בקשה תיפתח שם.':'שיחה חדשה בכל פעם.';return save()}
 if(id==='a-paste'){if(value.trim().length>12)takeAbout(value);return}
 if(id==='who'){S.pick=value||' ';$('wl').innerHTML=rows();return}
 if(id==='b-no'){const n=Math.floor(+value);if(!(n>0&&n<1e9)){$('no-h').textContent='צריך מספר שלם, עד 9 ספרות.';return}S.no=n;const k=nextNo();$('no-h').textContent=k===n?`ההצעה הבאה תהיה מספר ${k}.`:`המספר ${n} כבר תפוס. ההצעה הבאה תהיה מספר ${k}.`;return save()}
 if(id==='q-text'){S.text=value;const p=$('pr');if(p)p.textContent=prompt()}else if(id==='q-paste')S.paste=value;
 else if(d.b){S.biz[d.b]=d.b==='vat'?!!value:value;if(d.b==='vat')drafts()}
 else if(d.q){cur()[d.q]=value;if(S.err&&!S.at){S.err='';app.querySelector('.sheet [role=alert]')?.remove()}if(d.q==='gnet')$('tot').textContent=nis(total(cur()).all)}
 else if(d.i||d.p){const [n,f]=(d.i||d.p).split('.'),o=(d.i?cur().items:S.prices)[n];o[f]=value;if(d.i){if(f==='price'){o.check=false;e.target.closest('.it').querySelector('.bad')?.remove()}$('i-t'+n).textContent=nis(o.qty*o.price);$('tot').textContent=nis(total(cur()).all)}}
 save()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.ask)DO.askx();else if(e.key==='Escape'&&S.menu)ACT.close();if(e.key==='Enter'&&e.target.id==='ask-c'){e.preventDefault();DO.askmore()}});
document.addEventListener('change',e=>{
 if(e.target.id==='r-date'){if(e.target.value)setRemind(e.target.value);return}
 if(e.target.dataset.mk){const k=e.target.dataset.mk;cur()[k]=e.target.checked;S.mk={...S.mk,[k]:e.target.checked};return save()}
 if(e.target.dataset.show){const q=cur();q.show={...FULL,...q.show,[e.target.dataset.show]:e.target.checked};S.look={mode:q.mode,show:q.show};return draw()}
 if(e.target.dataset.ck){cur()[e.target.dataset.ck]=e.target.checked;return save()}
 if(e.target.dataset.mark){const k=e.target.dataset.mark,f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f);img(u).then(i=>{URL.revokeObjectURL(u);const m=i&&cleanMark(i);S.me=m?'':i?`לא זיהינו ${MARKS[k]} בתמונה. כדאי לצלם מקרוב, על דף לבן ובאור טוב.`:'לא ניתן לקרוא את התמונה. אפשר לנסות PNG או JPG.';if(m)S.biz[k]=m;draw()});return}
 if(e.target.id==='bk-file'){const f=e.target.files[0],k=S.bk;if(!f||!k)return;k.was=null;(f.size>3e7?Promise.resolve(''):f.text()).then(t=>{const r=readBackup(t);k.file=r;k.note=r?'':'זה לא קובץ גיבוי של Maestro, או שהוא פגום.';if(r)k.r=['all','quotes','prices'].find(x=>has(r,x))||'';draw()},()=>{k.note='לא ניתן לקרוא את הקובץ.';draw()});return}
 if(e.target.id==='b-logo'){const f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f);img(u).then(i=>{URL.revokeObjectURL(u);if(!i)return fail('לא ניתן לקרוא את התמונה. אפשר לנסות PNG או JPG.');const k=Math.min(1,360/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.max(1,i.width*k);c.height=Math.max(1,i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);S.biz.logo=c.toDataURL('image/png');S.err='';draw()});return}
 if(e.target.id!=='add'||!e.target.value)return;const v=e.target.value;cur().items.push(v==='new'?{name:'',unit:'יח׳',qty:1,price:'',desc:''}:line(v));draw()});
document.addEventListener('paste',e=>{if(!onEdit()||e.target.closest?.('input,textarea'))return;const t=e.clipboardData?.getData('text');if(t)take(t)});
// חזרה מהעוזר: אם הדפדפן כבר מרשה, קוראים מהלוח לבד. אחרת השדה מוכן להדבקה.
const returned=async()=>{
 if(!document.hidden&&S.aw&&['biz','settings'].includes(S.view)){
  if(canRead())try{if((await navigator.permissions.query({name:'clipboard-read'})).state==='granted'&&takeAbout(await navigator.clipboard.readText(),true))return}catch{}
  return $('a-paste')?.scrollIntoView({block:'center'})}
 if(document.hidden||!S.wait||!onEdit())return;
 if(canRead())try{if((await navigator.permissions.query({name:'clipboard-read'})).state==='granted'&&take(await navigator.clipboard.readText(),true))return}catch{}
 const p=$('q-paste');p?.scrollIntoView({block:'center'});p?.focus({preventScroll:true})};
document.addEventListener('visibilitychange',returned);addEventListener('focus',returned);
const TOKEN=(location.pathname.match(/^\/h\/([a-z0-9]{20,40})$/)||[])[1],CLIENT=location.pathname.startsWith('/h/');
let stop=null;
async function enter(u){
 stop?.();stop=null;if(!u){S=fresh();S.view='login';return draw()}
 S=fresh();S.view='wait';draw();patience();let d;try{d=await store.load()}catch{S.view='login';return fail('לא הצלחנו לטעון את הנתונים. צריך לבדוק את החיבור ולנסות שוב.')}
 let ui={};try{ui=JSON.parse(localStorage.getItem(LOCAL))||{}}catch{}
 const f=fresh();S={...f,...d,biz:{...f.biz,...d.biz},share:{...f.share,...d.share}};S.quotes.forEach(q=>{if(q.demo)q.token||=store.newToken()});
 // נפתח תמיד במסך הראשי, חוץ מחזרה מהעוזר בתוך שעה
 const mid=ui.view==='edit'&&ui.wait&&Date.now()-ui.wait<36e5&&S.quotes.some(q=>q.id===ui.cur);
 const back=ui.aw&&Date.now()-ui.aw<36e5&&['biz','settings'].includes(ui.view)&&S.kind;
 if(mid)Object.assign(S,ui,{aw:0});else if(back)Object.assign(S,{view:ui.view,aw:ui.aw});else S.view=!S.kind?'kind':S.biz.name.trim()&&(how()!=='copy'||S.ai)?'home':'biz';
 draw();
 stop=store.watchLinks(l=>{let ch=0;for(const x of l){const q=S.quotes.find(q=>q.token===x.token);if(!q||q.status==='draft')continue;if(q.status!==x.status||(q.openedAt||null)!==x.openedAt){Object.assign(q,x);ch=1}}if(ch){store.save(S);if(['home','view'].includes(S.view))draw()}});
}
const patience=()=>setTimeout(()=>{if(S.view==='wait'){S.slow=1;draw()}},8000);
// דף ישן מהזיכרון של הדפדפן עם קוד חדש: מרעננים פעם אחת, ובכל מקרה לא נתקעים
if(!$('over')){const o=document.createElement('div');o.id='over';document.body.append(o);try{if(!sessionStorage.fresh){sessionStorage.fresh=1;location.reload()}}catch{}}
(async()=>{
 S.view='wait';draw();patience();
 try{await store.init(e=>{console.error(e);if(!CLIENT&&S.view!=='login'){S.note='השמירה לא הצליחה. צריך לבדוק את החיבור.';if(S.view==='home')draw()}})}catch{S.view=CLIENT?'gone':'login';return CLIENT?draw():fail('השירות לא זמין כרגע.')}
 if(!CLIENT)return store.watchUser(enter);
 let once=0;store.watchUser(async()=>{if(once++)return;let r=null;try{r=TOKEN&&await store.openLink(TOKEN)}catch{}
  if(!r){S.view='gone';return draw()}S.biz={...S.biz,...r.biz};S.quotes=[r.quote];S.cur=r.quote.id;S.view='client';document.title='הצעת מחיר מ'+S.biz.name;draw()});
})();
addEventListener('pagehide',()=>store.flush());document.addEventListener('visibilitychange',()=>document.hidden&&store.flush());
