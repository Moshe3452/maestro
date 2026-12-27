from playwright.sync_api import sync_playwright as P
B='http://localhost:5000'
with P() as p:
    br=p.chromium.launch();x=br.new_context(viewport={'width':390,'height':844},permissions=['clipboard-read','clipboard-write']);x.add_init_script("window.TEST_USER='about'");x.route(lambda u:'localhost' not in u,lambda r:r.abort());g=x.new_page();g.on('pageerror',lambda e:print('ERR',e));c=g.click
    val=lambda:g.input_value('#b-about');clip=lambda t:g.evaluate('t=>navigator.clipboard.writeText(t)',t)
    def jump():
        with x.expect_page() as q:c('#ajump')
        u=q.value.url;q.value.close();g.bring_to_front();g.wait_for_timeout(300);return u
    g.goto(B);c('[data-do=signin]');c('.kindp');c('.go');g.fill('#b-name','כהן שיפוצים');print('no assistant yet',g.locator('#ajump').count());c('[data-ai=claude]')
    c('#ajump');print('empty:',g.inner_text('.ab [role=alert]'));g.fill('#b-about','15 שנה, עובד לבד, מנקה');jump();t=g.evaluate('navigator.clipboard.readText()');print('prompt','15 שנה, עובד לבד, מנקה' in t,'כהן' in t,'|',g.inner_text('.ab [role=status]'));g.screenshot(path='/tmp/a1.png',full_page=True)
    c('[data-do=aclip]');g.wait_for_timeout(300);print('own prompt refused:',g.inner_text('.ab [role=alert]'),'|',val())
    clip('```\nאני עובד לבד כבר 15 שנה. בסוף כל יום אני מנקה.\n```');c('[data-do=aclip]');g.wait_for_timeout(300);print('taken:',val());c('[data-do=unabout]');print('undo:',val())
    jump();g.fill('#a-paste','הנה הנוסח:\n```text\nנוסח שני, ארוך מספיק.\n```\nבהצלחה');print('manual:',val(),'| paste closed',g.locator('#a-paste').count())
    # חזרה אוטומטית אחרי העתקה אצל העוזר
    c('[data-do=enter]');c('nav [data-go=settings]');jump();clip('"זה הנוסח השלישי של העסק שלי."');g.evaluate("dispatchEvent(new Event('focus'))");g.wait_for_timeout(400);print('auto:',val());g.screenshot(path='/tmp/a2.png',full_page=True)
    jump();g.wait_for_timeout(900);g.reload();g.wait_for_selector('#b-about');print('reopens at',g.inner_text('h1'),g.locator('#a-paste').count());clip('נוסח רביעי אחרי טעינה מחדש.');c('[data-do=aclip]');g.wait_for_timeout(300);g.wait_for_timeout(900);g.reload();g.wait_for_selector('.go');print('then home',g.inner_text('h1'))
    c('[data-do=new]');g.fill('#q-client','א');c('[data-do=s2]');print('in quote prompt','נוסח רביעי' in g.inner_html('#pr'))
    c('.back');c('nav [data-go=settings]')
    for v in ['https://claude.ai/share/abc-def','https://evil.com/chat/1','javascript:alert(1)','https://claude.ai/new']:g.fill('#ai-chat',v);print('refused:',g.inner_text('#ai-chat-h')[:45])
    g.fill('#ai-chat','https://claude.ai/project/0199-abcd?x=1');print(g.inner_text('#ai-chat-h'));g.wait_for_timeout(900);g.reload();g.wait_for_selector('.go');c('nav [data-go=settings]');print('kept',g.input_value('#ai-chat'),'href',g.get_attribute('#ajump','href'));u=jump();print('opens',u,'fresh line','זו בקשה חדשה' in g.evaluate('navigator.clipboard.readText()'));g.screenshot(path='/tmp/a2.png',full_page=True)
    c('nav [data-go=home]');c('[data-open]');print('quote opens there',g.get_attribute('#jump','href'));g.fill('#q-text','צבע לסלון')
    with x.expect_page() as q:c('#jump')
    q.value.close();g.bring_to_front();g.wait_for_timeout(900);g.reload();g.wait_for_selector('#q-paste');print('reload while at assistant: back in quote',g.input_value('#q-text'))
    c('.back');c('nav [data-go=settings]');c('[data-ai=chatgpt]');print('per assistant',repr(g.input_value('#ai-chat')));u=jump();c('[data-how=none]');print('none hides',g.locator('#ajump').count(),g.evaluate('document.documentElement.scrollWidth'))
