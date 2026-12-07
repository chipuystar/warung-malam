// Warung Malam — boot, mouse input and the frame loop. One canvas, one
// fixed 1280x720 world scaled to the window, mouse click only. The game
// moves between three screens: title, play and win, and every click goes
// through handleClick so the story, the inventory and Mama's memory stay
// in step with each other.
//
// ?shot=title|play|both|win stages a scene for a screenshot instead of
// running the loop, paints it twice and sets window.__shotReady.

import { SCREEN_PLAY, SCREEN_TITLE, SCREEN_WIN, createState, resetState } from './state.js';
import { HOTSPOT_MAMA, HOTSPOT_SHELF, HOTSPOT_UNDER, hotspotAt, slotAt } from './hotspots.js';
import {
  combineLine,
  emptySpotLine,
  hintLine,
  mamaLine,
  shelfLine,
  underCounterLine,
} from './dialogue.js';
import { render } from './render.js';
import { stageShot } from './shots.js';

const W = 1280;
const H = 720;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

let state = createState();
let mouse = { x: 0, y: 0 };

function fitCanvas() {
  const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
  canvas.width = Math.floor(W * scale * window.devicePixelRatio);
  canvas.height = Math.floor(H * scale * window.devicePixelRatio);
  canvas.style.width = W * scale + 'px';
  canvas.style.height = H * scale + 'px';
  ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
}

function toWorld(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

function say(speaker, line) {
  state.speaker = speaker;
  state.line = line;
  statusEl.textContent = speaker + ': ' + line;
}

function applyDialogue(result) {
  say(result.speaker, result.line);
}

function clickInventory(slot) {
  if (slot === 'chili' && !state.chili) return false;
  if (slot === 'mortar' && !state.mortar) return false;
  if (slot === 'sambal' && !state.sambal) return false;
  // Clicking the other slot while one is selected combines them.
  if (state.selected && state.selected !== slot) {
    const pair = [state.selected, slot].sort().join('+');
    if (pair === 'chili+mortar' && !state.sambal) {
      state.sambal = true;
      state.selected = 'sambal';
      applyDialogue(combineLine());
      state.objective = 'Tujuan: sambal sudah jadi — sajikan pada Mama.';
      return true;
    }
    state.selected = slot;
    return true;
  }
  state.selected = state.selected === slot ? null : slot;
  return true;
}

function clickHotspot(spot) {
  // Pick the line BEFORE changing any flag: the line must describe the
  // find itself, not the empty shelf or counter left behind afterwards.
  if (spot.id === HOTSPOT_SHELF) {
    const result = shelfLine(state);
    if (!state.chili) {
      state.chili = true;
      state.objective = 'Tujuan: cabai ketemu. Sekarang cari cobek batu di bawah meja.';
    }
    applyDialogue(result);
    return;
  }
  if (spot.id === HOTSPOT_UNDER) {
    const result = underCounterLine(state);
    if (!state.mortar) {
      state.mortar = true;
      state.objective = 'Tujuan: cobek ketemu. Sekarang cari cabai kering di rak bumbu.';
    }
    applyDialogue(result);
    return;
  }
  // Mama: her first line is the introduction; only afterwards does she
  // repeat the story, so mark her as talked to after picking the line.
  const result = mamaLine(state);
  state.talked = true;
  if (state.sambal) {
    state.screen = SCREEN_WIN;
    applyDialogue(result);
    return;
  }
  applyDialogue(result);
}

function handleClick(event) {
  const point = toWorld(event);
  state.clicks += 1;
  state.mouse = point;

  if (state.screen === SCREEN_TITLE) {
    // Any click on the title screen starts the game.
    state = resetState(state);
    state.mouse = point;
    say(state.speaker, state.line);
    return;
  }
  if (state.screen === SCREEN_WIN) {
    // Any click on the win screen plays again.
    state = resetState(state);
    state.mouse = point;
    say(state.speaker, state.line);
    return;
  }

  // The "?" hint button lives at the top right of the dialogue bar.
  if (point.x >= 1203 && point.x <= 1229 && point.y >= 553 && point.y <= 579) {
    applyDialogue(hintLine(state));
    return;
  }

  const slot = slotAt(point.x, point.y);
  if (slot) {
    clickInventory(slot);
    return;
  }

  const spot = hotspotAt(point.x, point.y);
  if (spot) {
    clickHotspot(spot);
    return;
  }

  applyDialogue(emptySpotLine());
}

function handleMove(event) {
  const point = toWorld(event);
  state.mouse = point;
  mouse = point;
  const spot = hotspotAt(point.x, point.y);
  state.hovered = spot ? spot.id : null;
  canvas.style.cursor = spot || slotAt(point.x, point.y) ? 'pointer' : 'default';
}

function frame(time) {
  render(ctx, state, time);
  requestAnimationFrame(frame);
}

function boot() {
  fitCanvas();
  window.addEventListener('resize', fitCanvas);
  canvas.addEventListener('click', handleClick);
  canvas.addEventListener('mousemove', handleMove);

  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (shot) {
    stageShot(state, shot);
    render(ctx, state, 1200);
    render(ctx, state, 1200);
    window.__shotReady = true;
    return;
  }
  requestAnimationFrame(frame);
}

boot();
