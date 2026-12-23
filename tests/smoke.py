import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

url = sys.argv[1] if len(sys.argv) > 1 else (Path(__file__).resolve().parents[1] / 'index.html').as_uri()
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    page = browser.new_page(reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda err: errors.append(str(err)))
    page.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
    page.set_default_timeout(6000)
    page.goto(url, wait_until='networkidle')
    page.wait_for_selector('.card')
    count = page.locator('.card').count()
    assert count >= 3
    for index in range(-1, count):
        if index >= 0:
            card = page.locator('.card').nth(index)
            name = card.locator('h3').inner_text()
            card.click()
            assert page.locator('.case h1').inner_text() == name
            page.reload(wait_until='networkidle')
            assert page.locator('.flow li').count() == 3
            shots = page.locator('.shot')
            assert shots.count() == 3
            for j in range(3):
                shots.nth(j).click()
                assert page.locator('dialog[open] img').get_attribute('src') == shots.nth(j).locator('img').get_attribute('src')
                page.locator('.forward').click()
                assert page.locator('dialog img').get_attribute('src') == shots.nth((j+1)%3).locator('img').get_attribute('src')
                page.keyboard.press('ArrowLeft')
                page.keyboard.press('Escape')
                assert not page.locator('dialog').is_visible()
        for lang in ['en', 'zh-Hans', 'th']:
            page.click(f'button[lang="{lang}"]')
            assert page.locator('html').get_attribute('lang') == lang
            for dark in [False, True]:
                page.click('#theme')
                assert page.evaluate('document.documentElement.classList.contains("dark")') == dark
                for width in [320, 375, 768, 1024, 1440]:
                    page.set_viewport_size({'width':width, 'height':900})
                    page.evaluate('document.fonts.ready')
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (index, lang, width)
        page.evaluate('Promise.all([...document.querySelectorAll("img[src]")].map(i=>i.decode()))')
        if index >= 0:
            page.click('.next')
            assert page.locator('.case h1').inner_text() != name
            page.click('.back')
            page.wait_for_selector('#work .card')
    page.goto(url+'?project=unknown')
    page.click('.back')
    page.wait_for_selector('.card')
    assert not errors, errors
    print('PASS:', count, 'projects, 3 languages, 2 themes, 5 widths')
    browser.close()
