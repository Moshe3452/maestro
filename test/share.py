from playwright.sync_api import sync_playwright as P
B='http://localhost:5000'
MOCK="""window.TEST_USER='share';window.calls=[];window.open=u=>{calls.push('wa '+u);return {}};navigator.canShare=()=>true;
navigator.share=async d=>{calls.push('share '+(d.files||[]).map(f=>f.type+':'+(f.size>1000)).join(',')+' | '+d.text);if(window.abort){const e=new Error;e.name='AbortError';throw e}}"""
with P() as p:
    br=p.chromium.launch();x=br.new_context(viewport={'width':390,'height':844},permissions=['clipboard-read','clipboard-write']);x.add_init_script(MOCK);x.route(lambda u:'localhost' not in u,lambda r:r.abort());g=x.new_page();g.on('pageerror',lambda e:print('ERR',e));c=g.click
    last=lambda:g.evaluate("calls.pop()")
    def go():c('[data-do=share]');g.wait_for_function('calls.length>0');g.wait_for_timeout(300)
    g.goto(B);c('[data-do=signin]');c('.kindp');c('.go');g.fill('#b-name','כהן שיפוצים');c('[data-ai=claude]');c('[data-do=enter]');c('[data-do=new]');g.fill('#q-client','רותי');g.fill('#q-phone','050-5550111');c('[data-do=s2]');c('[data-flip=general]');g.fill('#q-gen','צביעת סלון');g.fill('#q-gnet','4000');c('.peek')
    print('buttons',g.locator('.share .go').count(),g.inner_text('.share .go'))
    c('[data-sh=image]');c('[data-sh=pdf]');g.evaluate('window.abort=1');go();last();print('cancel keeps draft',g.locator('[data-step="3"]').count());g.evaluate('window.abort=0')
    go();t=last();print('all three:',t[:60],'link' if '/h/' in t else 'NO LINK','|',g.inner_text('[role=status]'));g.screenshot(path='/tmp/s1.png',full_page=True)
    print('clipboard has link','/h/' in g.evaluate('navigator.clipboard.readText()'))
    c('[data-sh=link]');c('[data-sh=image]');go();t=last();print('pdf only:',t[:40],'LINK' if '/h/' in t else 'no link')
    c('[data-sh=image]');c('[data-sh=pdf]');go();print('image only:',last()[:40])
    c('[data-sh=link]');c('[data-sh=image]');go();print('link only, phone:',last()[:40])
    c('.back');c('[data-go=settings]');c('[data-do=demo]');c('.q >> nth=2');go();t=last();print('link only, no phone:',t[:10],'/h/' in t)
    c('.back');c('.q >> nth=4');print('signed sample, nothing chosen: disabled',g.locator('[data-do=share]').is_disabled());c('[data-sh=image]');go();print(last()[:30],g.evaluate('document.documentElement.scrollWidth'))
