// Warung Malam — the three clickable hotspots, in the game's 1280x720 space.
// Each one knows its rectangle, its label for the hover tooltip, and the
// hint the cursor shows. Hit-testing here is pure geometry, no drawing.

export const HOTSPOT_SHELF = 'shelf';
export const HOTSPOT_UNDER = 'under';
export const HOTSPOT_MAMA = 'mama';

export const HOTSPOTS = [
  {
    id: HOTSPOT_SHELF,
    label: 'Rak Bumbu',
    hint: 'Rak bumbu — ada yang merah di sana',
    x: 84, y: 138, w: 252, h: 196,
  },
  {
    id: HOTSPOT_UNDER,
    label: 'Bawah Meja',
    hint: 'Bawah meja — sesuatu terselip di sana',
    x: 408, y: 468, w: 360, h: 72,
  },
  {
    id: HOTSPOT_MAMA,
    label: 'Mama',
    hint: 'Mama — tanya soal resep sambal',
    x: 828, y: 168, w: 268, h: 372,
  },
];

export function hotspotAt(px, py) {
  for (const spot of HOTSPOTS) {
    if (px >= spot.x && px <= spot.x + spot.w && py >= spot.y && py <= spot.y + spot.h) {
      return spot;
    }
  }
  return null;
}

// Inventory slots, also in 1280x720 space, matching render.js exactly.
export const SLOT_CHILI = { x: 36, y: 640, w: 96, h: 64 };
export const SLOT_MORTAR = { x: 144, y: 640, w: 96, h: 64 };
export const SLOT_SAMBAL = { x: 252, y: 640, w: 96, h: 64 };

export function slotAt(px, py) {
  if (px >= SLOT_CHILI.x && px <= SLOT_CHILI.x + SLOT_CHILI.w &&
      py >= SLOT_CHILI.y && py <= SLOT_CHILI.y + SLOT_CHILI.h) return 'chili';
  if (px >= SLOT_MORTAR.x && px <= SLOT_MORTAR.x + SLOT_MORTAR.w &&
      py >= SLOT_MORTAR.y && py <= SLOT_MORTAR.y + SLOT_MORTAR.h) return 'mortar';
  if (px >= SLOT_SAMBAL.x && px <= SLOT_SAMBAL.x + SLOT_SAMBAL.w &&
      py >= SLOT_SAMBAL.y && py <= SLOT_SAMBAL.y + SLOT_SAMBAL.h) return 'sambal';
  return null;
}
