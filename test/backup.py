import json
from playwright.sync_api import sync_playwright as P
B='http://localhost:5000'
with P() as p:
    br=p.chromium.launch()
    def mk(u):
        x=br.new_context(viewport={'width':390,'height':844},permissions=['clipboard-read','clipboard-write'],accept_downloads=True);x.add_init_script(f"window.TEST_USER='{u}'");x.route(lambda u:'localhost' not in u,lambda r:r.abort());g=x.new_page();g.on('pageerror',lambda e:print('ERR',u,e));return g
    def start(g,name):
        g.goto(B);g.click('[data-do=signin]');g.click('.kindp');g.click('.go');g.fill('#b-name',name);g.click('[data-ai=claude]');g.click('[data-do=enter]')
    def quote(g,n,price,send=False):
        g.click('nav [data-go=home]');g.click('[data-do=new]');g.fill('#q-client',n);g.click('[data-do=s2]');g.click('[data-flip=general]');g.fill('#q-gen','עבודה של '+n);g.fill('#q-gnet',str(price));u=''
        if send:g.click('.peek');g.click('[data-do=copy]');g.wait_for_timeout(1200);u=g.evaluate('navigator.clipboard.readText()').split()[-1]
        g.click('.back');return u
    def bk(g):
        g.click('nav [data-go=settings]');g.click('[data-do=bk]')
    def save(g,w,f):
        g.click(f'[data-bw={w}]')
        with g.expect_download() as d:g.click('[data-do=backup]')
        d.value.save_as(f);print('saved',d.value.suggested_filename);return json.load(open(f))
    def load(g,f,w):
        g.set_input_files('#bk-file',f);g.wait_for_selector('[data-do=restore]')
        if w:g.click(f'[data-br={w}]')
        g.click('[data-do=restore]');g.wait_for_selector('[data-do=unrestore]');print('  ',g.inner_text('#bk [role=status]'))
    names=lambda g:(g.click('nav [data-go=home]'),[a.replace('\n',' ')[2:] for a in g.locator('.q').all_inner_texts()])[1]
    g=mk('bk1');start(g,'כהן שיפוצים');g.click('nav [data-go=settings]');g.click('.navrow');g.click('[data-pt=cat] >> nth=0');g.click('[data-cadd="0"]');g.click('[data-pt=""]');g.fill('#p-p0','500')
    quote(g,'טיוטה',1000);u1=quote(g,'נשלחה',2000,True);u2=quote(g,'תיחתם',3000,True);g.click('nav [data-go=home]');g.click('nav [data-go=settings]');g.click('[data-do=demo]')
    bk(g);print(g.inner_text('#bk .s >> nth=0'));g.screenshot(path='/tmp/b1.png',full_page=True)
    a=save(g,'all','/tmp/all.json');q=save(g,'quotes','/tmp/q.json');r=save(g,'prices','/tmp/p.json')
    print('contents',[len(a['quotes']),len(a['prices']),'settings' in a],list(q),list(r),'demo in file',any(x.get('demo') for x in a['quotes']))
    # אחרי הגיבוי: לקוח חותם, מוחקים הכול, משנים מחיר
    k=mk('client');k.goto(u2);k.wait_for_selector('#sig');k.fill('#c-name','לקוח חתם');k.locator('#sig').scroll_into_view_if_needed();b=k.locator('#sig').bounding_box();k.mouse.move(b['x']+30,b['y']+50);k.mouse.down()
    for i in range(15):k.mouse.move(b['x']+30+i*10,b['y']+50+i%3*12)
    k.mouse.up();k.click('[data-do=approve]');k.wait_for_selector('.signed')
    bk_names=names(g);g.wait_for_timeout(500);g.click('nav [data-go=settings]');g.click('[data-do=undemo]');g.click('nav [data-go=home]');g.click('[data-menu] >> nth=0');g.click('[data-act=select]');g.click('[data-do=selall]');g.click('[data-do=seldel]');g.wait_for_timeout(1200);print('after delete',names(g))
    k.goto(u1);k.wait_for_selector('text=ההצעה לא זמינה')
    g.click('nav [data-go=settings]');g.click('.navrow');g.fill('#p-p0','900')
    bk(g);load(g,'/tmp/all.json','quotes');print('quotes only:',names(g));g.click('nav [data-go=settings]');g.click('.navrow');print('price untouched',g.input_value('#p-p0'))
    k.goto(u1);k.wait_for_selector('#sig');print('sent link works again')
    bk(g);load(g,'/tmp/p.json',None);print('disabled choices',g.locator('[data-br]:disabled').count());g.screenshot(path='/tmp/b2.png',full_page=True);g.click('[data-do=unrestore]');g.click('nav [data-go=settings]');g.click('.navrow');print('undo price',g.input_value('#p-p0'))
    bk(g);load(g,'/tmp/p.json',None);g.click('nav [data-go=settings]');g.click('.navrow');print('restored price',g.input_value('#p-p0'))
    bk(g);load(g,'/tmp/q.json',None)
    for bad in ['{}','x','{"app":"maestro","v":1}']:
        open('/tmp/bad.json','w').write(bad);g.set_input_files('#bk-file','/tmp/bad.json');g.wait_for_selector('text=זה לא קובץ גיבוי');print('bad file refused',g.locator('[data-do=restore]').count())
    evil=json.load(open('/tmp/all.json'));z=evil['quotes'][0];z.update(id='"><img src=x onerror=alert(1)>',status='draft',token='x"><b>',client='<img src=x onerror=alert(2)>',remind='"><i>');z['items']=[{'name':'<b>a','qty':'"x','price':-5}];evil['quotes'].append({'status':'__proto__','items':[]});evil['settings']['biz']['logo']='javascript:1';open('/tmp/evil.json','w').write(json.dumps(evil))
    g.on('dialog',lambda d:print('XSS!!'));g.set_input_files('#bk-file','/tmp/evil.json');g.click('[data-br=quotes]');g.click('[data-do=restore]');g.wait_for_timeout(1500);g.click('nav [data-go=home]');print('injected',g.locator('.list img,.list .q b b').count())
    g.wait_for_timeout(900);g.reload();g.wait_for_selector('.q');print('after reload',g.locator('.q').count())
    # חשבון אחר: הקישורים שייכים לראשון, ולכן ההצעה שנשלחה חוזרת כטיוטה
    h=mk('bk2');start(h,'עסק אחר');bk(h);load(h,'/tmp/all.json','all');print('other account',names(h),h.inner_text('h1'));k.goto(u1);k.wait_for_selector('#sig');print('first link intact')
