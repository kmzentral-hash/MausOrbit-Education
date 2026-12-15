/** Shared, local task utilities. No network access or learner tracking. */
export function createSeededRandom(seed = 1) {
  let state = Number(seed) >>> 0;
  if (!state) state = 0x6d2b79f5;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

/** Render accessible multiple-choice answer lanes with a slow, reduced-motion-aware flyby. */
export function mountFlyingChoiceRunner(host, choices, onSelect) {
  if (!(host instanceof HTMLElement) || !Array.isArray(choices) || choices.length < 2) {
    throw new TypeError('A choice host and at least two answers are required.');
  }
  if (typeof onSelect !== 'function') throw new TypeError('onSelect must be a function.');

  if (!document.getElementById('mausorbit-flying-choice-style')) {
    const style = document.createElement('style');
    style.id = 'mausorbit-flying-choice-style';
    style.textContent = `
      .flying-choice-host { display:block !important; width:100%; min-width:0; }
      .flying-choice-panel { background:transparent!important; border-color:transparent!important; box-shadow:none!important; }
      .flying-choice-panel #qText,.flying-choice-panel #promptText {
        background:#0a1227eb; border:1px solid #5997b2; border-radius:.8rem;
        padding:.45rem .75rem; box-shadow:0 6px 30px #0308166e;
      }
      .flying-choice-runner {
        --flight-rise:clamp(83px,19vh,175px);
        position:relative; isolation:isolate; display:grid; overflow:clip;
        grid-template-columns:repeat(var(--answer-count),minmax(0,1fr));
        align-items:end; gap:clamp(.45rem,1vw,.8rem); padding:7.25rem .4rem .8rem;
        min-block-size:clamp(200px,33vh,320px); width:100%; box-sizing:border-box;
      }
      .flying-choice-runner::before,.flying-choice-runner::after {
        position:absolute; content:""; pointer-events:none; z-index:-1;
        inset:4% 1% .25rem; clip-path:polygon(45% 0,55% 0,100% 100%,0 100%);
      }
      .flying-choice-runner::before {
        background:
          radial-gradient(ellipse at 50% 0,#73efffa3,transparent 52%),
          repeating-linear-gradient(180deg,transparent 0 16px,#94c8ed1c 17px 19px,transparent 20px 34px),
          linear-gradient(180deg,#0d3a5bbd,#111e3de9 65%,#102445);
        box-shadow:inset 0 -3px 0 #75e9ffbb;
      }
      .flying-choice-runner::after {
        background:center/100% 100% no-repeat url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 300' preserveAspectRatio='none'%3E%3Cpath d='M450 0L0 300M550 0L1000 300' fill='none' stroke='%2379edff' stroke-width='5'/%3E%3Cpath d='M475 0L250 300M500 0V300M525 0L750 300' fill='none' stroke='%23afe7ff' stroke-opacity='.75' stroke-width='3' stroke-dasharray='12 9'/%3E%3C/svg%3E");
      }
      .flying-choice-lane {
        --flight-offset:var(--flight-desktop-offset);
        position:relative; display:grid; min-width:0; padding:0; overflow:visible;
        border:0; border-radius:12px; color:#f4f8ff; background:transparent;
        cursor:pointer; touch-action:manipulation; text-align:center;
        animation:mausorbit-answer-flyby 2.45s cubic-bezier(.58,.04,.86,.72) both;
        animation-delay:calc(var(--lane-index)*105ms);
      }
      .flying-choice-lane:hover .flying-choice-label { border-color:#effcff; background:linear-gradient(145deg,#266b9b,#284b8a); }
      .flying-choice-lane:focus-visible { outline:3px solid #ffd166; outline-offset:3px; z-index:2; }
      .flying-choice-lane:focus-visible,.flying-choice-lane.ok,.flying-choice-lane.err {
        animation:none!important;
      }
      .flying-choice-label {
        position:relative; display:grid; place-items:center;
        min-inline-size:0; min-block-size:3.3rem; box-sizing:border-box;
        padding:.45rem .45rem; border:1px solid #b4eaff; border-radius:12px;
        color:#fff; font:inherit; font-size:clamp(.82rem,1.35vw,1.06rem); font-weight:800;
        line-height:1.26; text-align:center; overflow-wrap:anywhere; hyphens:auto;
        background:linear-gradient(145deg,#185489,#223771); box-shadow:0 5px 16px #02061ac9,0 0 12px #42cffa32;
        pointer-events:none;
      }
      .flying-choice-graphic { display:block; inline-size:100%; pointer-events:none; }
      .flying-choice-graphic[hidden] { display:none; }
      .flying-choice-graphic .education-picture { inline-size:100%; block-size:clamp(2rem,7vmin,3.8rem); }
      .flying-choice-lane.ok .flying-choice-label { background:#235244; border-color:#8bf4bd; }
      .flying-choice-lane.err .flying-choice-label { background:#612b45; border-color:#ff9ab0; }
      .flying-choice-lane.ok .flying-choice-label::before { content:"✓"; }
      .flying-choice-lane.err .flying-choice-label::before { content:"✕"; }
      .flying-choice-replay {
        display:block; margin:.2rem auto 0; padding:.35rem .65rem; min-block-size:2rem;
        color:#e7f8ff; background:#0a182be8; border:1px solid #79b4d2; border-radius:.55rem;
        cursor:pointer; font:inherit; font-size:.8rem;
      }
      .flying-choice-replay:focus-visible { outline:3px solid #ffd166; outline-offset:2px; }
      .flying-choice-runner.restart-flight .flying-choice-lane { animation:none!important; }
      @keyframes mausorbit-answer-flyby {
        0% { transform:translate(var(--flight-offset),calc(-1 * var(--flight-rise))) scale(.21); opacity:.12; }
        20% { opacity:1; }
        100% { transform:translate(0,0) scale(1); opacity:1; }
      }
      @media (max-width:680px) {
        .flying-choice-runner {
          --flight-rise:clamp(58px,13vh,102px); grid-template-columns:repeat(2,minmax(0,1fr));
          gap:.55rem; min-block-size:0; padding:4.7rem .5rem .55rem;
        }
        .flying-choice-lane { --flight-offset:var(--flight-mobile-offset); }
        .flying-choice-lane:nth-child(n+3) { --flight-rise:clamp(78px,17vh,142px); }
      }
      @media (prefers-reduced-motion:reduce) {
        .flying-choice-lane { animation:none; }
        .flying-choice-runner.manual-flight > .flying-choice-lane:not(:focus-visible):not(.ok):not(.err) {
          animation:mausorbit-answer-flyby 2.45s cubic-bezier(.58,.04,.86,.72) both!important;
          animation-delay:calc(var(--lane-index)*105ms)!important;
        }
      }
      @media (forced-colors:active) {
        .flying-choice-lane:focus-visible { outline-color:Highlight; }
        .flying-choice-label { border-color:ButtonText; }
      }

`;
    document.head.append(style);
  }

  host.classList.add('flying-choice-host');
  host.closest?.('.card, .quiz-card')?.classList.add('flying-choice-panel');
  const runner = document.createElement('div');
  runner.className = 'flying-choice-runner';
  runner.style.setProperty('--answer-count', String(choices.length));
  runner.setAttribute('role', 'group');
  runner.setAttribute('aria-label', 'Antworten auf der Flugbahn');
  const pictureService = window.MausOrbitPictures;
  const hasCompleteGraphics =
    typeof pictureService?.put === 'function' &&
    choices.every((choice) => typeof choice.assetId === 'string' && choice.assetId.trim());
  const graphics = [];
  choices.forEach((choice, index) => {
    const lane = document.createElement('button');
    lane.type = 'button';
    lane.className = 'flying-choice-lane';
    lane.setAttribute('aria-label', `Antwortspur ${index + 1}: ${choice.label}`);
    lane.style.setProperty('--lane-index', String(index));
    lane.style.setProperty(
      '--flight-desktop-offset',
      String(((choices.length - 1) / 2 - index) * 92) + '%',
    );
    lane.style.setProperty('--flight-mobile-offset', index % 2 ? '-46%' : '46%');
    const label = document.createElement('span');
    label.className = 'flying-choice-label';
    if (hasCompleteGraphics) {
      const graphic = document.createElement('span');
      graphic.className = 'flying-choice-graphic';
      graphic.hidden = true;
      graphic.setAttribute('aria-hidden', 'true');
      label.append(graphic);
      pictureService.put(graphic, choice.assetId, 'tile');
      graphics.push(graphic);
      const caption = document.createElement('span');
      caption.textContent = String(choice.label);
      label.append(caption);
    } else {
      label.textContent = String(choice.label);
    }
    lane.append(label);
    lane.addEventListener('click', () => {
      onSelect(choice, lane, index);
    });
    runner.append(lane);
  });
  const replay = document.createElement('button');
  replay.type = 'button';
  replay.className = 'flying-choice-replay';
  replay.textContent = 'Einflug abspielen';
  replay.addEventListener('click', () => {
    runner.classList.remove('manual-flight');
    runner.classList.add('restart-flight');
    void runner.offsetWidth;
    runner.classList.remove('restart-flight');
    runner.classList.add('manual-flight');
  });
  host.replaceChildren(runner, replay);
  if (graphics.length) {
    // All four are revealed together; a missing file cannot make one lane stand out.
    Promise.all(
      graphics.map(async (graphic) => {
        const image = graphic.querySelector('img');
        if (!image || typeof image.decode !== 'function') throw new Error('Missing answer image');
        await image.decode();
      }),
    ).then(
      () => {
        for (const graphic of graphics) graphic.hidden = false;
      },
      () => {
        for (const graphic of graphics) graphic.remove();
      },
    );
  }
  return runner;
}

export function buildArithmeticSequence({ start, length, mode, maxValue, minValue = 0 }) {
  if (
    !Number.isSafeInteger(start) ||
    !Number.isInteger(length) ||
    length < 1 ||
    length > 100 ||
    !Number.isSafeInteger(maxValue) ||
    !Number.isSafeInteger(minValue) ||
    minValue > start ||
    start > maxValue
  )
    return [];
  const values = [];
  let current = start;
  for (let index = 0; index < length; index++) {
    if (!Number.isInteger(current) || current < minValue || current > maxValue) break;
    values.push(current);
    if (mode?.type === 'alt5_10') current += index % 2 === 0 ? 5 : 10;
    else if (mode?.type === 'alt50_100') current += index % 2 === 0 ? 50 : 100;
    else if (mode?.type === 'div2') {
      if (current % 2 !== 0) break;
      current /= 2;
    } else if (mode?.type === 'mul2') current *= 2;
    else if (Number.isInteger(mode?.step)) current += mode.step;
    else return [];
    if (current === values.at(-1)) break;
  }
  return values;
}

export function makeDistractors(target, { count, min = 0, max, random = Math.random } = {}) {
  if (
    !Number.isSafeInteger(target) ||
    !Number.isInteger(count) ||
    count < 0 ||
    !Number.isSafeInteger(min) ||
    !Number.isSafeInteger(max) ||
    min > max ||
    min > target ||
    target > max ||
    typeof random !== 'function'
  )
    return [];
  const available = max - min;
  if (!Number.isSafeInteger(available)) return [];
  const wanted = Math.min(count, available);
  const indices = new Set();
  for (let index = available - wanted; index < available; index++) {
    const pick = Math.floor(random() * (index + 1));
    indices.add(indices.has(pick) ? index : pick);
  }
  return [...indices].map((index) => {
    const value = min + index;
    return value >= target ? value + 1 : value;
  });
}

/** Strictly selects tagged content. No grade fallback or implicit content promotion. */
export function selectTasks(
  pool,
  { grade, topic, competency, count = 10, previousIds = [], seed = 1 } = {},
) {
  if (!Number.isInteger(grade) || grade < 1 || grade > 4 || !Array.isArray(pool)) return [];
  const used = new Set(previousIds);
  const eligible = pool.filter(
    (task) =>
      task &&
      Array.isArray(task.grades) &&
      task.grades.includes(grade) &&
      task.id &&
      task.prompt &&
      (!topic || task.topic === topic) &&
      (!competency || task.competency === competency) &&
      !used.has(task.id),
  );
  return shuffle(eligible, createSeededRandom(seed)).slice(0, Math.max(0, count));
}

export function validateTask(task) {
  const errors = [];
  if (!task || typeof task !== 'object') return ['task must be an object'];
  for (const field of ['id', 'subject', 'competency', 'topic', 'prompt', 'reviewStatus']) {
    if (typeof task[field] !== 'string' || !task[field].trim()) errors.push(`${field} is required`);
  }
  if (
    !Array.isArray(task.grades) ||
    !task.grades.length ||
    task.grades.some((grade) => !Number.isInteger(grade) || grade < 1 || grade > 4)
  )
    errors.push('grades must contain class levels 1–4');
  if (!Array.isArray(task.sources)) errors.push('sources must be an array');
  if (task.reviewStatus === 'verified' && (!task.sources?.length || !task.reviewer))
    errors.push('verified tasks require source(s) and reviewer');
  if (task.answers && (!Array.isArray(task.answers) || task.answers.length < 2))
    errors.push('answers must be an array of at least two options');
  if (
    Array.isArray(task.answers) &&
    task.answers.filter((answer) => answer?.correct === true).length > 1 &&
    task.answerPolicy !== 'multiple'
  )
    errors.push('multiple correct answers require answerPolicy="multiple"');
  if (
    task.answerPolicy === 'single' &&
    Array.isArray(task.answers) &&
    task.answers.filter((answer) => answer?.correct === true).length !== 1
  )
    errors.push('single-answer tasks require exactly one correct answer');
  return errors;
}
