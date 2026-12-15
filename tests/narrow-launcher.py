"""Verify the mobile library/launcher exit on the isolated offline HTML."""
from pathlib import Path
from tempfile import TemporaryDirectory
import os

from playwright.sync_api import expect, sync_playwright

root = Path(__file__).resolve().parents[1]
with TemporaryDirectory() as work, sync_playwright() as pw:
    path = Path(work) / 'index.html'
    path.write_bytes((root / 'dist/index.html').read_bytes())
    browser = pw.chromium.launch(channel=os.getenv('BROWSER_CHANNEL', 'msedge'),
                                 args=['--enable-unsafe-swiftshader'])
    page = browser.new_page(offline=True, viewport={'width': 320, 'height': 720},
                            has_touch=True, reduced_motion='reduce')
    errors, network = [], []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('request', lambda request: network.append(request.url) if request.url.startswith(('http:', 'https:')) else None)
    page.goto(path.as_uri())
    launches = page.locator('.launch-btn')
    expect(launches).to_have_count(17)
    for i in range(17):
        launches.nth(i).tap()
        expect(page.locator('#gameSetupOverlay')).to_be_visible()
        page.locator('#gameSetupStart').tap()
        expect(page.locator('iframe')).to_have_attribute('sandbox', 'allow-scripts')
        exit_button = page.locator('#launcherCloseBtn')
        expect(exit_button).to_be_in_viewport(ratio=0.99)
        exit_button.tap()
        expect(page.locator('iframe')).to_have_count(0)
    assert not errors, errors
    assert not network, network
    browser.close()
print('PASS: all 17 launcher exits reached at 320 CSS px, emulated touch, no network/errors')

