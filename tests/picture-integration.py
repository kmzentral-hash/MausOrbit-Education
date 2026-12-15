"""Offline browser acceptance of the picture integration, using the shipped HTML."""
import argparse
import os
import re
from pathlib import Path
from tempfile import TemporaryDirectory

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]
PICTURE = "img[data-education-picture]"
parser = argparse.ArgumentParser()
parser.add_argument("game", nargs="?", choices=("words", "memory", "stories", "feelings"))
parser.add_argument("--mobile", action="store_true")
args = parser.parse_args()


def expect_picture(picture, asset_id=None):
    expect(picture).to_have_count(1)
    if asset_id:
        expect(picture).to_have_attribute("data-education-picture", asset_id)
    expect(picture).to_have_attribute("alt", "")
    expect(picture).to_be_visible()
    picture.evaluate(
        """async img => {
          if (!img.complete) await img.decode();
          if (!img.naturalWidth || !img.src.startsWith('data:image/')) {
            throw new Error('Picture did not load from the offline build');
          }
        }"""
    )


with TemporaryDirectory() as directory, sync_playwright() as pw:
    artifact = Path(directory) / "index.html"
    artifact.write_bytes((ROOT / "dist" / "index.html").read_bytes())
    browser = pw.chromium.launch(
        channel=os.getenv("BROWSER_CHANNEL", "msedge"),
        args=["--enable-unsafe-swiftshader"],
    )
    page = browser.new_page(
        offline=True,
        viewport={"width": 390 if args.mobile else 1440, "height": 844 if args.mobile else 900},
        reduced_motion="reduce",
        has_touch=args.mobile,
    )
    requests, errors = [], []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("request", lambda request: requests.append(request.url))
    page.goto(artifact.as_uri())

    def open_game(title, grade, rounds=None):
        page.locator("#learnerClass").select_option(str(grade))
        page.locator(".game-card").filter(
            has=page.get_by_role("heading", name=title, exact=True),
        ).locator(".launch-btn").click()
        expect(page.locator("#gameSetupOverlay")).to_be_visible()
        if rounds:
            page.locator("#gameSetupExtraSelect").select_option(str(rounds))
        page.locator("#gameSetupStart").click()
        expect(page.locator("iframe")).to_have_attribute("sandbox", "allow-scripts")
        return page.frame_locator("iframe")

    def close_game():
        page.locator("#launcherCloseBtn").click()
        expect(page.locator("iframe")).to_have_count(0)

    def verify_words():
        words = open_game("W\u00f6rter Racer", 2)
        for word, picture_id in [("Apfel", "V-A"), ("Garten", None)]:
            words.locator("#btnPause").click()
            words.locator("#btnToMenu").click()
            words.locator("#levelGrid .select-card").nth(1).click()
            words.locator("#optWordFilter").fill(word)
            words.locator("#btnStart").click()
            box = words.locator("#pictureBox")
            if picture_id:
                expect_picture(box.locator(PICTURE), picture_id)
            else:
                expect(box.locator(PICTURE)).to_have_count(0)
                expect(box.locator("svg")).to_have_count(1)
        close_game()

    def verify_memory():
        memory = open_game("Memory Galaxy", 2)
        memory.locator("#levelGrid .card").nth(0).click()
        memory.locator("#btnStart").click()
        cards = memory.locator("#board .mem-card")
        expect(cards).to_have_count(12)
        expect(memory.locator(PICTURE)).to_have_count(0)
        picture_card = memory.locator('#board .mem-card:not([data-pair-id="3"])').first
        expect(picture_card).to_have_attribute("aria-label", re.compile("verdeckt"))
        if args.mobile:
            picture_card.tap()
        else:
            picture_card.focus()
            picture_card.press("Enter")
            expect(picture_card).to_be_focused()
        expect_picture(picture_card.locator(PICTURE))
        expect(picture_card).to_have_attribute("aria-label", re.compile(r"Karte \d+: .+"))
        expect(memory.locator(PICTURE)).to_have_count(1)
        memory.locator("#btnMenu").click()
        memory.locator("#levelGrid .card").nth(2).click()
        memory.locator("#btnStart").click()
        expect(cards).to_have_count(16)
        cards.first.click()
        expect(memory.locator(PICTURE)).to_have_count(0)
        close_game()

    def verify_stories():
        stories = open_game("Leseabenteuer", 3, 50)
        pictures = stories.locator(PICTURE)
        lanes = stories.locator("#opts .flying-choice-lane")
        rendered = set()
        for idx in range(50):
            expect(stories.locator("#roundEl")).to_have_text(f"Runde {idx + 1}/50")
            expect(pictures).to_have_count(0)
            q = stories.locator("#qText").inner_text()
            for answer in range(4):
                lanes.nth(answer).press("Enter")
                if "ok" in (stories.locator("#fb").get_attribute("class") or "").split():
                    break
            else:
                raise AssertionError(f"No correct choice found: {q}")
            expect_picture(pictures)
            asset_id = pictures.get_attribute("data-education-picture")
            assert asset_id in {f"L{i:02}" for i in range(1,11)}, (asset_id,q)
            expected = {"Mila":"L01","Ben hilft":"L02","Pia":"L08","Malik":"L09"}
            for name, image in expected.items():
                if name in q:
                    assert asset_id == image, (asset_id,q)
            rendered.add(asset_id)
            expect(stories.locator("#continueStory")).to_be_focused()
            stories.locator("#continueStory").press("Enter")
        expect(stories.locator("#restartBtn")).to_be_visible()
        assert len(rendered) == 10, rendered
        close_game()

    def verify_feelings():
        feelings = open_game("Insel der Gef\u00fchle", 2)
        expect(feelings.locator("#profileEl")).to_have_text("Klasse 2")
        expect(feelings.locator("#roundEl")).to_have_text("Situation 1/13")
        shown = set()
        for idx in range(13):
            expect(feelings.locator("#roundEl")).to_have_text(f"Situation {idx + 1}/13")
            picture = feelings.locator(PICTURE)
            if picture.count():
                expect_picture(picture)
                asset_id = picture.get_attribute("data-education-picture")
                assert asset_id in {"GE-g2-01", "GE-g2-07", "GE-g2-12"}, asset_id
                shown.add(asset_id)
            feelings.locator("#opts button").first.press("Enter")
            expect(feelings.locator("#fb")).to_contain_text("M\u00f6glichkeit")
            expect(feelings.locator("#nextBtn")).to_be_focused()
            feelings.locator("#nextBtn").press("Enter")
        assert shown == {"GE-g2-01", "GE-g2-07", "GE-g2-12"}, shown
        expect(feelings.locator("#fb")).to_contain_text("keine Punkte")
        expect(feelings.locator("#restartBtn")).to_be_visible()
        close_game()

    for name, verify in (
        ("words", verify_words), ("memory", verify_memory),
        ("stories", verify_stories), ("feelings", verify_feelings),
    ):
        if not args.game or args.game == name:
            verify()
            print(f"PASS {name}")
    assert not errors, errors
    assert not any(url.startswith(("http://", "https://")) for url in requests), requests
    browser.close()

