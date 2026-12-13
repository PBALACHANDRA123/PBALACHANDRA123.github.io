"""Smoke-test public samples with Playwright. Set INCLUDE_MODEL=1 for a large download."""
import os, json
from urllib.parse import urljoin
from playwright.sync_api import sync_playwright

base = os.environ.get("DEMO_URL", "https://pbalachandra123.github.io/")
with sync_playwright() as runtime:
    browser = runtime.chromium.launch()
    page = browser.new_page(viewport={"width":390,"height":844})
    page.set_default_timeout(180000)
    page.goto(base)
    assert page.locator("#cards article").count() == 14
    clips = page.locator('#cards a[href$=".mp4"]').evaluate_all("links=>links.map(a=>a.href)")
    assert len(set(clips)) == 14
    for clip in clips:
        response = page.request.get(clip)
        assert response.ok and response.body()[4:8] == b"ftyp", clip
    page.goto(urljoin(base,"demos.html"))
    names = page.locator("option").evaluate_all("items=>items.map(x=>x.value)")
    assert len(names) == 14
    for name in names:
        if name == "multi-agent-langgraph-orchest-rator":
            continue
        page.select_option("#project",name)
        page.click("#run")
        page.wait_for_function("!document.querySelector('#run').disabled")
        assert page.inner_text("#status") == "Complete", name
        assert page.inner_text("#output").strip(), name
        print(name, "OK")
    page.goto(urljoin(base,"relay/"))
    expected = ["2 of 2", "0 of 1", "2 of 2"]
    if os.getenv("INCLUDE_MODEL") == "1":
        expected.append(None)
    for index, prefix in enumerate(expected):
        page.select_option("#preset",index=index)
        page.click("#run")
        page.wait_for_function("!document.querySelector('#run').disabled", timeout=300000)
        if prefix is None:
            assert page.locator("#output article").count() == 1, page.inner_text("#status")
            if page.inner_text("#output pre").strip() != json.loads(page.input_value("#payload"))["tasks"][0]["text"].strip():
                assert "Needs review" in page.inner_text("#output")
        else:
            assert page.inner_text("#status").startswith(prefix), page.inner_text("#status")
        print("Relay",index,"OK")
    browser.close()
