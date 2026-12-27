from playwright.sync_api import sync_playwright as P
B='http://localhost:5000';O='/tmp/'
with P() as p:
    br=p.chromium.launch();mk=lambda:br.new_context(viewport={'width':390,'height':844},permissions=['clipboard-read','clipboard-write'],accept_downloads=True)
    def page(x,n):
        x.route(lambda u:'localhost' not in u,lambda r:r.abort());g=x.new_page();g.on('pageerror',lambda e:print('ERR',n,e));return g
    o=mk();o.add_init_script("window.TEST_USER='more'");g=page(o,'owner');c=g.click;g.goto(B);c('[data-do=signin]');c('.kindp');c('.go');g.fill('#b-name','כהן שיפוצים');c('[data-ai=claude]');c('[data-do=enter]')
    c('[data-do=demo]');print('demo',g.locator('.q').count(),g.locator('.tag').all_inner_texts());g.screenshot(path=O+'m1.png',full_page=True)
    for i in range(5):
        c(f'.q >> nth={i}')
        if g.locator('.peek').count():c('.peek')
        print(i,g.locator('.tag,h1').first.inner_text(),'share' if g.locator('.share').count() else 'no share',g.locator('[data-sh]').count(),g.locator('.sheet > .bad').count())
        c('.back')
    c('.q >> nth=2');g.screenshot(path=O+'m5.png',full_page=True);c('[data-do=copy]');g.wait_for_timeout(1300);u=g.evaluate('navigator.clipboard.readText()').split()[-1];x=page(mk(),'demo client');x.goto(u);x.wait_for_selector('#sig');print('demo link opens','משפחת' in x.content() or 'דנה' in x.content());g.wait_for_selector('text=הלקוח פתח');print('demo opened seen')
    c('.back');c('.q >> nth=4');print('approved demo msg has link','/h/' in g.inner_text('.share .msg'));c('.back')
    c('[data-go=settings]');print('next no',g.input_value('#b-no'));g.fill('#b-no','2500');print(g.inner_text('#no-h'));g.screenshot(path=O+'m2.png',full_page=True);c('[data-go=home]')
    c('[data-do=new]');g.fill('#q-client','רותי');c('[data-do=s2]');c('[data-flip=general]');g.screenshot(path=O+'m3.png',full_page=True)
    c('[data-do=s3]');print('blocked:',g.inner_text('[role=alert]'));g.fill('#q-gen','צביעת סלון ושני חדרים');c('[data-do=s3]');print('blocked:',g.inner_text('[role=alert]'));g.fill('#q-gnet','4000');print('total',g.inner_text('#tot'),'alerts',g.locator('[role=alert]').count());g.screenshot(path=O+'m4.png',full_page=True)
    c('[data-do=s3]');c('[data-do=preview]');print('paper','צביעת סלון' in g.inner_text('.paper'),'הצעה 2500' in g.inner_text('.paper'),'4,720' in g.inner_text('.paper'));c('[data-do=copy]');g.wait_for_timeout(1300);u=g.evaluate('navigator.clipboard.readText()').split()[-1]
    k=page(mk(),'client');k.goto(u);k.wait_for_selector('#sig');t=k.inner_text('.paper');print('client','צביעת סלון' in t,'הצעה 2500' in t,'4,720' in t)
    c('.back');c('[data-do=new]');g.fill('#q-client','דן');c('[data-do=s2]');print('remembers general',g.locator('#q-gen').count());c('[data-fill="2"]');print('derived',g.input_value('#q-gen')[:40],'|',g.input_value('#q-gnet'));c('[data-flip=full]');print('items kept',g.locator('.it').count())
    for i in range(5):g.fill(f'#i-p{i}','100')
    c('[data-flip=general]');print('sum',g.input_value('#q-gnet'));g.fill('#q-gnet','900');c('[data-flip=full]');print(g.inner_text('#tot'));c('[data-flip=general]');print(g.inner_text('#tot'));c('[data-do=regen]');print(g.inner_text('#tot'))
    g.fill('#q-paste','```\nפתיחה: שלום.\nצביעת קירות | 80 | מ"ר | 35 | שתי שכבות\nלא כלול: תיקונים\n```');print('paste',g.inner_text('[role=status]'),g.input_value('#q-gen')[-20:]);c('[data-do=undo]');print('undo','צביעת קירות' in g.input_value('#q-gen'))
    c('.peek');print('no','הצעה 2501' in g.inner_text('.paper'));c('.back');c('[data-go=settings]');g.fill('#b-no','2500');print(g.inner_text('#no-h'));c('[data-do=undemo]');c('[data-go=home]');print('left',g.locator('.q').count());x.reload();x.wait_for_selector('text=ההצעה לא זמינה');print('demo link closed');g.wait_for_timeout(900);g.reload();g.wait_for_selector('.q');print('reload',g.locator('.q').count());c('[data-go=settings]');print('next',g.input_value('#b-no'),g.evaluate('document.documentElement.scrollWidth'))
