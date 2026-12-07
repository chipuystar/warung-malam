// Warung Malam — the game's memory: what the player has found, what Mama
// already knows, and which screen is showing. Nothing here draws anything;
// render.js paints this state, and the hotspot handlers in main.js change it.

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_WIN = 'win';

export function createState() {
  return {
    screen: SCREEN_TITLE,
    // Inventory: two objects the bounty asks for — dried chili and stone mortar.
    chili: false,
    mortar: false,
    // The third, made thing: sambal, ground by combining chili with mortar.
    sambal: false,
    // Which inventory slot the player has picked up with the mouse, if any.
    selected: null,
    // Mama remembers the conversation, so her lines change as the story moves.
    talked: false,
    askedAboutRecipe: false,
    clicks: 0,
    // The line currently showing in the dialogue bar.
    line: 'Malam turun di gang kecil itu, dan lampu warung Mama baru saja menyala.',
    speaker: 'Warung Malam',
    // A short objective line under the dialogue, always visible while playing.
    objective: 'Klik Mama untuk menyapa, lalu cari yang hilang di warung ini.',
    hovered: null,
    hintShown: false,
  };
}

export function resetState(state) {
  const fresh = createState();
  fresh.screen = SCREEN_PLAY;
  fresh.line = 'Mama menatapmu dengan senyum lelah. "Resep sambalku hilang, Nak."';
  fresh.speaker = 'Mama';
  fresh.objective = 'Tujuan: temukan cabai kering dan cobek batu, lalu ulek sambalnya.';
  return fresh;
}

export function hasBothIngredients(state) {
  return state.chili && state.mortar;
}
