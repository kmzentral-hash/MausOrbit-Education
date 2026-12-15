import os
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]
ARTIFACTS = Path(os.getenv("MAUSORBIT_TEST_ARTIFACTS", Path(__file__).resolve().parent / "artifacts"))
ARTIFACTS.mkdir(parents=True, exist_ok=True)
GAMES = ("Alphabet Racer.html", "dist/alphabet-racer.html")
VIEWPORTS = (
    {"width": 1500, "height": 940},
    {"width": 390, "height": 844},
)
SKINS = (
    ("galaxy-flight", "Galaxy Universe"),
    ("ocean", "Ozeanwelten"),
    ("desert", "Wüstenrennen"),
    ("rainbow", "Regenbogeninseln"),
    ("candy", "Candy World"),
)


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        channel=os.getenv("BROWSER_CHANNEL") or None,
        args=["--enable-unsafe-swiftshader"],
    )
    try:
        for game_path in GAMES:
            page = browser.new_page(offline=True, viewport=VIEWPORTS[0])
            errors = []
            requests = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.on("request", lambda request: requests.append(request.url))
            page.goto((ROOT / game_path).resolve().as_uri())

            expect(page.locator("#flightBackground")).to_have_js_property("naturalWidth", 1672)
            expect(page.locator("#worldGrid .select-card")).to_have_count(5)
            expect(page.locator("#worldGrid .select-card.selected .card-title")).to_have_text("Galaxy Universe")
            expect(page.locator("#worldGrid .world-preview-card img")).to_have_count(5)
            for index in range(5):
                expect(page.locator("#worldGrid .world-preview-card img").nth(index)).to_have_js_property("naturalWidth", 1672)
            page.screenshot(path=str(ARTIFACTS / "alphabet-racer-skin-selection.jpg"), type="jpeg", quality=86)

            for world_id, world_name in SKINS:
                page.locator("#worldGrid .world-preview-card").nth(
                    next(index for index, skin in enumerate(SKINS) if skin[0] == world_id)
                ).click()
                expect(page.locator("#worldGrid .select-card.selected .card-title")).to_have_text(world_name)
                page.get_by_role("button", name="Mission starten").click()
                expect(page.locator("#hud")).to_be_visible()
                expect(page.locator("body")).to_have_attribute("data-preview-world", world_id)
                page.wait_for_function("document.querySelector('#flightBackground').naturalWidth === 1672")
                page.locator("#flightBackground").evaluate("image => image.decode()")
                assert page.locator("#flightBackground").evaluate("image => [image.naturalWidth, image.naturalHeight]") == [1672, 941]
                assert page.locator("#flightBackground").evaluate(
                    "(image, id) => { const paths = { ocean: 'ocean.webp', desert: 'desert.webp', rainbow: 'rainbow.webp', candy: 'candy.webp' }; const embedded = id === 'galaxy-flight' ? window.__MAUSORBIT_ASSETS__?.galaxyReference : window.__MAUSORBIT_ASSETS__?.worldPreviews?.[id]; const fallback = new URL(id === 'galaxy-flight' ? './assets/alphabet-racer-galaxy-clean.webp' : `./assets/alphabet-skins/${paths[id]}`, document.baseURI).href; return image.src === (embedded || fallback); }",
                    world_id,
                )
                page.wait_for_timeout(250)
                page.screenshot(path=str(ARTIFACTS / f"alphabet-racer-skin-{world_id}.jpg"), type="jpeg", quality=86)
                page.locator("#btnPause").click()
                page.locator("#btnToMenu").click()
                expect(page.locator("#menuOverlay")).to_be_visible()
            page.locator("#worldGrid .world-preview-card").first.click()

            for viewport in VIEWPORTS:
                page.set_viewport_size(viewport)
                page.get_by_role("button", name="Mission starten").click()
                expect(page.locator("#hud")).to_be_visible()
                assert page.locator("body").get_attribute("data-preview-world") == "galaxy-flight"
                assert page.locator("#flightBackground").evaluate(
                    "image => [image.naturalWidth, image.naturalHeight]"
                ) == [1672, 941]

                page.locator("#btnPause").click()
                expect(page.locator("#pauseOverlay")).to_be_visible()
                page.locator("#btnResume").click()
                expect(page.locator("#pauseOverlay")).to_be_hidden()

                page.locator("body").press("p")
                expect(page.locator("#pauseOverlay")).to_be_visible()
                page.locator("body").press("Escape")
                expect(page.locator("#pauseOverlay")).to_be_hidden()

                # The menu button is available only while paused.
                page.locator("#btnPause").click()
                page.locator("#btnToMenu").click()
                expect(page.locator("#menuOverlay")).to_be_visible()
                assert page.locator("body").get_attribute("data-preview-world") is None

                page.get_by_role("button", name="Einstellungen").click()
                expect(page.locator("#settingsOverlay")).to_be_visible()
                page.locator("#optReducedMotion").check()
                page.locator("#btnCloseSettings").click()
                expect(page.locator("#settingsOverlay")).to_be_hidden()

                screenshot_name = "alphabet-racer-galaxy-desktop.jpg" if viewport == VIEWPORTS[0] else "alphabet-racer-galaxy-mobile.jpg"
                page.screenshot(path=str(ARTIFACTS / screenshot_name), type="jpeg", quality=86)
                page.reload()
                expect(page.locator("#worldGrid .select-card.selected .card-title")).to_have_text("Galaxy Universe")

            assert not errors, errors
            remote_requests = [url for url in requests if url.startswith(("http://", "https://"))]
            assert not remote_requests, remote_requests
            print(f"{game_path}: desktop/mobile launch, pause, keyboard controls, menu, settings and offline assets passed")
            page.close()
    finally:
        browser.close()
