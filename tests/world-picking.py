"""Verify actual World Explorer point selection from an isolated offline build."""
import argparse
import math
import os
from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import expect, sync_playwright

root = Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser()
parser.add_argument('--probe-old',action='store_true')
args=parser.parse_args()

def coordinates(b, lon, lat, rotation=0):
    phi, lam = math.radians(lat), math.radians(lon + rotation)
    r = min(b['width'] * .43,b['height'] * .43)
    return (b['width']/2 + r*math.cos(phi)*math.sin(lam),
            b['height']/2 - r*math.sin(phi))

with TemporaryDirectory() as work, sync_playwright() as pw:
    path=Path(work)/'index.html'
    path.write_bytes((root/'dist/index.html').read_bytes())
    standalone=Path(work)/'world-explorer.html'
    standalone.write_bytes((root/'world-explorer.html').read_bytes())
    browser=pw.chromium.launch(channel=os.getenv('BROWSER_CHANNEL','msedge'),
                               args=['--enable-unsafe-swiftshader'])
    configs=((1,False,1280,900,False),(2,False,1280,900,False),
             (1,True,390,844,False),(3,True,390,844,True))
    if args.probe_old:
        configs=((2,False,1280,900,False),)
    for dpr,touch,width,height,direct in configs:
        context=browser.new_context(offline=True, viewport={'width':width,'height':height},
            reduced_motion='reduce', device_scale_factor=dpr, has_touch=touch)
        page=context.new_page()
        errors=[];blocked=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.on('request',lambda r: blocked.append(r.url) if r.url.startswith(('http:','https:')) else None)
        if direct:
            # Edge headless divides this opaque iframe's inner viewport by the
            # emulated DPR at phone widths. Test DPR 3 on the standalone game;
            # keep actual 390px launcher/iframe touch coverage separately.
            page.goto(standalone.as_uri())
            game=page
        else:
            page.goto(path.as_uri())
            launcher=page.locator('.game-card').filter(has=page.get_by_role('heading',name='World Explorer',exact=True)).locator('.launch-btn')
            launcher.click()
            page.locator('#gameSetupStart').click()
            game=page.frame_locator('iframe')
        if touch:
            game.locator('#startGameBtn').tap()
        else:
            game.locator('#startGameBtn').click()
        globe=game.locator('#worldGlobe')
        choices=game.locator('#countryGuessSelect')
        expect(choices.locator('option')).to_have_count(178)
        expect(globe).to_be_visible()
        assert globe.evaluate('() => devicePixelRatio')==dpr
        def put(lon,lat,rotation=0):
            box=globe.bounding_box()
            assert box and box['width']>0 and box['height']>0
            x,y=coordinates(box,lon,lat,rotation)
            # CSS points are intentional, not doubled for the device scale factor.
            if touch: globe.tap(position={'x':x,'y':y})
            else: globe.click(position={'x':x,'y':y})
            return globe.get_attribute('data-highlighted-country')
        got=put(10.3,51.15)
        print(f'DPR {dpr}: Germany target -> {got}',flush=True)
        assert got=='DEU',(dpr,'DEU',got)
        if args.probe_old:
            continue
        def new_round():
            game.locator('#restartBtn').click()
            expect(game.locator('#roundEl')).to_have_text('Runde 1/25')
        new_round()
        assert put(2.1,46.6)=='FRA'
        new_round()
        assert put(-3.7,40.4)=='ESP'
        new_round()
        assert put(28.3,-29.6)=='LSO'  # hole in South Africa, cannot fall through to ZAF
        new_round()
        assert put(20,-30.7)=='ZAF'
        new_round()
        assert put(-37,18) is None  # open Atlantic, no neighbouring-country snapping
        expect(game.locator('#scoreEl')).to_have_text('Punkte: 0')
        if not touch:
            b=globe.bounding_box()
            x,y=b['x']+b['width']/2,b['y']+b['height']/2
            page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+60,y,steps=6)
            page.mouse.move(x,y,steps=6);page.mouse.up()
            assert globe.get_attribute('data-highlighted-country') is None  # returned drag is still a drag
            page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+60,y,steps=6);page.mouse.up()
            expect(globe).to_have_attribute('data-rotation','13.20')
            assert put(10.3,51.15,13.2)=='DEU'
            new_round()
            page.set_viewport_size({'width':930,'height':750})
            page.wait_for_timeout(120)
            assert put(2.1,46.6,13.2)=='FRA'
        new_round()
        target=game.locator('#qText').get_attribute('data-target')
        choices.select_option(target)
        choices.press('Enter')
        expect(game.locator('#scoreEl')).to_have_text('Punkte: 10')
        new_round()
        target=game.locator('#qText').get_attribute('data-target')
        choices.select_option(target)
        choices.press('Enter')
        new_round()
        page.wait_for_timeout(520)
        expect(game.locator('#roundEl')).to_have_text('Runde 1/25')
        expect(game.locator('#scoreEl')).to_have_text('Punkte: 0')
        assert not errors,errors
        assert not blocked,blocked
        print(f'PASS DPR {dpr}, touch={touch}, standalone={direct}: borders, country hole, sea, resize/drag as applicable and keyboard',flush=True)
        context.close()
    browser.close()

