// Warung Malam — everything the player reads: the dialogue bar, the
// inventory strip, the title screen and the win screen. The painted scene
// itself lives in scene.js; this file paints the interface over it.

import { SCREEN_PLAY, SCREEN_TITLE, SCREEN_WIN } from './state.js';
import { HOTSPOTS } from './hotspots.js';
import { drawScene } from './scene.js';

const W = 1280;
const H = 720;

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const trial = line ? line + ' ' + word : word;
    if (ctx.measureText(trial).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = trial;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawDialogueBar(ctx, state) {
  ctx.fillStyle = 'rgba(16, 8, 24, 0.92)';
  ctx.fillRect(0, 548, W, 82);
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 548);
  ctx.lineTo(W, 548);
  ctx.stroke();
  ctx.fillStyle = '#ffd166';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(state.speaker, 36, 558);
  // Objective, small, top right of the bar, beside the speaker name so it
  // never collides with a two-line dialogue.
  ctx.fillStyle = '#c9a86a';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(state.objective, 1192, 562);
  ctx.textAlign = 'left';
  // The "?" hint button, top right corner of the dialogue bar.
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.arc(1216, 566, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#241a12';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('?', 1216, 557);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#f3e9d2';
  ctx.font = '19px Georgia, serif';
  const lines = wrapText(ctx, state.line, 1210);
  lines.slice(0, 2).forEach((text, i) => ctx.fillText(text, 36, 584 + i * 22));
}

function drawChiliIcon(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#c1272d';
  ctx.beginPath();
  ctx.ellipse(0, 6, 10, 22, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e2483d';
  ctx.beginPath();
  ctx.ellipse(-3, 0, 4, 14, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e7d32';
  ctx.fillRect(-3, -18, 6, 7);
  ctx.restore();
}

function drawMortarIcon(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#6d6d75';
  ctx.beginPath();
  ctx.ellipse(0, 4, 24, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a8a92';
  ctx.beginPath();
  ctx.ellipse(0, 0, 19, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#4a4a52';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-8, -14);
  ctx.lineTo(10, 2);
  ctx.stroke();
  ctx.restore();
}

function drawSambalIcon(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#8a2a12';
  ctx.beginPath();
  ctx.ellipse(0, 6, 24, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c1272d';
  ctx.beginPath();
  ctx.ellipse(0, 2, 19, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.arc(-8, 0, 2, 0, Math.PI * 2);
  ctx.arc(6, 3, 2, 0, Math.PI * 2);
  ctx.arc(12, -1, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSlot(ctx, x, y, label, hasItem, selected, drawIcon) {
  ctx.fillStyle = selected ? '#4a2c17' : 'rgba(255, 255, 255, 0.07)';
  ctx.strokeStyle = selected ? '#ffd166' : '#8a6a4a';
  ctx.lineWidth = selected ? 3 : 2;
  ctx.beginPath();
  ctx.rect(x, y, 96, 64);
  ctx.fill();
  ctx.stroke();
  if (hasItem && drawIcon) {
    drawIcon(ctx, x + 48, y + 30, 1);
  } else {
    ctx.fillStyle = 'rgba(243, 233, 210, 0.35)';
    ctx.font = '26px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', x + 48, y + 30);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
  }
  ctx.fillStyle = '#e8dcc0';
  ctx.font = '13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, x + 48, y + 70);
  ctx.textAlign = 'left';
}

function drawInventory(ctx, state) {
  ctx.fillStyle = '#1d1024';
  ctx.fillRect(0, 630, W, 90);
  ctx.strokeStyle = '#5d3a20';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 630);
  ctx.lineTo(W, 630);
  ctx.stroke();
  ctx.fillStyle = '#ffd166';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('TAS — barang yang kau bawa', 380, 656);
  drawSlot(ctx, 36, 640, 'Cabai kering', state.chili, state.selected === 'chili', drawChiliIcon);
  drawSlot(ctx, 144, 640, 'Cobek batu', state.mortar, state.selected === 'mortar', drawMortarIcon);
  drawSlot(ctx, 252, 640, 'Sambal', state.sambal, state.selected === 'sambal', drawSambalIcon);
  // Hint and click counter on the right of the strip.
  ctx.fillStyle = '#c9a86a';
  ctx.font = 'italic 15px Georgia, serif';
  ctx.textAlign = 'right';
  const hint = state.selected
    ? 'Item dipilih — klik item lain untuk menggunakannya, atau klik Mama.'
    : 'Klik rak bumbu, bawah meja, atau Mama. Klik item di tas untuk memilihnya.';
  ctx.fillText(hint, 1244, 656);
  ctx.fillText('Klik: ' + state.clicks + '   •   Klik ? untuk petunjuk', 1244, 682);
  ctx.textAlign = 'left';
  // Hover tooltip: the cursor says what will answer back.
  if (state.hovered) {
    const spot = HOTSPOTS.find((s) => s.id === state.hovered);
    if (spot && state.mouse) {
      const label = spot.hint;
      ctx.font = 'bold 15px Georgia, serif';
      const tw = ctx.measureText(label).width + 24;
      const tx = Math.min(Math.max(state.mouse.x + 14, 8), W - tw - 8);
      const ty = Math.max(state.mouse.y - 34, 8);
      ctx.fillStyle = 'rgba(16, 8, 24, 0.95)';
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.rect(tx, ty, tw, 28);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffe9a8';
      ctx.fillText(label, tx + 12, ty + 6);
    }
  }
}

function drawTitle(ctx, t) {
  ctx.fillStyle = 'rgba(10, 5, 18, 0.72)';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd166';
  ctx.font = 'bold 84px Georgia, serif';
  ctx.fillText('WARUNG MALAM', W / 2, 210);
  ctx.fillStyle = '#ff9e6b';
  ctx.font = 'italic 30px Georgia, serif';
  ctx.fillText('— Cari Resep Sambal Mama —', W / 2, 300);
  ctx.fillStyle = '#f3e9d2';
  ctx.font = '20px Georgia, serif';
  ctx.fillText('Sebuah game point-and-click. Malam hari di warung kecil,', W / 2, 380);
  ctx.fillText('resep sambal Mama hilang — dan hanya kamu yang bisa menemukannya.', W / 2, 410);
  const pulse = 0.65 + 0.35 * Math.sin(t * 0.004);
  ctx.save();
  ctx.globalAlpha = pulse;
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.roundRect(W / 2 - 190, 470, 380, 64, 12);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#241a12';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText('▶  MULAI BERMAIN', W / 2, 492);
  ctx.fillStyle = '#c9a86a';
  ctx.font = '16px Georgia, serif';
  ctx.fillText('Mouse saja. Klik rak bumbu, bawah meja, dan Mama.', W / 2, 580);
  ctx.textAlign = 'left';
}

function drawWin(ctx, state) {
  ctx.fillStyle = '#0d0613';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd166';
  ctx.font = 'bold 56px Georgia, serif';
  ctx.fillText('SAMBAL MAMA KEMBALI!', W / 2, 150);
  ctx.fillStyle = '#f3e9d2';
  ctx.font = '22px Georgia, serif';
  ctx.fillText('Mama mencicipi sambalmu, matanya berkaca-kaca.', W / 2, 210);
  ctx.fillText('"Ini dia resepku… cabai kering, cobek batu, dan tangan yang sabar."', W / 2, 244);
  // The recovered recipe card.
  ctx.fillStyle = '#f3e2c7';
  ctx.beginPath();
  ctx.roundRect(W / 2 - 260, 290, 520, 150, 14);
  ctx.fill();
  ctx.fillStyle = '#241a12';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('RESEP SAMBAL MAMA', W / 2, 318);
  ctx.font = '19px Georgia, serif';
  ctx.fillText('Cabai kering — ulek di cobek batu', W / 2, 356);
  ctx.fillText('Tambah garam, jeruk limau, dan sabar.', W / 2, 388);
  ctx.fillText('Sajikan selagi hangat.', W / 2, 416);
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.roundRect(W / 2 - 150, 480, 300, 60, 12);
  ctx.fill();
  ctx.fillStyle = '#241a12';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('↻  MAIN LAGI', W / 2, 500);
  ctx.fillStyle = '#c9a86a';
  ctx.font = '16px Georgia, serif';
  ctx.fillText('Selesai dalam ' + state.clicks + ' klik.', W / 2, 580);
  ctx.textAlign = 'left';
}

export function render(ctx, state, t) {
  ctx.clearRect(0, 0, W, H);
  if (state.screen === SCREEN_TITLE) {
    // Title paints over the scene so the warung is visible behind it.
    drawScene(ctx, state, t);
    drawTitle(ctx, t);
    return;
  }
  drawScene(ctx, state, t);
  drawDialogueBar(ctx, state);
  drawInventory(ctx, state);
  if (state.screen === SCREEN_WIN) drawWin(ctx, state);
}
