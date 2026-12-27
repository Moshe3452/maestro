import json,re
from playwright.sync_api import sync_playwright as P
B='http://localhost:5000'
with P() as p:
    br=p.chromium.launch();x=br.new_context(viewport={'width':390,'height':844},timezone_id='Asia/Jerusalem');x.add_init_script("window.TEST_USER='cal';window.tok=0;window.mockToken=async()=>{tok++;if(window.deny)throw Object.assign(new Error,{code:'popup'});return 't'}")
    cals={};calls=[];dead=set()
    def api(r):
        q=r.request;u=q.url.split('/calendar/v3/')[1].split('?')[0];m=q.method;b=json.loads(q.post_data) if q.post_data else None;calls.append((m,u.split('/')[-1][:12] if '/' in u else u));H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'}
        ok=lambda d,s=200:r.fulfill(status=s,json=d,headers=H)
        if m=='OPTIONS':return ok({})
        if u=='calendars':cals['c1']={};return ok({'id':'c1'})
        P_=u.split('/');c=cals.get(P_[1])
        if c is None:return ok({'error':{}},404)
        if len(P_)==2:return ok({'id':P_[1]})
        if len(P_)==3:
            if m=='GET':return ok({'items':[{'id':k,'extendedProperties':v['extendedProperties']} for k,v in c.items()]})
            assert re.fullmatch('[0-9a-v]{5,}',b['id']),b['id'];c[b['id']]=b;return ok(b)
        k=P_[3]
        if m=='PUT':
            if k not in c and k not in dead:return ok({'error':{}},404)
            c[k]=b;return ok(b)
        if m=='DELETE':c.pop(k,0);dead.add(k);return r.fulfill(status=204,headers=H)
    x.route(lambda u:'localhost' not in u,lambda r:api(r) if 'calendar/v3' in r.request.url else r.abort())
    g=x.new_page();g.on('pageerror',lambda e:print('ERR',e));c=g.click;T=lambda:[v['summary'] for v in cals['c1'].values()]
    g.goto(B);c('[data-do=signin]');c('.kindp');c('.go');g.fill('#b-name','כהן שיפוצים');c('[data-ai=claude]');c('[data-do=enter]');print('nav',g.locator('nav button').all_inner_texts())
    c('nav [data-go=cal]');print('month',g.inner_text('.mon').replace('\n',' | '));print('today',g.inner_text('.dayb .s >> nth=0'))
    print('hebrew checks',g.evaluate("""()=>{const f=new Intl.DateTimeFormat('en-u-ca-hebrew',{day:'numeric',month:'long',year:'numeric'});return f.format(new Date('2026-12-27T12:00:00'))}"""))
    c('[data-do=demo]') if g.locator('[data-do=demo]').count() else (c('nav [data-go=settings]'),c('[data-do=demo]'));c('[data-do=new]');g.fill('#q-client','רותי');c('[data-do=s2]');c('[data-flip=general]');g.fill('#q-gen','צבע');g.fill('#q-gnet','1000');c('.back');c('[data-menu] >> nth=0');c('[data-act=remind]');c('[data-remind] >> nth=0')
    c('nav [data-go=cal]');g.screenshot(path='/tmp/c1.png',full_page=True);print('day',g.locator('.dayb >> nth=0').inner_text().replace('\n',' / ')[:160])
    c('[data-do=newev]');c('[data-do=saveev]');print('empty:',g.inner_text('[role=alert]'));g.fill('#ev-t','תחילת עבודה');g.fill('#ev-d','2027-01-05');g.fill('#ev-h','07:30');g.screenshot(path='/tmp/c2.png');c('[data-do=saveev]');print('added',g.inner_text('.mon').split('\n')[0],g.inner_text('.ev').replace('\n',' '))
    c('[data-do=nextm]');c('[data-do=today]')
    g.evaluate('window.deny=1');c('[data-do=gsync]');g.wait_for_selector('.look [role=alert]');print('denied:',g.inner_text('.look [role=alert]'));g.evaluate('window.deny=0')
    c('[data-do=gsync]');g.wait_for_selector('.look [role=status]');print(g.inner_text('.look [role=status]'),T());e=[v for v in cals['c1'].values() if 'לחזור' in v['summary']][0];print({k:e[k] for k in['start','end','reminders']})
    calls.clear();c('.alt[data-do=gsync]');g.wait_for_selector('text=היומן כבר מעודכן');print('second run writes',[a for a in calls if a[0] in('PUT','POST','DELETE')])
    # שינוי עובר לבד, ומחיקה והחזרה
    g.click('.ev [data-ev]');g.fill('#ev-t','תחילת עבודה אצל רותי');c('[data-do=saveev]');g.wait_for_timeout(5200);print('auto',T());g.click('.ev [data-ev]');c('[data-do=delev]');g.wait_for_timeout(5200);print('auto delete',T(),'token asks',g.evaluate('tok'))
    c('[data-do=goff]');print(g.inner_text('.look [role=status]')[:14],g.locator('.ev a').count()>=0)
    g.wait_for_timeout(700);g.reload();g.wait_for_selector('.go');c('nav [data-go=cal]');c('[data-day="%s"]'%g.evaluate("(()=>{const d=new Date();d.setDate(d.getDate()+1);return d.toLocaleDateString('sv')})()"));print('link',g.get_attribute('.ev a','href')[:110]);g.set_viewport_size({'width':320,'height':700});print('320',g.evaluate('document.documentElement.scrollWidth'));g.screenshot(path='/tmp/c3.png')
    c('nav [data-go=settings]');c('.navrow');print('prices under settings',g.inner_text('h1'),g.inner_text('nav [aria-current]'));c('.back');print(g.inner_text('h1'))
    g.set_viewport_size({'width':390,'height':844});c('.sw2');g.wait_for_selector('.sw2[aria-checked=true]:not([disabled])');print('on from settings',g.inner_text('.sw2 span'),g.locator('.look [role=status]').inner_text());g.locator('.sw2').scroll_into_view_if_needed();g.screenshot(path='/tmp/g1.png');g.wait_for_timeout(800);g.reload();g.wait_for_selector('.go');c('nav [data-go=settings]');print('kept',g.get_attribute('.sw2','aria-checked'));c('.sw2');print('off',g.get_attribute('.sw2','aria-checked'),g.locator('.look [role=status]').inner_text()[:14]);g.wait_for_timeout(800);g.reload();g.wait_for_selector('.go');c('nav [data-go=cal]');print('off kept',g.get_attribute('.sw2','aria-checked'))
