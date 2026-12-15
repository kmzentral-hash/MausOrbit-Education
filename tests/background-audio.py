import os
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "dist" / "index.html"


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        channel=os.getenv("BROWSER_CHANNEL") or None,
        args=["--enable-unsafe-swiftshader"],
    )
    try:
        page = browser.new_page(offline=True, viewport={"width": 1440, "height": 900})
        errors = []
        requests = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("request", lambda request: requests.append(request.url))
        page.goto(INDEX.resolve().as_uri())

        audio = page.locator("#ambientBackgroundMusic")
        expect(audio).to_have_js_property("paused", True)
        expect(page.locator("#ambientMusicToggle")).to_be_disabled()
        expect(page.locator(".launch-btn")).to_have_count(17)
        tracks = page.evaluate("JSON.parse(document.querySelector('#game-soundtracks').textContent).map(track => track.id)")
        assert tracks == ["bouncing-square-bass", "pixel-bounce", "pixel-dash", "pixel-fun"]
        expect(page.locator("#ambientMusicTrackMode")).to_contain_text("Zufallsmodus")
        volume = page.locator("#ambientMusicVolume")
        expect(volume).to_have_value("100")
        expect(volume).to_have_attribute("max", "100")

        page.locator(".launch-btn").first.click()
        expect(page.locator("#gameSetupOverlay")).to_be_visible()
        page.locator("#gameSetupStart").click()
        expect(page.locator("#launcherOverlay")).to_have_class("launcher-overlay open")
        expect(page.locator("#ambientMusicControl").locator("#ambientMusicToggle")).to_be_enabled()
        page.wait_for_function("!document.querySelector('#ambientBackgroundMusic').paused", timeout=10000)
        expect(audio).to_have_js_property("loop", True)
        assert page.evaluate("document.querySelector('#ambientBackgroundMusic').volume") == 1
        assert page.evaluate("document.querySelector('#ambientBackgroundMusic').currentSrc.startsWith('data:audio/mpeg;base64,')")
        first_track_id = page.evaluate("() => { const source = document.querySelector('#ambientBackgroundMusic').currentSrc; return JSON.parse(document.querySelector('#game-soundtracks').textContent).find(track => source === `data:audio/mpeg;base64,${track.data}`).id; }")
        played_tracks = [first_track_id]

        volume.evaluate("element => { element.value = '7'; element.dispatchEvent(new Event('input', { bubbles: true })); }")
        assert page.evaluate("document.querySelector('#ambientBackgroundMusic').volume") == 0.07

        page.locator("#ambientMusicToggle").click()
        expect(audio).to_have_js_property("paused", True)
        page.locator("#ambientMusicToggle").click()
        page.wait_for_function("!document.querySelector('#ambientBackgroundMusic').paused", timeout=10000)

        page.locator("#launcherCloseBtn").click()
        expect(audio).to_have_js_property("paused", True)
        expect(page.locator("#ambientMusicToggle")).to_be_disabled()
        for launch_index in range(1, 4):
            page.locator(".launch-btn").nth(launch_index).click()
            expect(page.locator("#gameSetupOverlay")).to_be_visible()
            page.locator("#gameSetupStart").click()
            page.wait_for_function("!document.querySelector('#ambientBackgroundMusic').paused", timeout=10000)
            expect(audio).to_have_js_property("loop", True)
            track_id = page.evaluate("() => { const source = document.querySelector('#ambientBackgroundMusic').currentSrc; return JSON.parse(document.querySelector('#game-soundtracks').textContent).find(track => source === `data:audio/mpeg;base64,${track.data}`).id; }")
            assert track_id not in played_tracks, (played_tracks, track_id)
            played_tracks.append(track_id)
            page.locator("#launcherCloseBtn").click()
        assert set(played_tracks) == set(tracks)

        remote_requests = [url for url in requests if url.startswith(("http://", "https://"))]
        assert not remote_requests, remote_requests
        assert not errors, errors
        print("Ambient MP3: starts at 100%, randomized without repetition across four launches, volume control works, stops on close, and stays offline")
    finally:
        browser.close()
