from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/chromium")

    # desktop dark mode
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    page.goto("http://localhost:3000/")
    page.wait_for_load_state("networkidle")
    page.evaluate("document.querySelectorAll('.reveal').forEach(n => n.setAttribute('data-shown','true'))")
    page.click('button[aria-label="وضع الليل"]')
    page.wait_for_timeout(900)
    page.screenshot(path="tools/out/v_dark_hero.png")
    page.locator("#projects").screenshot(path="tools/out/v_dark_projects.png")

    # english
    page.click('button[aria-label="بدّل اللغة"]')
    page.wait_for_timeout(900)
    page.screenshot(path="tools/out/v_en_hero.png")
    page.locator("#projects").screenshot(path="tools/out/v_en_projects.png")

    # project dialog in english
    page.locator("#projects button").first.click()
    page.wait_for_timeout(700)
    page.screenshot(path="tools/out/v_dialog.png")
    page.keyboard.press("Escape")
    page.wait_for_timeout(300)

    # menu button display check
    display = page.evaluate("""() => {
      const btn = document.querySelector('header button[aria-controls="mobile-nav"]');
      return btn ? getComputedStyle(btn).display : 'missing';
    }""")
    print("menu display @1280:", display)

    # mobile
    m = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, device_scale_factor=2)
    m.goto("http://localhost:3000/")
    m.wait_for_load_state("networkidle")
    m.evaluate("document.querySelectorAll('.reveal').forEach(n => n.setAttribute('data-shown','true'))")
    m.wait_for_timeout(700)
    m.screenshot(path="tools/out/m_hero.png")
    m.screenshot(path="tools/out/m_full.png", full_page=True)
    print("menu display @390:", m.evaluate("""() => {
      const btn = document.querySelector('header button[aria-controls="mobile-nav"]');
      return btn ? getComputedStyle(btn).display : 'missing';
    }"""))

    browser.close()