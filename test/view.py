from playwright.sync_api import sync_playwright as P
B='http://localhost:5000';O='/tmp/'
with P() as p:
    br=p.chromium.launch();mk=lambda:br.new_context(viewport={'width':390,'height':844},permissions=['clipboard-read','clipboard-write'],accept_downloads=True)
    def page(x,n):
        x.add_init_script("navigator.canShare=()=>false");x.route(lambda u:'localhost' not in u,lambda r:r.abort());g=x.new_page();g.on('pageerror',lambda e:print('ERR',n,e));return g
    o=mk();o.add_init_script("window.TEST_USER='view-owner'");g=page(o,'owner');c=g.click;g.goto(B);c('[data-do=signin]');c('.kindp');c('.go');g.fill('#b-name','כהן שיפוצים');g.fill('#b-phone','050-5550100');c('[data-ai=claude]');c('[data-do=enter]')
    c('[data-go=settings]');c('.navrow');c('[data-pt=pack]');c('[data-pack="0"]');print('title',g.input_value('#q-title'));g.fill('#q-client','רותי כהן');g.fill('#q-phone','050-5550111');g.screenshot(path=O+'1.png');c('[data-do=s2]')
    for i in range(12):g.fill(f'#i-p{i}',str(1234+i))
    g.screenshot(path=O+'2.png');c('[data-do=s3]');g.fill('#q-notes','הערה גלויה');g.screenshot(path=O+'3.png',full_page=True)
    c('.peek');print('full lines',g.locator('.paper .line').count());full=g.locator('.tot strong').last.inner_text();c('[data-step="3"]')
    c('[data-mode=general]');c('.peek');print('general lines',g.locator('.paper .line').count(),g.locator('.tot strong').last.inner_text()==full);g.screenshot(path=O+'4.png');c('[data-step="3"]')
    c('[data-mode=custom]');print('parts',g.locator('.cks .ck').all_inner_texts());c('#s-items');c('#s-desc');c('#s-notes');print([ (k,g.is_checked('#s-'+k)) for k in ['items','desc','qty','price','notes']]);g.screenshot(path=O+'5.png',full_page=True);c('.peek');t=g.inner_text('.paper');print('custom: unit price hidden',  '1,234' not in t,'notes hidden','הערה גלויה' not in t,'total same',full in t);g.screenshot(path=O+'6.png',full_page=True)
    c('[data-sh=image]');c('[data-sh=pdf]');got=[];g.on('download',lambda d:got.append(d));c('[data-do=share]');g.wait_for_selector('[role=status]');g.wait_for_timeout(700)
    for i,d in enumerate(got):d.save_as(O+f'd{i}'+('.pdf' if d.suggested_filename.endswith('pdf') else '.png'))
    print([d.suggested_filename for d in got])
    c('[data-do=copy]');g.wait_for_timeout(1200);url=g.evaluate('navigator.clipboard.readText()').split()[-1];print(g.evaluate('navigator.clipboard.readText()')[:70])
    x=mk();k=page(x,'client');seen=[];k.on('response',lambda r:seen.append(r) if '8080' in r.url else None);k.goto(url);k.wait_for_selector('#sig');b=k.content();print('client: price leaked','1,234' in b or '1234' in b,'notes leaked','הערה גלויה' in b,'total',full in k.inner_text('.paper'))
    raw=k.evaluate("async t=>{const r=await fetch('http://localhost:8080/v1/projects/demo-pro/databases/(default)/documents/links/'+t);return JSON.stringify(await r.json())}",url.split('/h/')[1]);print('raw doc: price',('1234' in raw),'notes','הערה גלויה' in raw)
    c('.back')
    for n in ['דני','אבי']:
        c('[data-do=new]');g.fill('#q-client',n);c('.back')
    print('ids',g.evaluate("[...document.querySelectorAll('[data-menu]')].map(b=>b.dataset.menu)"))
    c('[data-menu] >> nth=1');print('open menus',g.locator('.acts').count(),g.locator('.pop b').first.inner_text());g.screenshot(path=O+'7.png');g.keyboard.press('Escape');print('closed',g.locator('.acts').count());c('[data-menu] >> nth=0');c('[data-act=remind]');c('[data-remind] >> nth=0');print(g.inner_text('[role=status]'),g.locator('.acts').count(),g.evaluate('document.documentElement.scrollWidth'))
    c('[data-menu] >> nth=0');c('[data-act=del]');print(g.inner_text('[role=status]'),g.locator('.q').count())
    c('[data-do=new]');print('look remembered');g.fill('#q-client','א');c('[data-step="3"]');print(g.locator('[data-mode=custom]').get_attribute('aria-pressed'))
    y2=mk();h=page(y2,'slow');h.add_init_script("window.TEST_USER='slow'");h.route('**/google.firestore.v1.Firestore/**',lambda r:None);h.goto(B);h.click('[data-do=signin]');h.wait_for_selector('[data-do=reload]',timeout=15000);print('slow load offers retry')
    y3=mk();h=page(y3,'stale');n=[]
    def old(r):
        n.append(1);b=open('public/index.html',encoding='utf8').read();r.fulfill(body=b.replace('<div id="over"></div>','') if len(n)<9 else b,content_type='text/html')
    h.route(B+'/',old);h.goto(B+'/');h.wait_for_selector('[data-do=signin]');print('stale page recovers, loads',len(n))
