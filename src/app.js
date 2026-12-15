import { educationPictureBootstrap } from './education-picture-view.js';
import { MausOrbitVisualEngine } from './engine.js';
import { containsSearchText } from './accessibility-utils.js';

(() => {
  'use strict';
  const LEGAL_DOCS = {
    impressum: {
      title: 'Projektinformationen',
      html: `
      <h3>MausOrbit Education – Learning Worlds</h3>
      <p>Eine lokale Entwicklungsvorschau von MausOrbit. Diese Fassung ist für die Ausführung als heruntergeladene HTML-Datei vorgesehen.</p>
      <p><a href="https://mausorbitde.netlify.app/" target="_blank" rel="noopener noreferrer">MausOrbit-Portfolio öffnen</a> (externer Link)</p>
    `,
    },
    datenschutz: {
      title: 'Datenschutzhinweise zur Offline-App',
      html: `
      <h3>Lokale Daten auf diesem Gerät</h3>
      <p>Für die Offline-Nutzung sind weder ein Konto noch eine Registrierung erforderlich. Die App speichert Einstellungen, Alters- und Klassenauswahl sowie Bestleistungen je nach Browser lokal. Der Button „Lokale Daten löschen“ entfernt die von der App genutzten Schlüssel im aktuellen Browser.</p>
      <h3>Offline-Nutzung und externe Links</h3>
      <p>Die heruntergeladene HTML-Datei lädt im Betrieb keine externen Unterressourcen nach. Ein bewusst geöffneter externer Link, etwa zum Portfolio, stellt eine Internetverbindung her. Download und Besuch der GitHub-Seite sind davon getrennt.</p>
    `,
    },
    nutzung: {
      title: 'Nutzung der Entwicklungsvorschau',
      html: `
      <h3>Lokal ausprobieren</h3>
      <p>Die App ist eine kostenfreie Entwicklungsvorschau, kein fachlich freigegebenes Unterrichtsprodukt. Lizenzdetails zum eigenen Code und zu Drittmedien stehen im beigefügten Quellpaket.</p>
    `,
    },
    ki: {
      title: 'KI-Transparenzhinweis',
      html: `
      <h3>Einsatz von Künstlicher Intelligenz</h3>
      <p>Teile der Software-Architektur, der prozeduralen Lernspiele und der Dokumentation wurden unter Unterstützung von KI-Entwicklungswerkzeugen erstellt .</p>
      <p>Innerhalb der laufenden Anwendung (sowohl online als auch offline) findet <strong>keine</strong> Kommunikation mit externen KI-APIs oder Cloud-Sprachmodellen statt. Alle Aufgaben, Rückmeldungen und prozeduralen Soundeffekte laufen deterministisch bzw. lokal im Browser.</p>
    `,
    },
    lizenz: {
      title: 'Lizenzinformationen (MIT)',
      html: `
      <h3>MIT License</h3>
      <p>Copyright (c) 2026 MausOrbit Education</p>
      <p>Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:</p>
      <p>The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.</p>
      <p>THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.</p>
    `,
    },
    barrierefreiheit: {
      title: 'Informationen zur Barrierefreiheit',
      html: `
      <h3>Inklusive Gestaltung</h3>
      <ul>
        <li><strong>Tastaturbedienbarkeit:</strong> Navigation, Filter und Launcher bieten Tastaturbedienung. Die Prüfung aller Spielabläufe steht aus.</li>
        <li><strong>Kontrast & Lesbarkeit:</strong> Hohe Farbkontraste auf dunklem Hintergrund sowie klare Fokus-Rahmen.</li>
        <li><strong>Bewegungsreduktion:</strong> Unterstützung von <code>prefers-reduced-motion</code>.</li>
        <li><strong>Optionale Audio-/Sprachfunktionen:</strong> Mehrere Spiele bieten visuelle Aufgaben. Music Galaxy verwendet Ton als Lerninhalt.</li>
      </ul>
    `,
    },
  };

  let audioCtx = null;
  let isMuted = true;
  let engine;

  function getContext() {
    if (isMuted) return null;
    if (!audioCtx && typeof window !== 'undefined') {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        try {
          audioCtx = new Ctx();
        } catch {
          return null;
        }
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }
  function playTone(freq = 520, duration = 0.08, type = 'sine', gainVal = 0.06) {
    const ctx = getContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(gainVal, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore audio errors on restricted environments
    }
  }
  function playLaunchSound() {
    playTone(440, 0.08, 'triangle', 0.06);
    setTimeout(() => playTone(660, 0.12, 'triangle', 0.06), 70);
  }
  function toggleMute() {
    isMuted = !isMuted;
    return isMuted;
  }

  let ambientMusic = null;
  let ambientMusicEnabled = true;
  let ambientGameActive = false;
  let ambientMusicDucked = false;
  let ambientMusicStarted = false;
  let ambientMusicBlocked = false;
  let ambientMusicVolume = 1;
  let ambientSoundtracks = [];
  let ambientTrackDeck = [];
  const GAME_SKINS = [
    { id: 'galaxy', title: 'Galaxy Universe' },
    { id: 'ocean', title: 'Ozeanwelten' },
    { id: 'desert', title: 'Wüstenrennen' },
    { id: 'rainbow', title: 'Regenbogeninseln' },
    { id: 'candy', title: 'Candy World' },
  ];
  let gameSkinAssets = {};
  let selectedGameSkin = 'galaxy';

  const PROFILE_KEY = 'mausorbit-learner-profile-v1';
  const storedLearnerProfile = (() => {
    try {
      return JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}');
    } catch {
      return {};
    }
  })();
  let learnerProfile = {
    age: Math.min(10, Math.max(6, Number(storedLearnerProfile.age) || 6)),
    grade: Math.min(
      4,
      Math.max(
        1,
        Number.isInteger(Number(storedLearnerProfile.grade))
          ? Number(storedLearnerProfile.grade)
          : 1,
      ),
    ),
  };

  function sanitizeWordsSettings(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
    const clean = {};
    for (const key of [
      'calm',
      'mute',
      'reducedMotion',
      'upperOnly',
      'speech',
      'hints',
      'noScore',
      'contrast',
      'largeText',
    ]) {
      if (typeof value[key] === 'boolean') clean[key] = value[key];
    }
    if (
      [
        'upper',
        'lower',
        'case-pair',
        'print',
        'handwriting',
        'write',
        'sounds',
        'syllables',
        'syllable-build',
        'word-build',
        'picture-word',
        'missing',
        'spelling',
      ].includes(value.mode)
    )
      clean.mode = value.mode;
    if (['system', 'serif', 'cursive'].includes(value.font)) clean.font = value.font;
    if ([4, 8, 12].includes(Number(value.items))) clean.items = Number(value.items);
    if ([8, 25, 50].includes(Number(value.roundCount))) clean.roundCount = Number(value.roundCount);
    if (typeof value.wordFilter === 'string') clean.wordFilter = value.wordFilter.slice(0, 1000);
    return clean;
  }
  function readWordsSettings() {
    try {
      return sanitizeWordsSettings(JSON.parse(localStorage.getItem('wr3d_settings') || '{}'));
    } catch {
      return {};
    }
  }

  function themedGameDocument(html, gameSetup = {}, gameId = '') {
    const image = gameSkinAssets[selectedGameSkin];
    const wordSettings = html.includes('<title>Wörter Racer 3D')
      ? JSON.stringify({
          ...readWordsSettings(),
          roundCount: Number(gameSetup.setting) || readWordsSettings().roundCount,
        }).replaceAll('<', '\\u003c')
      : 'null';
    const style = image
      ? `<style id="mausorbit-game-skin-style">
    html.mausorbit-themed { background:#050814 !important; }
    html.mausorbit-themed body { background:transparent !important; isolation:isolate; }
    html.mausorbit-themed body::before {
      content:""; position:fixed; z-index:-1; inset:-2%; pointer-events:none;
      background-image:linear-gradient(rgba(2,7,23,.20),rgba(2,7,23,.34)),var(--mausorbit-world-image);
      background-position:center; background-size:cover; background-repeat:no-repeat;
      transform-origin:center; animation:mausorbitWorldDrift 72s ease-in-out infinite alternate;
    }
    @keyframes mausorbitWorldDrift { from { transform:scale(1.02) rotate(-.12deg); } to { transform:scale(1.055) rotate(.12deg); } }
    @media (prefers-reduced-motion:reduce) { html.mausorbit-themed body::before { animation:none; transform:scale(1.02); } }
  </style>`
      : '';
    const bootstrap = `<script>(()=>{window.__MAUSORBIT_LEARNER_PROFILE__=${JSON.stringify(learnerProfile)};window.__MAUSORBIT_GAME_SETUP__=${JSON.stringify(gameSetup)};window.__MAUSORBIT_WR3D_SETTINGS__=${wordSettings};const allowed=${JSON.stringify(GAME_SKINS.map((skin) => skin.id))};window.__MAUSORBIT_GAME_SKINS__=${JSON.stringify(gameSkinAssets)};const apply=skin=>{if(!skin||!allowed.includes(skin.id)||typeof skin.image!=="string"||!skin.image.startsWith("data:image/webp;base64,"))return;window.__MAUSORBIT_GAME_SKIN__=skin;document.documentElement.classList.add("mausorbit-themed");document.documentElement.dataset.mausorbitSkin=skin.id;document.documentElement.style.setProperty("--mausorbit-world-image",'url("'+skin.image+'")');window.dispatchEvent(new CustomEvent("mausorbit-skin-change",{detail:skin}));};apply(${JSON.stringify(image ? { id: selectedGameSkin, image } : null)});window.addEventListener("message",event=>{if(event.source===window.parent&&event.data?.type==="mausorbit-skin-change")apply(event.data.skin);});document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!event.defaultPrevented)parent.postMessage({type:"mausorbit-escape"},"*");});})();</script>`;
    const ids = educationPictures.games[gameId] || [];
    const images = Object.fromEntries(
      ids
        .filter((id) => Object.hasOwn(educationPictures.pictures, id))
        .map((id) => [id, educationPictures.pictures[id]]),
    );
    const pictureBootstrap = ids.length ? educationPictureBootstrap(images) : '';
    return html.replace(/<\/head>/i, () => `${style}${bootstrap}${pictureBootstrap}</head>`);
  }

  function setGameSkin(id) {
    if (!GAME_SKINS.some((skin) => skin.id === id) || !gameSkinAssets[id]) return;
    selectedGameSkin = id;
    const select = document.getElementById('launcherSkinSelect');
    if (select) select.value = id;
    if (activeIframe?.contentWindow) {
      activeIframe.contentWindow.postMessage(
        {
          type: 'mausorbit-skin-change',
          skin: { id, image: gameSkinAssets[id] },
        },
        '*',
      );
    }
  }

  function nextAmbientTrack() {
    if (!ambientSoundtracks.length) return null;
    if (!ambientTrackDeck.length) {
      ambientTrackDeck = ambientSoundtracks.map((_, index) => index);
      for (let index = ambientTrackDeck.length - 1; index > 0; index -= 1) {
        const swap = Math.floor(Math.random() * (index + 1));
        [ambientTrackDeck[index], ambientTrackDeck[swap]] = [
          ambientTrackDeck[swap],
          ambientTrackDeck[index],
        ];
      }
    }
    return ambientTrackDeck.pop();
  }

  function setAmbientTrack(index, restart = true) {
    if (!ambientMusic || index == null || !ambientSoundtracks[index]) return;
    const source = `data:audio/mpeg;base64,${ambientSoundtracks[index].data}`;
    if (ambientMusic.src !== source) {
      ambientMusic.src = source;
      ambientMusic.load();
    }
    if (restart && ambientGameActive && ambientMusicEnabled) startAmbientMusic();
  }

  function updateAmbientMusicControls() {
    const toggle = document.getElementById('ambientMusicToggle');
    const volume = document.getElementById('ambientMusicVolume');
    const volumeValue = document.getElementById('ambientMusicVolumeValue');
    if (toggle) {
      toggle.textContent = !ambientMusicEnabled
        ? '🔇 Hintergrundmusik aus'
        : ambientMusicDucked
          ? '🎼 Hintergrundmusik im Musikspiel pausiert'
          : ambientMusicBlocked
            ? '🎵 Musik starten'
            : ambientMusicStarted
              ? '🔊 Hintergrundmusik an'
              : '🎵 Startet mit Spiel';
      toggle.setAttribute('aria-pressed', String(ambientMusicEnabled));
      toggle.disabled = !ambientGameActive;
    }
    if (volume) volume.value = String(Math.round(ambientMusicVolume * 100));
    if (volumeValue) volumeValue.textContent = `${Math.round(ambientMusicVolume * 100)}%`;
  }

  function startAmbientMusic() {
    if (!ambientMusic || !ambientMusicEnabled) return;
    ambientMusic.loop = true;
    ambientMusic.volume = ambientMusicDucked ? 0 : ambientMusicVolume;
    ambientMusic.muted = false;
    const playback = ambientMusic.play();
    if (playback?.then) {
      playback
        .then(() => {
          ambientMusicStarted = true;
          ambientMusicBlocked = false;
          updateAmbientMusicControls();
        })
        .catch(() => {
          ambientMusicStarted = false;
          ambientMusicBlocked = true;
          updateAmbientMusicControls();
        });
    }
  }

  function stopAmbientMusic() {
    if (!ambientMusic) return;
    ambientMusic.pause();
    ambientMusic.currentTime = 0;
    ambientMusicStarted = false;
    ambientMusicBlocked = false;
    updateAmbientMusicControls();
  }

  let activeIframe = null;
  const manualGameSetup = new Map();
  let modalReturnFocus = new WeakMap();
  let activeModal = null;
  let pendingGameLaunch = null;
  const GAME_SETUP_PRESETS = {
    'Alphabet Galaxy 3D': {
      label: 'Lernmodus',
      options: [
        ['explorer', 'Buchstaben erkunden'],
        ['guided', 'Geführte Mission'],
        ['audio', 'Hörmission'],
        ['champion', 'Profi-Flug'],
      ],
      value: 'guided',
      hint: 'Die Auswahl wird im Startmenü des Spiels übernommen.',
    },
    'Mathematik Racer': {
      label: 'Schwierigkeit',
      options: [
        ['easy', 'Leicht'],
        ['normal', 'Normal'],
        ['hard', 'Schwer'],
      ],
      value: 'normal',
      earlyValue: 'easy',
      hint: 'Weitere Zahlen- und Missionsoptionen bleiben im Spielmenü verfügbar.',
    },
    'Wörter Racer': {
      label: 'Wörter pro Runde',
      options: [
        ['8', '8 Wörter'],
        ['25', '25 Wörter'],
        ['50', '50 Wörter'],
      ],
      value: '50',
      earlyValue: '25',
      hint: 'Wortstufe und Umfang starten passend zum Klassenprofil und bleiben im Spiel änderbar.',
    },
    'World Explorer': {
      label: 'Länder pro Weltreise',
      options: [
        ['25', '25 Länder'],
        ['50', '50 Länder'],
        ['100', '100 Länder'],
      ],
      value: '50',
      earlyValue: '25',
      hint: 'Die Runde nutzt nur Länder mit verfügbaren Kartendaten.',
    },
    'Memory Galaxy': {
      label: 'Spielpaket',
      options: [
        ['starter', 'Einsteiger · 6 Paare'],
        ['standard', 'Standard · 8 Paare'],
      ],
      value: 'standard',
      earlyValue: 'starter',
      hint: 'Das kleinere Paket ist für Klasse 1–2 vorausgewählt.',
    },
    'Insel der Gefühle': {
      label: 'Situationen pro Runde',
      options: [
        ['8', '8 Situationen'],
        ['13', '13 Situationen'],
      ],
      value: '13',
      hint: 'Die Runde bleibt in der gewählten Klasse und wird nicht bewertet.',
    },
    'Music Galaxy': {
      label: 'Melodien pro Runde',
      options: [
        ['8', '8 Melodien'],
        ['25', '25 Melodien'],
        ['50', '50 Melodien'],
      ],
      value: '50',
      earlyValue: '25',
      hint: 'Die Melodien werden passend zur Klassenstufe zusammengestellt.',
    },
  };
  const ROUND_SETUP_GAMES = new Set([
    'Leseabenteuer',
    'English Galaxy',
    'Geometry Galaxy',
    'Money Galaxy',
    'Time Explorer',
    'Body Explorer',
    'Junior Science Lab',
    'Ocean Explorer',
    'Space Explorer',
    'Tierdetektiv',
  ]);
  function renderGameSetupOptions(game) {
    const box = document.getElementById('gameSetupExtra');
    const select = document.getElementById('gameSetupExtraSelect');
    const label = document.getElementById('gameSetupExtraLabel');
    const hint = document.getElementById('gameSetupExtraHint');
    if (!box || !select || !label || !hint) return;
    const preset =
      GAME_SETUP_PRESETS[game.title] ||
      (ROUND_SETUP_GAMES.has(game.title)
        ? {
            label: 'Fragen pro Runde',
            options: [
              ['8', '8 Fragen'],
              ['25', '25 Fragen'],
              ['50', '50 Fragen'],
            ],
            value: '50',
            earlyValue: '25',
            hint: 'Klasse 1–2 startet mit einem kürzeren Umfang. Klasse 3–4 startet mit 50 Fragen; die Auswahl bleibt änderbar.',
          }
        : null);
    box.hidden = !preset;
    if (!preset) return;
    label.firstChild.textContent = `${preset.label}\n          `;
    select.innerHTML = preset.options
      .map(([value, text]) => `<option value="${value}">${text}</option>`)
      .join('');
    const earlyGrade = Number(document.getElementById('gameSetupClass').value) <= 2;
    const remembered = manualGameSetup.get(game.id);
    const preferred = remembered ?? (earlyGrade ? preset.earlyValue || preset.value : preset.value);
    select.value = preset.options.some(([value]) => value === preferred) ? preferred : preset.value;
    hint.textContent = preset.hint;
  }
  function beginGameSetup(game, onClose) {
    const setup = document.getElementById('gameSetupOverlay');
    if (!setup || !game) return;
    pendingGameLaunch = { game, onClose };
    document.getElementById('gameSetupTitle').textContent = `Vorbereitung · ${game.title}`;
    document.getElementById('gameSetupAge').value = String(learnerProfile.age);
    document.getElementById('gameSetupClass').value = String(learnerProfile.grade);
    document.getElementById('gameSetupSkin').value = selectedGameSkin;
    renderGameSetupOptions(game);
    setup.classList.add('open');
    activateModal(setup, document.getElementById('gameSetupAge'), document.activeElement);
  }
  function cancelGameSetup() {
    const setup = document.getElementById('gameSetupOverlay');
    if (!setup) return;
    setup.classList.remove('open');
    deactivateModal(setup);
    const callback = pendingGameLaunch?.onClose;
    pendingGameLaunch = null;
    callback?.();
  }
  function confirmGameSetup() {
    if (!pendingGameLaunch) return;
    const age = Number(document.getElementById('gameSetupAge').value);
    const grade = Number(document.getElementById('gameSetupClass').value);
    learnerProfile = { age, grade };
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(learnerProfile));
    } catch {
      /* Browser storage is optional in private or sandboxed contexts. */
    }
    document.getElementById('learnerAge').value = String(age);
    document.getElementById('learnerClass').value = String(grade);
    document.getElementById('launcherAgeSelect').value = String(age);
    document.getElementById('launcherClassSelect').value = String(grade);
    setGameSkin(document.getElementById('gameSetupSkin').value);
    const { game, onClose } = pendingGameLaunch;
    const gameSetup = { setting: document.getElementById('gameSetupExtraSelect')?.value || null };
    const setup = document.getElementById('gameSetupOverlay');
    setup.classList.remove('open');
    deactivateModal(setup, false);
    pendingGameLaunch = null;
    launchGame(game, onClose, gameSetup);
  }
  function launchGame(game, onClose, gameSetup = {}) {
    const overlay = document.getElementById('launcherOverlay');
    const titleEl = document.getElementById('launcherTitle');
    const host = document.getElementById('launcherHost');

    if (!overlay || !host || !game || !game.html) return;

    closeGame();

    titleEl.textContent = `${game.icon} ${game.title}`;

    const iframe = document.createElement('iframe');
    iframe.className = 'launcher-frame';
    iframe.title = game.title;
    iframe.setAttribute('allow', 'fullscreen; autoplay');
    iframe.setAttribute('sandbox', 'allow-scripts');
    engine?.setEnabled(false);

    // Reveal the launcher before the srcdoc initializes. Games size their
    // canvases from the iframe viewport during startup, so a hidden frame would
    // initialize its rendering surface at 0×0 and never draw the active scene.
    overlay.classList.add('open');
    activateModal(overlay, document.getElementById('launcherCloseBtn'), null);
    document.body.style.overflow = 'hidden';
    host.appendChild(iframe);
    iframe.srcdoc = themedGameDocument(game.html, gameSetup, game.id);
    activeIframe = iframe;
    const skinSelect = document.getElementById('launcherSkinSelect');
    if (skinSelect) {
      skinSelect.value = selectedGameSkin;
      skinSelect.disabled = false;
    }
    document
      .getElementById('launcherMusicSlot')
      ?.appendChild(document.getElementById('ambientMusicControl'));

    ambientGameActive = true;
    ambientMusicDucked = game.title === 'Music Galaxy';
    setAmbientTrack(nextAmbientTrack(), false);
    updateAmbientMusicControls();
    startAmbientMusic();

    const closeBtn = document.getElementById('launcherCloseBtn');
    if (closeBtn) closeBtn.focus();

    overlay._onClose = onClose;
  }
  let gameExitRequested = false;
  function handleGameEscape() {
    if (!document.getElementById('launcherOverlay')?.classList.contains('open')) return;
    if (gameExitRequested) {
      resumeGame();
      return;
    }
    gameExitRequested = true;
    const hint = document.getElementById('launcherEscapeHint');
    if (hint) hint.hidden = false;
    const resume = document.getElementById('launcherResumeBtn');
    if (resume) {
      resume.hidden = false;
      resume.focus();
    }
  }
  function resumeGame() {
    gameExitRequested = false;
    const hint = document.getElementById('launcherEscapeHint');
    if (hint) hint.hidden = true;
    const resume = document.getElementById('launcherResumeBtn');
    if (resume) resume.hidden = true;
    activeIframe?.focus();
  }
  function closeGame() {
    gameExitRequested = false;
    const hint = document.getElementById('launcherEscapeHint');
    if (hint) hint.hidden = true;
    const overlay = document.getElementById('launcherOverlay');
    const host = document.getElementById('launcherHost');

    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }

    if (activeIframe) {
      activeIframe.remove();
      activeIframe = null;
      engine?.setEnabled(true);
    }

    if (host) {
      host.innerHTML = '';
    }
    document
      .getElementById('headerActions')
      ?.appendChild(document.getElementById('ambientMusicControl'));
    const skinSelect = document.getElementById('launcherSkinSelect');
    if (skinSelect) skinSelect.disabled = true;

    if (overlay) {
      overlay.classList.remove('open');
      deactivateModal(overlay);
      if (typeof overlay._onClose === 'function') {
        const cb = overlay._onClose;
        overlay._onClose = null;
        cb();
      }
    }

    document.body.style.overflow = '';
    ambientGameActive = false;
    ambientMusicDucked = false;
    stopAmbientMusic();
  }
  function toggleFullscreen() {
    const overlay = document.getElementById('launcherOverlay');
    if (!overlay) return;
    if (!document.fullscreenElement) {
      if (overlay.requestFullscreen) {
        overlay.requestFullscreen().catch(() => {});
      }
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  const PRISTINE_HTML = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;

  let activeCategory = 'Alle';
  let searchQuery = '';

  const games = JSON.parse(document.getElementById('game-data').textContent);
  const picturesElement = document.getElementById('education-pictures');
  const educationPictures = picturesElement
    ? JSON.parse(picturesElement.textContent)
    : { games: {}, pictures: {} };
  const getGames = () => games;

  function downloadOfflineVersion() {
    playTone(587, 0.09, 'sine', 0.05);
    const blob = new Blob([PRISTINE_HTML], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'MausOrbit-Education-Offline.html';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function renderFilters() {
    const container = document.getElementById('categoryFilters');
    if (!container) return;
    const games = getGames();
    const categories = ['Alle', ...new Set(games.map((g) => g.category))];

    container.innerHTML = '';
    categories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pill' + (cat === activeCategory ? ' active' : '');
      btn.textContent = cat;
      btn.addEventListener('click', () => {
        activeCategory = cat;
        playTone(480, 0.05, 'sine', 0.04);
        renderFilters();
        renderGames();
      });
      container.appendChild(btn);
    });
  }

  function renderGames() {
    const grid = document.getElementById('gameGrid');
    if (!grid) return;

    const games = getGames().filter((g) => {
      const matchCat = activeCategory === 'Alle' || g.category === activeCategory;
      const matchSearch =
        containsSearchText(g.title, searchQuery) ||
        containsSearchText(g.description, searchQuery) ||
        containsSearchText(g.category, searchQuery);
      return matchCat && matchSearch;
    });

    grid.innerHTML = '';

    if (games.length === 0) {
      grid.innerHTML =
        '<p style="color:var(--text-muted);grid-column:1/-1;">Keine passenden Lernspiele gefunden.</p>';
      return;
    }

    games.forEach((game) => {
      const card = document.createElement('article');
      card.className = 'game-card';

      card.innerHTML = `
      <div>
        <div class="game-card-top">
          <span class="game-icon" aria-hidden="true">${game.icon}</span>
          <span class="game-tag">${game.category}</span>
        </div>
        <h3 class="game-title">${game.title}</h3>
        <p class="game-desc">${game.description}</p>
      </div>
      <div class="game-meta">
        <span>${game.grades}</span>
        <button type="button" class="btn btn-primary btn-sm launch-btn">Spielen ▶</button>
      </div>
    `;

      const btn = card.querySelector('.launch-btn');
      btn.addEventListener('click', () => {
        playLaunchSound();
        beginGameSetup(game, () => {
          btn.focus();
        });
      });

      grid.appendChild(card);
    });
  }

  function openLegalModal(key) {
    const doc = LEGAL_DOCS[key];
    const backdrop = document.getElementById('legalModal');
    const titleEl = document.getElementById('legalModalTitle');
    const bodyEl = document.getElementById('legalModalBody');
    if (!doc || !backdrop || !titleEl || !bodyEl) return;

    titleEl.textContent = doc.title;
    bodyEl.innerHTML = doc.html;
    if (key === 'lizenz') {
      const heading = document.createElement('h3');
      heading.textContent = 'Three.js (MIT) und Radkow Lake (CC0)';
      const license = document.createElement('pre');
      license.style.whiteSpace = 'pre-wrap';
      license.textContent = document.getElementById('third-party-license').textContent;
      const credit = document.createElement('p');
      credit.textContent = 'Radkow Lake · Grzegorz Wronkowski / Poly Haven · CC0 1.0';
      const fontHeading = document.createElement('h3');
      fontHeading.textContent = 'Caveat (SIL Open Font License 1.1)';
      const fontLicense = document.createElement('pre');
      fontLicense.style.whiteSpace = 'pre-wrap';
      const encodedFontLicense =
        document.getElementById('caveat-font-license')?.textContent.trim() || '';
      try {
        fontLicense.textContent = new TextDecoder().decode(
          Uint8Array.from(atob(encodedFontLicense), (char) => char.charCodeAt(0)),
        );
      } catch {
        fontLicense.textContent =
          'Die mitgelieferte Lizenzdatei liegt unter assets/fonts/caveat/OFL.txt.';
      }
      bodyEl.append(heading, credit, license, fontHeading, fontLicense);
    }
    backdrop.classList.add('open');
    activateModal(backdrop, document.getElementById('legalModalClose'), document.activeElement);
  }

  function closeLegalModal() {
    const backdrop = document.getElementById('legalModal');
    if (!backdrop) return;
    backdrop.classList.remove('open');
    deactivateModal(backdrop);
  }

  const PAGE_REGIONS = ['header.site-header', 'main#top', 'footer.site-footer'];
  function activateModal(modal, initialFocus, returnFocus = document.activeElement) {
    if (activeModal && activeModal !== modal) deactivateModal(activeModal, false);
    activeModal = modal;
    modalReturnFocus.set(modal, returnFocus instanceof HTMLElement ? returnFocus : null);
    modal.setAttribute('aria-hidden', 'false');
    modal.inert = false;
    if (!modal._focusTrapAttached) {
      modal.addEventListener('keydown', trapModalFocus, true);
      modal._focusTrapAttached = true;
    }
    for (const selector of PAGE_REGIONS) {
      const region = document.querySelector(selector);
      if (region) {
        region.inert = true;
        region.setAttribute('aria-hidden', 'true');
      }
    }
    for (const other of document.querySelectorAll('[role="dialog"]')) {
      if (other !== modal) {
        other.inert = true;
        other.setAttribute('aria-hidden', 'true');
      }
    }
    initialFocus?.focus();
  }
  function deactivateModal(modal, restoreFocus = true) {
    modal.setAttribute('aria-hidden', 'true');
    modal.inert = true;
    if (activeModal === modal) activeModal = null;
    const anotherOpen = [...document.querySelectorAll('[role="dialog"]')].some(
      (item) => item !== modal && item.classList.contains('open'),
    );
    if (!anotherOpen) {
      for (const selector of PAGE_REGIONS) {
        const region = document.querySelector(selector);
        if (region) {
          region.inert = false;
          region.removeAttribute('aria-hidden');
        }
      }
      for (const other of document.querySelectorAll('[role="dialog"]')) {
        const isOpen = other.classList.contains('open');
        other.inert = !isOpen;
        other.setAttribute('aria-hidden', String(!isOpen));
      }
    }
    const target = modalReturnFocus.get(modal);
    modalReturnFocus.delete(modal);
    if (restoreFocus && target?.isConnected && !target.inert) target.focus();
  }
  function trapModalFocus(event) {
    if (event.key !== 'Tab' || !activeModal) return;
    const focusable = [
      ...activeModal.querySelectorAll(
        'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),iframe,[tabindex]:not([tabindex="-1"])',
      ),
    ].filter(
      (node) =>
        !node.hidden &&
        !node.inert &&
        node.getAttribute('aria-hidden') !== 'true' &&
        node.getClientRects().length > 0,
    );
    if (!focusable.length) {
      event.preventDefault();
      activeModal.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable.at(-1);
    if (
      event.shiftKey &&
      (event.target === first ||
        document.activeElement === first ||
        document.activeElement === activeModal)
    ) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (event.target === last || document.activeElement === last)) {
      event.preventDefault();
      first.focus();
    }
  }

  function init() {
    const soundtracksPayload = document.getElementById('game-soundtracks')?.textContent.trim();
    const heroArtworkPayload = document.getElementById('landing-hero-art')?.textContent.trim();
    const heroArtwork = document.getElementById('landingHeroArt');
    if (heroArtwork && heroArtworkPayload) {
      heroArtwork.src = `data:image/webp;base64,${heroArtworkPayload}`;
    }
    ambientMusic = document.getElementById('ambientBackgroundMusic');
    if (soundtracksPayload) {
      try {
        ambientSoundtracks = JSON.parse(soundtracksPayload);
      } catch {
        ambientSoundtracks = [];
      }
    }
    gameSkinAssets = Object.fromEntries(
      GAME_SKINS.map((skin) => {
        const data = document.getElementById(`game-skin-${skin.id}`)?.textContent.trim();
        return [skin.id, data ? `data:image/webp;base64,${data}` : ''];
      }),
    );
    const previewTitles = {
      galaxy: 'Galaxy Universe',
      ocean: 'Ocean Paradise',
      desert: 'Desert Adventure',
      rainbow: 'Rainbow Fantasy',
      candy: 'Candy Wonderland',
    };
    const worldPreview = document.getElementById('worldPreviewArtwork');
    const worldSelect = document.getElementById('worldSelect');
    const setWorldPreview = (id) => {
      const data = document.getElementById(`preview-${id}`)?.textContent.trim();
      if (!worldPreview || !data || !previewTitles[id]) return;
      worldPreview.src = `data:image/png;base64,${data}`;
      worldPreview.alt = `Originalansicht der Spielwelt ${previewTitles[id]}`;
      worldPreview.dataset.world = id;
    };
    if (worldSelect) setWorldPreview(worldSelect.value);
    if (ambientMusic && ambientSoundtracks.length) {
      ambientTrackDeck = [];
      ambientMusic.loop = true;
      ambientMusic.volume = ambientMusicVolume;
    }
    const ageHome = document.getElementById('learnerAge');
    const gradeHome = document.getElementById('learnerClass');
    const ageLauncher = document.getElementById('launcherAgeSelect');
    const gradeLauncher = document.getElementById('launcherClassSelect');
    if (ageHome && gradeHome && ageLauncher && gradeLauncher) {
      ageLauncher.innerHTML = ageHome.innerHTML;
      gradeLauncher.innerHTML = gradeHome.innerHTML;
      ageHome.value = String(learnerProfile.age);
      gradeHome.value = String(learnerProfile.grade);
      ageLauncher.value = ageHome.value;
      gradeLauncher.value = gradeHome.value;
      document.getElementById('gameSetupAge').innerHTML = ageHome.innerHTML;
      document.getElementById('gameSetupClass').innerHTML = gradeHome.innerHTML;
      const saveProfile = () => {
        learnerProfile = { age: Number(ageLauncher.value), grade: Number(gradeLauncher.value) };
        ageHome.value = ageLauncher.value;
        gradeHome.value = gradeLauncher.value;
        try {
          localStorage.setItem(PROFILE_KEY, JSON.stringify(learnerProfile));
        } catch {
          /* Browser storage is optional in private or sandboxed contexts. */
        }
        if (activeIframe?.contentWindow)
          activeIframe.contentWindow.postMessage(
            { type: 'mausorbit-learner-profile-change', profile: learnerProfile },
            '*',
          );
      };
      for (const select of [ageHome, gradeHome])
        select.addEventListener('change', () => {
          ageLauncher.value = ageHome.value;
          gradeLauncher.value = gradeHome.value;
          saveProfile();
        });
      for (const select of [ageLauncher, gradeLauncher])
        select.addEventListener('change', saveProfile);
    }
    document.getElementById('clearLocalDataBtn')?.addEventListener('click', () => {
      if (
        !window.confirm(
          'Lokales Lernprofil sowie gespeicherte Bestleistungen und Spieleinstellungen auf diesem Gerät löschen?',
        )
      )
        return;
      for (const key of [
        PROFILE_KEY,
        'ag3d_settings',
        'ag3d_highscores',
        'zr3d_highscores',
        'wr3d_settings',
      ]) {
        try {
          localStorage.removeItem(key);
        } catch {
          /* Browser storage is optional in private or sandboxed contexts. */
        }
      }
      learnerProfile = { age: 6, grade: 1 };
      for (const select of [ageHome, ageLauncher]) if (select) select.value = '6';
      for (const select of [gradeHome, gradeLauncher]) if (select) select.value = '1';
      if (activeIframe?.contentWindow)
        activeIframe.contentWindow.postMessage(
          { type: 'mausorbit-learner-profile-change', profile: learnerProfile },
          '*',
        );
    });
    updateAmbientMusicControls();

    const bgCanvas = document.getElementById('visualEngineBg');
    try {
      engine = bgCanvas ? new MausOrbitVisualEngine(bgCanvas) : null;
    } catch (error) {
      bgCanvas.dataset.renderer = 'static';
      console.warn('Statische Darstellung aktiv.', error);
    }

    worldSelect?.addEventListener('change', (e) => {
      setWorldPreview(e.target.value);
      engine?.setWorld(e.target.value);
      playTone(540, 0.06, 'triangle', 0.05);
    });

    document.getElementById('qualitySelect')?.addEventListener('change', (e) => {
      engine?.setQuality(e.target.value);
      playTone(480, 0.06, 'sine', 0.04);
    });

    renderFilters();
    renderGames();

    document.getElementById('gameSearch')?.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderGames();
    });

    document
      .getElementById('downloadOfflineBtn')
      ?.addEventListener('click', downloadOfflineVersion);
    document.getElementById('heroDownloadBtn')?.addEventListener('click', downloadOfflineVersion);

    const motionButton = document.getElementById('motionToggleBtn');
    const updateMotionButton = () => {
      motionButton.hidden =
        !worldPreview || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    };
    updateMotionButton();
    window
      .matchMedia('(prefers-reduced-motion: reduce)')
      .addEventListener('change', updateMotionButton);
    motionButton.addEventListener('click', () => {
      const paused = motionButton.getAttribute('aria-pressed') !== 'true';
      if (worldPreview) worldPreview.style.animationPlayState = paused ? 'paused' : 'running';
      motionButton.setAttribute('aria-pressed', String(paused));
      motionButton.textContent = paused ? 'Bewegung fortsetzen' : 'Bewegung pausieren';
    });
    document.getElementById('muteToggleBtn')?.addEventListener('click', (e) => {
      const muted = toggleMute();
      e.currentTarget.textContent = muted ? '🔇 Menütöne aus' : '🔊 Menütöne an';
      e.currentTarget.setAttribute('aria-pressed', String(muted));
    });

    document.getElementById('ambientMusicToggle')?.addEventListener('click', () => {
      ambientMusicEnabled = !ambientMusicEnabled;
      if (ambientMusicEnabled) {
        startAmbientMusic();
      } else {
        stopAmbientMusic();
      }
      updateAmbientMusicControls();
    });
    document.getElementById('ambientMusicVolume')?.addEventListener('input', (e) => {
      ambientMusicVolume = Number(e.currentTarget.value) / 100;
      if (ambientMusic) ambientMusic.volume = ambientMusicDucked ? 0 : ambientMusicVolume;
      updateAmbientMusicControls();
    });
    document
      .getElementById('launcherSkinSelect')
      ?.addEventListener('change', (e) => setGameSkin(e.currentTarget.value));
    window.addEventListener('message', (event) => {
      if (event.source === activeIframe?.contentWindow && event.data?.type === 'mausorbit-escape') {
        handleGameEscape();
        return;
      }
      if (
        event.source === activeIframe?.contentWindow &&
        event.data?.type === 'mausorbit-skin-request'
      ) {
        setGameSkin(event.data.id);
        return;
      }
      if (
        event.source === activeIframe?.contentWindow &&
        event.data?.type === 'mausorbit-game-storage-set' &&
        event.data.key === 'wr3d_settings'
      ) {
        try {
          localStorage.setItem(
            'wr3d_settings',
            JSON.stringify(sanitizeWordsSettings(event.data.value)),
          );
        } catch {
          /* Browser storage is optional in private or sandboxed contexts. */
        }
      }
    });

    document.getElementById('launcherCloseBtn')?.addEventListener('click', closeGame);
    document.getElementById('launcherResumeBtn')?.addEventListener('click', resumeGame);
    document.getElementById('gameSetupStart')?.addEventListener('click', confirmGameSetup);
    document.getElementById('gameSetupCancel')?.addEventListener('click', cancelGameSetup);
    document.getElementById('gameSetupCancelX')?.addEventListener('click', cancelGameSetup);
    document.getElementById('gameSetupClass')?.addEventListener('change', () => {
      if (pendingGameLaunch) renderGameSetupOptions(pendingGameLaunch.game);
    });
    document.getElementById('gameSetupExtraSelect')?.addEventListener('change', (event) => {
      if (pendingGameLaunch)
        manualGameSetup.set(pendingGameLaunch.game.id, event.currentTarget.value);
    });
    document.getElementById('launcherFullscreenBtn')?.addEventListener('click', toggleFullscreen);

    document.getElementById('legalModalClose')?.addEventListener('click', closeLegalModal);
    document.getElementById('legalModal')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeLegalModal();
    });

    document.querySelectorAll('[data-legal]').forEach((btn) => {
      btn.addEventListener('click', () => openLegalModal(btn.getAttribute('data-legal')));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const setupOpen = document.getElementById('gameSetupOverlay')?.classList.contains('open');
        const launcherOpen = document.getElementById('launcherOverlay')?.classList.contains('open');
        if (setupOpen) {
          cancelGameSetup();
        } else if (launcherOpen) {
          closeGame();
        } else {
          closeLegalModal();
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
