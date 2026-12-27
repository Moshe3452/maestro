from playwright.sync_api import sync_playwright as P
from PIL import Image,ImageDraw,ImageFilter
import random
B='http://localhost:5000'
# "צילום" חותמת: דף אפרפר עם הצללה ורעש, וחותמת כחולה
im=Image.new('RGB',(1200,900));px=im.load();random.seed(1)
for y in range(900):
    for x in range(1200):v=225-int(x/80)-random.randint(0,6);px[x,y]=(v,v,v-6)
d=ImageDraw.Draw(im);d.rounded_rectangle((350,300,850,560),30,outline=(40,60,170),width=14);d.text((450,390),'COHEN 512345678',fill=(40,60,170),font_size=48);im.filter(ImageFilter.GaussianBlur(1)).save('/tmp/stamp.jpg');Image.new('RGB',(400,300),(240,240,240)).save('/tmp/blank.png')
with P() as p:
    br=p.chromium.launch();mk=lambda:br.new_context(viewport={'width':390,'height':844},permissions=['clipboard-read','clipboard-write'],accept_downloads=True)
    def page(x):
        x.add_init_script("window.TEST_USER='marks';navigator.canShare=()=>false;window.open=()=>({})");x.route(lambda u:'localhost' not in u,lambda r:r.abort());g=x.new_page();g.on('pageerror',lambda e:print('ERR',e));return g
    g=page(mk());c=g.click;g.goto(B);c('[data-do=signin]');c('.kindp');c('.go');g.fill('#b-name','כהן שיפוצים');c('[data-ai=claude]');c('[data-do=enter]');c('nav [data-go=settings]');g.fill('#b-no','2500')
    c('[data-do=pad]');c('[data-do=padok]');print('empty pad:',g.inner_text('[role=alert]'));g.locator('#sig').scroll_into_view_if_needed();r=g.locator('#sig').bounding_box();g.mouse.move(r['x']+80,r['y']+90);g.mouse.down()
    for i in range(30):g.mouse.move(r['x']+80+i*5,r['y']+90+(28 if i%6<3 else -28))
    g.mouse.up();c('[data-do=padok]');g.set_input_files('#mk-stamp','/tmp/blank.png');g.wait_for_selector('[role=alert]');print('blank:',g.inner_text('[role=alert]')[:30]);g.set_input_files('#mk-stamp','/tmp/stamp.jpg');g.wait_for_function("document.querySelectorAll('.mkv img').length===2");print('sizes',g.evaluate("[...document.querySelectorAll('.mkv img')].map(i=>[i.naturalWidth,i.naturalHeight,i.src.length])"));g.screenshot(path='/tmp/h1.png',full_page=True)
    c('nav [data-go=home]');c('[data-do=new]');g.fill('#q-client','רותי');c('[data-do=s2]');c('[data-flip=general]');g.fill('#q-gen','צביעת סלון');g.fill('#q-gnet','4000');c('[data-do=s3]');print('default off',g.is_checked('#m-sgn'),g.is_checked('#m-stm'));c('.peek');print('off',g.locator('.marks').count());c('[data-step="3"]');c('#m-sgn');c('#m-stm');g.screenshot(path='/tmp/h2.png',full_page=True);c('.peek');print('on',g.locator('.marks img').count());g.screenshot(path='/tmp/h3.png',full_page=True)
    c('[data-sh=image]')
    with g.expect_download() as dl:c('[data-do=share]')
    dl.value.save_as('/tmp/h4.png');print(dl.value.suggested_filename);g.wait_for_timeout(1000);c('[data-do=copy]');g.wait_for_timeout(1000);u=g.evaluate('navigator.clipboard.readText()').split()[-1];k=page(mk());k.goto(u);k.wait_for_selector('#sig');print('client sees',k.locator('.marks img').count())
    c('.back');c('nav [data-go=settings]');c('[data-unmark=stamp]');c('nav [data-go=home]');c('[data-open]');print('sent stays',g.locator('.marks img').count());c('.back');c('[data-do=new]');g.fill('#q-client','דן');c('[data-step="3"]');print('remembered',g.is_checked('#m-sgn'),'no stamp row',g.locator('#m-stm').count());g.wait_for_timeout(900);g.reload();g.wait_for_selector('.q');g.click('.q >> nth=1');print('after reload',g.locator('.marks img').count(),g.evaluate('document.documentElement.scrollWidth'))
