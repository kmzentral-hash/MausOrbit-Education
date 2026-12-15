import argparse
import os
import re
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument("--mobile", action="store_true")
args = parser.parse_args()
GAMES = (
    "Geometry Galaxy",
    "Money Galaxy",
    "Time Explorer",
    "Body Explorer",
    "Junior Science Lab",
    "Ocean Explorer",
    "Space Explorer",
    "Tierdetektiv",
    "Leseabenteuer",
    "English Galaxy",
)


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        channel=os.getenv("BROWSER_CHANNEL") or "msedge",
        args=["--enable-unsafe-swiftshader"],
    )
    try:
        page = browser.new_page(
            offline=True, has_touch=args.mobile, reduced_motion="no-preference",
            viewport={"width": 320, "height": 720} if args.mobile else {"width": 1440, "height": 900},
        )
        errors, network = [], []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("request", lambda q: network.append(q.url) if q.url.startswith(("http:","https:")) else None)
        page.goto((ROOT / "index.html").resolve().as_uri())
        for title in GAMES:
            page.locator(".game-card").filter(
                has=page.get_by_role("heading", name=title, exact=True)
            ).locator(".launch-btn").click()
            page.locator("#gameSetupStart").click()
            game = page.frame_locator("iframe")
            if title == "English Galaxy":
                game.locator("#btnStart").click()

            prompt = game.locator("#promptText" if title == "English Galaxy" else "#qText")
            expect(prompt).not_to_be_empty()
            runner = game.locator(".flying-choice-runner")
            expect(runner).to_have_count(1)
            lanes = runner.locator(".flying-choice-lane")
            expect(lanes).to_have_count(4)
            assert all(lane.is_enabled() for lane in lanes.all())
            expect(runner.locator(".flying-choice-lane.ok, .flying-choice-lane.err")).to_have_count(0)
            assert runner.evaluate("el => el.scrollWidth <= el.clientWidth + 2"), title
            initial_prompt = prompt.inner_text()
            animation = runner.locator(".flying-choice-lane").first.evaluate(
                "element => getComputedStyle(element).animationName"
            )
            assert animation == "mausorbit-answer-flyby", (title, animation)
            first_lane = lanes.first
            flight = first_lane.evaluate('''element => {
                const animation = element.getAnimations()[0];
                if (!animation) return null;
                const timing = animation.effect.getComputedTiming();
                animation.pause();
                animation.currentTime = timing.delay + 380;
                const nearHorizon = element.getBoundingClientRect();
                animation.currentTime = timing.endTime;
                const arrived = element.getBoundingClientRect();
                animation.finish();
                return { duration: timing.duration, travelled: (arrived.y + arrived.height / 2) - (nearHorizon.y + nearHorizon.height / 2),
                    initialWidth: nearHorizon.width, finalWidth: arrived.width };
            }''')
            assert flight and flight["duration"] >= 2000, (title, flight)
            assert flight["travelled"] >= (46 if args.mobile else 75), (title, flight)
            assert flight["initialWidth"] <= .65 * flight["finalWidth"], (title, flight)
            expect(runner.locator(".flying-choice-lane.ok, .flying-choice-lane.err")).to_have_count(0)

            if title == "Geometry Galaxy":
                first_lane = runner.locator(".flying-choice-lane").first
                first_lane.scroll_into_view_if_needed()
                if args.mobile:
                    first_lane.tap(position={"x": 8, "y": 8})
                else:
                    first_lane.focus()
                    expect(first_lane).to_be_focused()
                    first_lane.press("Enter")
                expect(first_lane).to_have_class(re.compile(r"\berr\b|\bok\b"))
                if "err" in first_lane.get_attribute("class"):
                    expect(prompt).to_have_text(initial_prompt)

            if title == "English Galaxy":
                page.emulate_media(reduced_motion="reduce")
                reduced_animation = runner.locator(".flying-choice-lane").first.evaluate(
                    "element => getComputedStyle(element).animationName"
                )
                assert reduced_animation == "none", reduced_animation
                expect(game.get_by_role("button", name="Einflug abspielen")).to_be_visible()
                game.get_by_role("button", name="Einflug abspielen").click()
                expect(runner).to_have_class(re.compile("manual-flight"))
                assert lanes.first.evaluate("el => getComputedStyle(el).animationName") == "mausorbit-answer-flyby"
                page.emulate_media(reduced_motion="no-preference")

            print(f"{title}: fixed prompt and four flying answer lanes")
            page.locator("#launcherCloseBtn").click()
            expect(page.locator("iframe")).to_have_count(0)
    finally:
        assert not errors, errors
        assert not network, network
        browser.close()
