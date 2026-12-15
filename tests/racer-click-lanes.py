import os
from pathlib import Path

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
GAMES = (
    ("Alphabet Racer.html", "canvas#gameCanvas"),
    ("Mathematik Racer.html", "canvas#gameCanvas"),
)


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        channel=os.getenv("BROWSER_CHANNEL") or "msedge",
        args=["--enable-unsafe-swiftshader"],
    )
    try:
        for game_path, canvas_selector in GAMES:
            page = browser.new_page(offline=True, viewport={"width": 1200, "height": 800})
            page.goto((ROOT / game_path).resolve().as_uri())
            page.evaluate("""() => {
              const button = document.querySelector('#btnStart');
              button.addEventListener('click', () => {
                const sequence = [0.01, 0.2, 0.41, 0.81, 0.61, 0.3, 0.7, 0.5];
                let index = 0;
                const restoreRandom = Math.random;
                Math.random = () => sequence[index++ % sequence.length];
                setTimeout(() => { Math.random = restoreRandom; }, 0);
              }, { capture: true, once: true });
            }""")
            page.locator("#btnStart").click()

            canvas = page.locator(canvas_selector)
            bounds = canvas.bounding_box()
            assert bounds, f"{game_path}: canvas has no layout box"

            # Seeded first wave uses lane 0 for the target and lane 2 for a distractor.
            # Click at the very top of each lane, far from the symbols' projected positions.
            page.mouse.click(bounds["x"] + bounds["width"] * 0.5, bounds["y"] + 2)
            if game_path.startswith("Alphabet"):
                page.locator("#toast").wait_for(state="visible")
                assert "Das war" in page.locator("#toast").inner_text()
                page.mouse.click(bounds["x"] + bounds["width"] * 0.1, bounds["y"] + 2)
                page.wait_for_function("document.querySelector('#hudHits').textContent === '1'")
            else:
                page.locator("#toast").wait_for(state="visible")
                assert "Nicht ganz" in page.locator("#toast").inner_text()
                page.mouse.click(bounds["x"] + bounds["width"] * 0.1, bounds["y"] + 2)
                page.wait_for_function("document.querySelector('#progressBarFill').style.width !== '0%'")
            print(f"{game_path}: far-lane mouse clicks recorded wrong and correct targets")
            page.close()
    finally:
        browser.close()
