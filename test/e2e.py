from playwright.sync_api import sync_playwright as P
B='http://localhost:5000'
ANS='```\nפתיחה: פתיחה.\nצביעת קירות | 80 | מ"ר | 35 | שתי שכבות\nלא כלול: תיקונים\n```'
with P() as p:
    br=p.chromium.launch();mk=lambda:br.new_context(viewport={'width':390,'height':844},permissions=['clipboard-read','clipboard-write'],accept_downloads=True)
    def page(x,n):
        x.route(lambda u:'localhost' not in u,lambda r:r.abort());g=x.new_page();g.on('pageerror',lambda e:print('ERR',n,e));g.on('console',lambda m:m.type=='error' and 'ERR_FAILED' not in m.text and print('LOG',n,m.text[:300]));return g
    o=mk();g=page(o,'owner');g.goto(B);g.click('[data-do=signin]');g.click('.kindp');g.click('.go');g.fill('#b-name','כהן שיפוצים');g.fill('#b-phone','050-5550100');g.click('[data-ai=claude]');g.click('[data-do=enter]')
    print('home',g.inner_text('h1'),g.locator('.q').count());g.screenshot(path='/home/claude/t/e1.png')
    g.click('[data-do=new]');g.fill('#q-client','רותי');g.fill('#q-phone','050-5550111');g.click('[data-do=s2]');g.fill('#q-paste',ANS);print('items',g.locator('.it').count(),g.input_value('#i-d0'));g.click('[data-do=s3]');g.click('[data-do=preview]');g.click('[data-do=copy]');g.wait_for_selector('[role=status]');g.wait_for_timeout(1200)
    url=g.evaluate('navigator.clipboard.readText()').split()[-1];print('link',len(url.split('/h/')[1]),g.inner_text('h1'));g.screenshot(path='/home/claude/t/e2.png',full_page=True)
    g.reload();g.wait_for_selector('.q');print('after reload',g.inner_text('h1'),g.locator('.q').count(),g.locator('.tag').all_inner_texts())
    c=mk();k=page(c,'client');k.goto(url);k.wait_for_selector('#sig');print('client',k.inner_text('h1'),k.title(),'back' if k.locator('.back').count() else 'no back','phone leaked' if '5550111' in k.content() else 'no leak')
    g.wait_for_selector('text=הלקוח פתח את ההצעה');print('owner sees opened')
    k.screenshot(path='/home/claude/t/e3.png',full_page=True)
    k.fill('#c-name','רותי כהן');k.locator('#sig').scroll_into_view_if_needed();r=k.locator('#sig').bounding_box();k.mouse.move(r['x']+50,r['y']+90);k.mouse.down()
    for i in range(20):k.mouse.move(r['x']+50+i*10,r['y']+90+(25 if i%4<2 else -25))
    k.mouse.up();k.click('[data-do=approve]');k.wait_for_selector('.signed');print('signed',k.inner_text('h1'))
    with k.expect_download() as d:k.click('[data-do=pdf]')
    print(d.value.suggested_filename)
    g.wait_for_selector('.tag.approved');print('owner sees',g.locator('.tag').all_inner_texts());g.screenshot(path='/home/claude/t/e4.png');g.wait_for_timeout(900);g.reload();g.wait_for_selector('.tag.approved');g.click('[data-open]');g.wait_for_selector('.signed img');print('signature kept')
    k.reload();k.wait_for_selector('.signed');print('client reload ok')
    # עריכה אחרי שליחה מבטלת את הקישור הישן
    g.click('.back');g.click('[data-menu]');g.click('[data-act=copy]');g.fill('#q-client','דני');g.click('.peek');g.click('[data-do=copy]');g.wait_for_selector('[role=status]');g.wait_for_timeout(900);u2=g.evaluate('navigator.clipboard.readText()').split()[-1];g.click('[data-do=reopen]');g.wait_for_timeout(1200)
    k.goto(u2);k.wait_for_selector('text=ההצעה לא זמינה');print('old link closed');k.goto(B+'/h/xyz');k.wait_for_selector('text=ההצעה לא זמינה')
    # עסק אחר לא רואה כלום
    z=mk();z.add_init_script("window.TEST_USER='two'");h=page(z,'other');h.goto(B);h.click('[data-do=signin]');h.wait_for_selector('.kindp');print('other business starts empty')
    g.click('.back');g.click('[data-go=settings]');g.click('[data-do=signout]');g.wait_for_selector('[data-do=signin]');print('signed out',g.evaluate('document.documentElement.scrollWidth'))
