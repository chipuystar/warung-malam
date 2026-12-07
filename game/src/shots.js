// Warung Malam — staging for screenshots. ?shot=title|play|both|win (with
// an optional &seed=) puts the game in that exact moment instead of running
// the loop, paints it, and sets window.__shotReady so a screenshot runner
// knows the frame is settled. These are real states of the real game.

import { SCREEN_PLAY, SCREEN_TITLE, SCREEN_WIN, createState } from './state.js';

export function stageShot(state, shot) {
  if (shot === 'title') {
    state.screen = SCREEN_TITLE;
    state.line = 'Malam turun di gang kecil itu, dan lampu warung Mama baru saja menyala.';
    state.speaker = 'Warung Malam';
    return;
  }
  if (shot === 'both') {
    state.screen = SCREEN_PLAY;
    state.chili = true;
    state.mortar = true;
    state.talked = true;
    state.line = '"Cabai dan cobeknya sudah ada. Ulek cabainya di cobek itu, Nak — sambalnya akan kembali."';
    state.speaker = 'Mama';
    state.objective = 'Tujuan: pilih cabai di tasmu, lalu klik cobeknya untuk mengulek.';
    state.clicks = 4;
    return;
  }
  if (shot === 'win') {
    state.screen = SCREEN_WIN;
    state.chili = true;
    state.mortar = true;
    state.sambal = true;
    state.talked = true;
    state.line = '"Itu dia! Bau sambal ini… aku ingat sekarang! Terima kasih, Nak!"';
    state.speaker = 'Mama';
    state.clicks = 7;
    return;
  }
  // Default: play, at the opening line, nothing found yet.
  state.screen = SCREEN_PLAY;
  state.talked = true;
  state.line = 'Mama menatapmu dengan senyum lelah. "Resep sambalku hilang, Nak."';
  state.speaker = 'Mama';
  state.objective = 'Tujuan: temukan cabai kering dan cobek batu, lalu ulek sambalnya.';
  state.clicks = 1;
}

export function freshShotState(shot) {
  const state = createState();
  stageShot(state, shot);
  return state;
}
