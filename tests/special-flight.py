"""Verify the remaining five answer-flight presentations in the real offline launcher."""
import os
import re
from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import expect, sync_playwright

root = Path(__file__).resolve().parents[1]
with TemporaryDirectory() as work, sync_playwright() as pw:
    path = Path(work) / 'index.html'
    path.write_bytes((root / 'dist/index.html').read_bytes())
    browser = pw.chromium.launch(channel=os.getenv('BROWSER_CHANNEL', 'msedge'),
                                 args=['--enable-unsafe-swiftshader'])
    page = browser.new_page(offline=True, viewport={'width': 390, 'height': 844},
                            has_touch=True, reduced_motion='no-preference')
    errors = []
    requests = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda request: requests.append(request.url) if request.url.startswith(('http:', 'https:')) else None)
    page.goto(path.as_uri())

    def start_game(name):
        page.locator('.game-card').filter(has=page.get_by_role('heading', name=name, exact=True)).locator('.launch-btn').tap()
        page.locator('#gameSetupStart').tap()
        expect(page.locator('iframe')).to_have_attribute('sandbox', 'allow-scripts')
        return page.frame_locator('iframe')

    def leave():
        page.locator('#launcherCloseBtn').tap()
        expect(page.locator('iframe')).to_have_count(0)

    def verify_motion(element, required_name):
        expect(element).to_be_visible()
        state = element.evaluate("""el => {
            const a = el.getAnimations().find(x => x.animationName);
            if (!a) return null;
            const timing = a.effect.getComputedTiming();
            a.pause(); a.currentTime = timing.delay + 380;
            const before = el.getBoundingClientRect();
            a.finish(); const after = el.getBoundingClientRect();
            return [a.animationName, timing.duration, before.width / after.width - 1, after.y - before.y];
        }""")
        assert state and state[0] == required_name and state[1] >= 1500 and (state[2] < -.25 or state[3] > 18), state

    words = start_game('Wörter Racer')
    verify_motion(words.locator('#poolRow .letter-orb').first, 'letter-racer-arrival')
    leave()
    print('PASS Wörter Racer: incoming letter cards', flush=True)

    memory = start_game('Memory Galaxy')
    memory.locator('#btnStart').tap()
    cards = memory.locator('#board .mem-card')
    verify_motion(cards.first.locator('.mem-arrival-face'), 'memory-card-arrival')
    assert all('verdeckt' in c.get_attribute('aria-label') for c in cards.all())
    expect(memory.locator('img[data-education-picture]')).to_have_count(0)
    cards.first.tap()
    expect(cards.first).to_have_class(re.compile(r'\bopen\b'))
    expect(memory.locator('.mem-arrival-face')).to_have_count(0)
    leave()
    print('PASS Memory Galaxy: incoming, concealed cards', flush=True)

    music = start_game('Music Galaxy')
    music.locator('#btnStart').tap()
    verify_motion(music.locator('.pad .pad-face').first, 'music-pad-arrival')
    music.locator('#btnPlaySeq').tap()
    expect(music.locator('.pad').first).to_be_disabled()
    leave()
    print('PASS Music Galaxy: incoming note pads and protected listening phase', flush=True)

    feelings = start_game('Insel der Gefühle')
    lanes = feelings.locator('#opts .flying-choice-lane')
    expect(lanes).to_have_count(3)
    verify_motion(lanes.first, 'mausorbit-answer-flyby')
    lanes.first.tap()
    expect(feelings.locator('#nextBtn')).to_be_visible()
    expect(feelings.locator('#opts .flying-choice-lane.ok, #opts .flying-choice-lane.err')).to_have_count(0)
    leave()
    print('PASS Insel der Gefühle: neutral flights without grading', flush=True)

    world = start_game('World Explorer')
    world.locator('#startGameBtn').tap()
    expect(world.locator('#worldGlobe')).to_be_visible()
    before = world.locator('#qText').get_attribute('data-target')
    world.locator('#worldFlight summary').tap()
    options = world.locator('#worldFlightChoices .flying-choice-lane')
    expect(options).to_have_count(4)
    expect(world.locator('#worldFlightShape path').first).to_be_attached()
    expect(world.locator('#qText')).to_contain_text('Umriss')
    after = world.locator('#qText').get_attribute('data-target')
    assert after and after != before, (before,after)
    name = world.locator(f'#countryGuessSelect option[value="{after}"]').text_content()
    verify_motion(options.first, 'mausorbit-answer-flyby')
    correct = options.filter(has_text=re.compile(r'^' + re.escape(name) + r'$'))
    expect(correct).to_have_count(1)
    correct.tap()
    expect(world.locator('#scoreEl')).to_have_text('Punkte: 10')
    expect(world.locator('#roundEl')).to_have_text('Runde 2/25')
    world.locator('#worldFlight summary').tap()
    expect(options).to_have_count(0)
    expect(world.locator('#countryGuessSelect')).to_be_visible()
    leave()
    print('PASS World Explorer: fresh country outline, options, score, return to globe', flush=True)
    assert not errors, errors
    assert not requests, requests
    browser.close()

