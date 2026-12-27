from playwright.sync_api import sync_playwright as P
svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%"><rect width="512" height="512" fill="#10363b"/><rect x="146" y="118" width="220" height="394" fill="#2a5960"/><rect x="318" y="118" width="48" height="394" fill="#1c4a50"/><rect x="132" y="104" width="248" height="26" rx="10" fill="#3d7a72"/><g fill="#ffc46b"><rect x="174" y="160" width="68" height="78" rx="9"/><rect x="270" y="160" width="68" height="78" rx="9"/><rect x="174" y="270" width="68" height="78" rx="9"/></g><rect x="270" y="270" width="68" height="78" rx="9" fill="#10363b"/><path d="M270 309h68v30a9 9 0 0 1-9 9h-50a9 9 0 0 1-9-9z" fill="#ffc46b"/></svg>'
with P() as p:
    b=p.chromium.launch()
    for n in(192,512):
        g=b.new_page(viewport={'width':n,'height':n});g.set_content('<body style="margin:0">'+svg);g.screenshot(path=f'public/icon-{n}.png')
