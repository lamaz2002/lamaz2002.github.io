from playwright.sync_api import sync_playwright

SECTIONS = ["#home", "#about", "#projects", "#stories", "#experience", "#skills", "#education", "#contact"]

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/chromium")
    page = browser.new_page(viewport={"width": 1280, "height": 900}, device_scale_factor=1)
    page.goto("http://localhost:3000/")
    page.wait_for_load_state("networkidle")
    page.wait_for_timeout(800)
    page.evaluate("document.querySelectorAll('.reveal').forEach(n => n.setAttribute('data-shown','true'))")
    page.wait_for_timeout(900)
    page.screenshot(path="tools/out/shot_hero.png")
    for sel in SECTIONS[1:]:
        el = page.query_selector(sel)
        if el:
            el.screenshot(path=f"tools/out/shot_{sel.strip('#')}.png")
            print("shot", sel)
    browser.close()