// Warung Malam — the painted night scene, drawn fresh every frame on canvas.
// No image files: the sky, the stall, the shelf, the counter and Mama are all
// gradients, arcs and polygons in a warm night palette, so the game ships
// with zero assets and zero network requests.

const SKY_TOP = '#1b1033';
const SKY_MID = '#3a1c4d';
const SKY_LOW = '#7a3b2e';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function star(ctx, x, y, r, twinkle) {
  ctx.save();
  ctx.globalAlpha = 0.35 + 0.45 * twinkle;
  ctx.fillStyle = '#ffe9b0';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSky(ctx, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, 540);
  sky.addColorStop(0, SKY_TOP);
  sky.addColorStop(0.55, SKY_MID);
  sky.addColorStop(1, SKY_LOW);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 540);
  // Moon and its halo, top right.
  const halo = ctx.createRadialGradient(1120, 84, 8, 1120, 84, 120);
  halo.addColorStop(0, 'rgba(255, 236, 180, 0.55)');
  halo.addColorStop(1, 'rgba(255, 236, 180, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(980, -40, 280, 260);
  ctx.fillStyle = '#ffedb8';
  ctx.beginPath();
  ctx.arc(1120, 84, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8c98f';
  ctx.beginPath();
  ctx.arc(1108, 74, 7, 0, Math.PI * 2);
  ctx.arc(1132, 96, 5, 0, Math.PI * 2);
  ctx.fill();
  const stars = [[80, 60], [210, 34], [330, 78], [470, 44], [620, 66], [760, 36], [900, 58], [1010, 30], [60, 150], [1180, 160]];
  stars.forEach(([x, y], i) => star(ctx, x, y, 2 + (i % 2), 0.5 + 0.5 * Math.sin(t * 0.001 + i * 1.7)));
  // Distant rooftops, dark silhouettes along the horizon.
  ctx.fillStyle = '#241335';
  ctx.beginPath();
  ctx.moveTo(0, 300);
  ctx.lineTo(120, 252); ctx.lineTo(240, 300); ctx.lineTo(360, 258);
  ctx.lineTo(520, 306); ctx.lineTo(660, 262); ctx.lineTo(820, 304);
  ctx.lineTo(980, 256); ctx.lineTo(1140, 302); ctx.lineTo(1280, 264);
  ctx.lineTo(1280, 540); ctx.lineTo(0, 540);
  ctx.closePath();
  ctx.fill();
  // Warm windows glowing in the distance.
  ctx.fillStyle = 'rgba(255, 190, 90, 0.75)';
  [[150, 282], [430, 284], [700, 282], [1010, 282]].forEach(([x, y]) => ctx.fillRect(x, y, 14, 10));
}

function drawStringLights(ctx, t) {
  ctx.strokeStyle = '#2c1a12';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(40, 96);
  ctx.quadraticCurveTo(640, 168, 1240, 96);
  ctx.stroke();
  const bulbs = ['#ffd166', '#ff7b54', '#ffe9a8', '#ff9e6b'];
  for (let i = 0; i < 17; i++) {
    const f = i / 16;
    const x = 40 + f * 1200;
    const y = 96 + Math.sin(f * Math.PI) * 52 + Math.sin(t * 0.0012 + i) * 1.5;
    const glow = ctx.createRadialGradient(x, y, 2, x, y, 22);
    glow.addColorStop(0, bulbs[i % 4]);
    glow.addColorStop(1, 'rgba(255, 180, 80, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 22, y - 22, 44, 44);
    ctx.fillStyle = bulbs[i % 4];
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawShelf(ctx, state, hovered) {
  // Wooden spice shelf on the left wall, with jars and the dried chili.
  ctx.fillStyle = '#4a2c17';
  ctx.fillRect(84, 138, 252, 14);
  ctx.fillRect(84, 232, 252, 14);
  ctx.fillRect(84, 326, 252, 14);
  ctx.fillStyle = '#5d3a20';
  ctx.fillRect(92, 152, 236, 4);
  const jars = [
    { x: 104, color: '#d9a441', label: 'kunyit' },
    { x: 158, color: '#c96f2e', label: 'ketumbar' },
    { x: 212, color: '#8a5a2b', label: 'kayu manis' },
    { x: 266, color: '#e8dcc0', label: 'garam' },
  ];
  jars.forEach(({ x, color }) => {
    ctx.fillStyle = color;
    roundRect(ctx, x, 176, 40, 56, 8);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.fillRect(x + 6, 182, 8, 40);
  });
  // The dried chili hangs on the shelf until the player takes it.
  if (!state.chili) {
    ctx.strokeStyle = '#7a2e12';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(300, 246);
    ctx.lineTo(300, 262);
    ctx.stroke();
    ctx.fillStyle = '#c1272d';
    ctx.beginPath();
    ctx.ellipse(300, 292, 13, 30, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e2483d';
    ctx.beginPath();
    ctx.ellipse(296, 284, 5, 18, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2e7d32';
    ctx.fillRect(296, 258, 8, 8);
  }
  if (hovered === 'shelf') {
    ctx.strokeStyle = 'rgba(255, 209, 102, 0.95)';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    roundRect(ctx, 76, 130, 268, 212, 14);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

function drawCounter(ctx, state, hovered) {
  // The long wooden counter, with a wok, a lantern and the space under it.
  const wood = ctx.createLinearGradient(0, 440, 0, 540);
  wood.addColorStop(0, '#7a4a26');
  wood.addColorStop(1, '#4a2a14');
  ctx.fillStyle = wood;
  ctx.fillRect(60, 440, 1160, 100);
  ctx.fillStyle = '#8a5a30';
  ctx.fillRect(60, 440, 1160, 10);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  for (let x = 120; x < 1200; x += 90) ctx.fillRect(x, 452, 3, 84);
  // Wok on the stove, left of centre, with rising steam.
  ctx.fillStyle = '#2b2b30';
  ctx.beginPath();
  ctx.ellipse(560, 428, 74, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3d3d44';
  ctx.beginPath();
  ctx.ellipse(560, 422, 62, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 240, 210, 0.5)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(530 + i * 30, 410);
    ctx.quadraticCurveTo(524 + i * 30, 384, 534 + i * 30, 362);
    ctx.stroke();
  }
  // Paper lantern hanging over the counter.
  ctx.strokeStyle = '#2c1a12';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(700, 120);
  ctx.lineTo(700, 158);
  ctx.stroke();
  const lantern = ctx.createRadialGradient(700, 196, 6, 700, 196, 60);
  lantern.addColorStop(0, 'rgba(255, 120, 60, 0.9)');
  lantern.addColorStop(1, 'rgba(255, 120, 60, 0)');
  ctx.fillStyle = lantern;
  ctx.fillRect(636, 132, 128, 128);
  ctx.fillStyle = '#ff5a3c';
  ctx.beginPath();
  ctx.ellipse(700, 196, 34, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd166';
  ctx.fillRect(688, 156, 24, 8);
  ctx.fillRect(688, 228, 24, 8);
  // Under the counter: a cloth, and the mortar peeking out until taken.
  ctx.fillStyle = '#5b3a8c';
  ctx.beginPath();
  ctx.moveTo(408, 468);
  ctx.lineTo(768, 468);
  ctx.lineTo(752, 540);
  ctx.lineTo(424, 540);
  ctx.closePath();
  ctx.fill();
  if (!state.mortar) {
    ctx.fillStyle = '#6d6d75';
    ctx.beginPath();
    ctx.ellipse(588, 516, 46, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8a8a92';
    ctx.beginPath();
    ctx.ellipse(588, 508, 38, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  if (hovered === 'under') {
    ctx.strokeStyle = 'rgba(255, 209, 102, 0.95)';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    roundRect(ctx, 400, 460, 376, 88, 12);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

function drawMama(ctx, state, hovered, t) {
  // Mama behind the counter, right side: kebaya, apron, hair bun, warm face.
  const bob = Math.sin(t * 0.0011) * 2;
  ctx.save();
  ctx.translate(962, 196 + bob);
  // Hair bun and head.
  ctx.fillStyle = '#1e1410';
  ctx.beginPath();
  ctx.arc(0, -118, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2c29b';
  ctx.beginPath();
  ctx.arc(0, -84, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1e1410';
  ctx.beginPath();
  ctx.arc(0, -96, 42, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, -118, 20, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  // Eyes, smile, blush — she reads by silhouette even at a glance.
  ctx.fillStyle = '#241a12';
  ctx.beginPath();
  ctx.arc(-15, -84, 4, 0, Math.PI * 2);
  ctx.arc(15, -84, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a4a2a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -70, 14, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255, 120, 120, 0.4)';
  ctx.beginPath();
  ctx.arc(-26, -68, 7, 0, Math.PI * 2);
  ctx.arc(26, -68, 7, 0, Math.PI * 2);
  ctx.fill();
  // Kebaya and apron down to the counter.
  ctx.fillStyle = '#b03a5b';
  ctx.beginPath();
  ctx.moveTo(-72, 180);
  ctx.quadraticCurveTo(-78, 20, -46, -38);
  ctx.lineTo(46, -38);
  ctx.quadraticCurveTo(78, 20, 72, 180);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f3e2c7';
  ctx.beginPath();
  ctx.moveTo(-40, 180);
  ctx.lineTo(-30, -20);
  ctx.lineTo(30, -20);
  ctx.lineTo(40, 180);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#b03a5b';
  ctx.beginPath();
  ctx.ellipse(0, -18, 34, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // One hand rests on the counter, holding a wooden spoon.
  ctx.fillStyle = '#f2c29b';
  ctx.beginPath();
  ctx.arc(58, 120, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#6d4520';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(58, 120);
  ctx.lineTo(78, 74);
  ctx.stroke();
  ctx.restore();
  if (hovered === 'mama') {
    ctx.strokeStyle = 'rgba(255, 209, 102, 0.95)';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    roundRect(ctx, 820, 160, 284, 388, 16);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

export function drawScene(ctx, state, t) {
  drawSky(ctx, t);
  drawStringLights(ctx, t);
  drawShelf(ctx, state, state.hovered);
  drawCounter(ctx, state, state.hovered);
  drawMama(ctx, state, state.hovered, t);
}
