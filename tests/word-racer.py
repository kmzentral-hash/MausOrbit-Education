from pathlib import Path
from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(channel="msedge", args=["--enable-unsafe-swiftshader"])
    page = browser.new_page(offline=True, viewport={"width": 1440, "height": 900})
    errors, requests = [], []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("request", lambda request: requests.append(request.url))
    page.add_init_script("""(() => {
      window.__spokenWords = [];
      Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: {
        getVoices: () => [{ lang: 'de-DE', localService: true }],
        cancel: () => {}, speak: utterance => window.__spokenWords.push(utterance.text)
      }});
      window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
    })();""")
    try:
        page.goto((ROOT / "index.html").as_uri())
        page.locator("#learnerClass").select_option("2")
        page.locator(".game-card").filter(has=page.get_by_role("heading", name="Wörter Racer", exact=True)).locator(".launch-btn").click()
        expect(page.locator("#gameSetupOverlay")).to_be_visible()
        page.locator("#gameSetupStart").click()
        game = page.frame_locator("iframe")
        expect(game.locator("#hud")).to_be_visible()
        expect(game.locator("#menuOverlay")).to_be_hidden()
        assert game.locator("body").evaluate("() => window.__MAUSORBIT_LEARNER_PROFILE__?.grade === 2")
        assert game.locator("body").evaluate("() => document.querySelectorAll('#levelGrid .selected').length === 1")

        game.locator("#btnPause").click()
        game.locator("#btnToMenu").click()
        game.locator("#levelGrid .select-card").nth(0).click()
        game.locator("#optRoundCount").select_option("50")
        game.locator("#optWordFilter").fill("")
        game.locator("#btnStart").click()
        expect(game.locator("#hudProgress")).to_have_text("1 / 50")
        assert game.locator("body").evaluate("body => { const words=JSON.parse(body.dataset.roundWords); return words.length === 50 && new Set(words).size === 50; }")

        game.locator("#btnPause").click()
        game.locator("#btnToMenu").click()
        game.locator("#levelGrid .select-card").nth(1).click()
        game.locator("#optMode").select_option("handwriting")
        game.locator("#optFont").select_option("cursive")
        game.locator("#optItems").select_option("8")
        game.locator("#optWordFilter").fill("Garten")
        game.locator("#btnStart").click()
        expect(game.locator("#hud")).to_be_visible()
        expect(game.locator("#syllableHint")).to_have_text("Gar-ten")
        expect(game.locator("#slotsRow .syllable-divider")).to_have_count(1)
        expect(game.locator("#poolRow .letter-orb")).to_have_count(14)
        expect(game.locator("body")).to_have_attribute("data-writing", "true")
        assert game.locator("body").evaluate("async () => { await document.fonts.load('32px MausOrbitCaveat'); return document.fonts.check('32px MausOrbitCaveat', 'Garten'); }")
        game.locator("#btnSpeak").click()
        assert game.locator("body").evaluate("() => window.__spokenWords.includes('Garten')")

        game.locator("#btnPause").click()
        game.locator("#btnToMenu").click()
        game.locator("#optMode").select_option("lower")
        game.locator("#optFont").select_option("system")
        game.locator("#optUpperOnly").uncheck()
        game.locator("#optItems").select_option("4")
        game.locator("#optWordFilter").fill("Garten")
        game.locator("#btnStart").click()
        expect(game.locator("#poolRow .letter-orb")).to_have_count(10)
        assert game.locator("#poolRow .letter-orb").evaluate_all("buttons => buttons.every(button => button.textContent === button.textContent.toLocaleLowerCase('de'))")
        expect(game.locator("#scoreStat")).to_be_hidden()

        game.locator("#btnPause").click()
        game.locator("#btnToMenu").click()
        game.locator("#optMode").select_option("syllable-build")
        game.locator("#optItems").select_option("4")
        game.locator("#optWordFilter").fill("Garten")
        game.locator("#btnStart").click()
        expect(game.locator("#slotsRow .syllable-piece")).to_have_count(2)
        expect(game.locator("#poolRow .letter-orb")).to_have_count(6)
        game.get_by_role("button", name="Gar", exact=True).click()
        game.get_by_role("button", name="ten", exact=True).click()
        expect(game.locator("#resultOverlay")).to_be_visible()
        game.locator("#btnResultMenu").click()

        game.locator("#optMode").select_option("missing")
        game.locator("#btnStart").click()
        expect(game.locator("#slotsRow .word-slot.prefilled")).to_have_count(3)
        expect(game.locator("#poolRow .letter-orb")).to_have_count(7)
        for letter in ("a", "t", "n"):
            game.get_by_role("button", name=letter, exact=True).first.click()
        expect(game.locator("#resultOverlay")).to_be_visible()
        game.locator("#btnResultMenu").click()

        game.locator("#optSpeech").check()
        game.locator("#optMute").uncheck()
        game.locator("#optMode").select_option("sounds")
        game.locator("#optContrast").check()
        game.locator("#optLargeText").check()
        game.locator("#optReducedMotion").check()
        game.locator("#optNoScore").uncheck()
        game.locator("#optFont").select_option("serif")
        game.locator("#btnStart").click()
        assert game.locator("body").evaluate("() => window.__spokenWords.includes('Garten')")
        expect(game.locator("body")).to_have_class(__import__('re').compile(r".*high-contrast.*large-text.*"))
        expect(game.locator("#scoreStat")).to_be_visible()
        assert "Georgia" in game.locator("body").evaluate("element => getComputedStyle(element).fontFamily")

        game.locator("#btnPause").click()
        game.locator("#btnToMenu").click()
        speech_count = game.locator("body").evaluate("() => window.__spokenWords.length")
        game.locator("#optMute").check()
        game.locator("#btnStart").click()
        expect(game.locator("#btnSpeak")).to_be_hidden()
        spoken_after_mute = game.locator("body").evaluate("() => window.__spokenWords.length")
        assert spoken_after_mute == speech_count, f"TTS while muted: {speech_count} -> {spoken_after_mute}"
        assert not errors, errors
        assert all(url.startswith("file:") or url.startswith("data:") or url.startswith("blob:") for url in requests), requests
        page.locator("#launcherCloseBtn").click()
        page.locator('[data-legal="lizenz"]').click()
        expect(page.locator("#legalModalBody")).to_contain_text("SIL OPEN FONT LICENSE Version 1.1")
        page.locator("#legalModalClose").click()
        page.locator(".game-card").filter(has=page.get_by_role("heading", name="Wörter Racer", exact=True)).locator(".launch-btn").click()
        expect(page.locator("#gameSetupOverlay")).to_be_visible()
        page.locator("#gameSetupStart").click()
        persisted = page.frame_locator("iframe")
        expect(persisted.locator("#hud")).to_be_visible()
        persisted.locator("#btnPause").click()
        persisted.locator("#btnToMenu").click()
        expect(persisted.locator("#optMute")).to_be_checked()
        expect(persisted.locator("#optFont")).to_have_value("serif")
        expect(persisted.locator("#optItems")).to_have_value("4")
        expect(persisted.locator("#optRoundCount")).to_have_value("25")
        expect(persisted.locator("#optWordFilter")).to_have_value("Garten")
        print("Wörter Racer: autoplay, profile stage, syllable separators, handwriting font, speech on demand, distractor count and lowercase controls passed")
    finally:
        browser.close()
