import json
from playwright.sync_api import sync_playwright as P
B='http://localhost:5000'
QUOTE='```\nפתיחה: שלום, זו הצעה לצביעת הבית.\nצביעת סלון | 1 | קומפלט | 1800 | סתימת חורים ושתי שכבות.\nצביעת מטבח | 1 | קומפלט | ? | ניקוי שומן וצבע רחיץ.\nמהלך העבודה: כיסוי, תיקונים, צבע.\nלא כלול: צבע לדלתות\n```'
MOCK="window.TEST_USER='ask';window.reqs=[];window.mode='ok';window.mockGem=async m=>{reqs.push(m);await new Promise(r=>setTimeout(r,300));if(mode==='slow')await new Promise(()=>{});if(mode==='limit')throw Object.assign(new Error,{code:'limit'});return m.at(-1).text.includes('החזר הכול בתוך בלוק')?"+json.dumps(QUOTE)+":m.length>1?'נוסח קצר.':'**נוסח** ארוך ומלא של השדה <b>x</b>.'}"
with P() as p:
    br=p.chromium.launch();x=br.new_context(viewport={'width':390,'height':844});x.add_init_script(MOCK);seen=[]
    def net(r):
        u=r.request.url;h=r.request.headers;seen.append((u,h,r.request.post_data));ok=lambda d,s=200:r.fulfill(status=s,json=d,headers={'access-control-allow-origin':'*','access-control-allow-headers':'*'})
        if r.request.method=='OPTIONS':return ok({})
        k=h.get('x-goog-api-key') or h.get('x-api-key') or h.get('authorization','')
        if 'bad' in k:return ok({'error':{'message':'API key not valid'}},400 if 'google' in u else 401)
        if 'poor' in k and r.request.method=='POST':return ok({'error':{'message':'Your credit balance is too low'}},400)
        if r.request.method=='GET':return ok({'data':[]})
        if 'googleapis' in u:return ok({'candidates':[{'content':{'parts':[{'text':'חשיבה','thought':True},{'text':'מגמיני'}]}}]})
        if 'anthropic' in u:return ok({'content':[{'type':'text','text':'מקלוד'}]})
        return ok({'output':[{'type':'reasoning'},{'content':[{'type':'output_text','text':'מצ׳אט'}]}]})
    x.route(lambda u:'localhost' not in u,lambda r:net(r) if any(k in r.request.url for k in ['generativelanguage','anthropic','openai']) else r.abort())
    g=x.new_page();g.on('pageerror',lambda e:print('ERR',e));c=g.click;val=g.input_value;al=lambda:g.inner_text('.pop [role=alert]')
    done=lambda:g.wait_for_selector('.draft')
    g.goto(B);c('[data-do=signin]');c('.kindp');c('.go');g.fill('#b-name','כהן שיפוצים');c('[data-how=gem]');g.screenshot(path='/tmp/k0.png',full_page=True)
    c('[data-ask=about]');print('about empty:',al());g.keyboard.press('Escape');g.fill('#b-about','15 שנה');c('[data-ask=about]');done();c('[data-do=askin]');print('about:',val('#b-about'));c('[data-do=unabout]');print('undo:',val('#b-about'));c('[data-do=enter]')
    c('[data-do=new]');g.fill('#q-client','רותי סודית');c('[data-do=s2]');c('[data-ask=quote]');print('quote empty:',al());c('[data-do=askx] >> nth=1');g.fill('#q-text','לצבוע סלון ומטבח, סלון 1800');c('[data-ask=quote]');g.wait_for_selector('.think');g.screenshot(path='/tmp/k1.png');done();g.screenshot(path='/tmp/k2.png');c('[data-do=askin]');print('items',g.locator('.it').count(),g.inner_text('[role=status]'))
    g.screenshot(path='/tmp/k3.png',full_page=True)
    c('[data-ask=desc][data-n="1"]');done();print('html escaped',g.locator('.draft b').count());g.fill('#ask-c','קצר יותר');c('[data-do=askmore]');g.wait_for_selector('text=נוסח קצר.');c('[data-do=askin]');print('desc:',val('#i-d0')[:12],'|',val('#i-d1'));c('[data-do=unfill]');print('undo:',val('#i-d1'))
    r=g.evaluate('reqs');print('client name sent','סודית' in json.dumps(r,ensure_ascii=False),'turns',[len(m) for m in r])
    c('[data-step="3"]')
    for f in ['intro','plan','excl','notes']:c(f'[data-ask={f}]');done();c('[data-do=askin]');print(f,val('#q-'+f)[:12],end=' ; ')
    print();c('[data-step="2"]');c('[data-flip=general]');c('[data-ask=gen]');done();c('[data-do=askin]');print('gen',val('#q-gen')[:10]);c('[data-do=unfill]');print('gen undo',val('#q-gen')[:22])
    g.evaluate("mode='limit'");c('[data-ask=gen]');g.wait_for_selector('.pop [role=alert]');print('error:',al());g.evaluate("mode='slow'");c('[data-do=askagain]');g.wait_for_selector('.think');c('[data-do=askx] >> nth=1');print('closed while busy',g.locator('.over').count());g.evaluate("mode='ok'")
    c('.back');c('nav [data-go=settings]');print(g.inner_text('.hows + .s')[:40])
    # טוקן
    c('[data-how=key]')
    for k,out in [('gemini','מגמיני'),('claude','מקלוד'),('openai','מצ׳אט')]:
        c(f'[data-kp={k}]')
        if k=='claude':g.screenshot(path='/tmp/k4.png',full_page=True)
        g.fill('#ai-key','bad-'+'x'*30);c('[data-do=keysave]');g.wait_for_selector('.look [role=alert]');e=g.inner_text('.look [role=alert]');g.fill('#ai-key',k+'-good-'+'y'*30+'7Q2z');c('[data-do=keysave]');g.wait_for_selector('.look [role=status]');print(k,'| bad:',e[:20],'| good:',g.inner_text('.look [role=status]')[:12],end=' | ')
        c('[data-ask=about]');done();print(g.inner_text('.draft'));c('[data-do=askx] >> nth=1')
    print('models',[json.loads(b)['model'] if '"model"' in b else u.split('/')[-1] for u,h,b in seen if b],'referrer',[h.get('referer') for u,h,b in seen][:1])
    c('[data-do=keydel]');c('[data-ask=about]');print('no key:',al());c('.pop [data-go=settings]');g.fill('#ai-key','poor-'+'z'*30);c('[data-do=keysave]');g.wait_for_selector('.look [role=status]');c('[data-ask=about]');g.wait_for_selector('.pop [role=alert]');print('no credit:',al());c('[data-do=askx] >> nth=1')
    c('[data-do=bk]')
    with g.expect_download() as d:c('[data-do=backup]')
    d.value.save_as('/tmp/kb.json');print('key in backup','zzzz' in open('/tmp/kb.json').read(),'key in cloud','zzzz' in g.evaluate("async()=>{const r=await fetch('http://localhost:8080/v1/projects/demo-pro/databases/(default)/documents/biz',{headers:{Authorization:'Bearer owner'}});return JSON.stringify(await r.json())}"))
    g.wait_for_timeout(800);g.reload();g.wait_for_selector('.go');c('nav [data-go=settings]');print('kept after reload',g.locator('[data-do=keytest]').count(),g.evaluate('document.documentElement.scrollWidth'));c('[data-do=signout]');g.wait_for_selector('[data-do=signin]');print('after sign out',g.evaluate("localStorage.getItem('pro-keys')"))
