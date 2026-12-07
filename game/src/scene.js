// The painted night scene of Marrow Bay: sky, moon, distant shore, river and
// the ferry's wooden deck. Everything is drawn in canvas 2D code — no images.
// The scene's focal point is the big low moon over the river, with the lantern
// rack glowing beneath it on the left and Bulo at the tiller on the right.
import { createSeededRandom, makeStars } from './random.js';

const WIDTH = 1280;
const HEIGHT = 720;
const HORIZON = 330;

// Draw the whole backdrop: sky, stars, moon, far shore, river, deck, mast.
export function drawScene(ctx, state, stars, time) {
  drawSky(ctx, stars, time);
  drawMoon(ctx, time);
  drawFarShore(ctx);
  drawRiver(ctx, time);
  drawFerryDeck(ctx, time);
  drawMast(ctx, time);
  if (state.won) drawDepartingLanterns(ctx, time);
}

// Deep blue night sky with twinkling stars.
function drawSky(ctx, stars, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, HORIZON);
  sky.addColorStop(0, '#0a0e2a');
  sky.addColorStop(0.6, '#1b2450');
  sky.addColorStop(1, '#3a2f5e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, WIDTH, HORIZON + 40);
  for (const star of stars) {
    const twinkle = 0.45 + 0.55 * Math.abs(Math.sin(time * 0.8 + star.twinkle));
    ctx.globalAlpha = twinkle;
    ctx.fillStyle = '#e8ecff';
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

// The big low moon over the river, with a soft halo and crater shading.
function drawMoon(ctx, time) {
  const mx = 640;
  const my = 150;
  const glow = ctx.createRadialGradient(mx, my, 20, mx, my, 170);
  glow.addColorStop(0, 'rgba(255, 240, 190, 0.55)');
  glow.addColorStop(1, 'rgba(255, 240, 190, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(mx - 180, my - 180, 360, 360);
  ctx.fillStyle = '#ffeec2';
  ctx.beginPath();
  ctx.arc(mx, my, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(214, 190, 140, 0.55)';
  ctx.beginPath();
  ctx.arc(mx - 22, my - 14, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(mx + 18, my + 16, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(mx + 26, my - 24, 5, 0, Math.PI * 2);
  ctx.fill();
  // A thin moon-path shimmering down the river.
  ctx.fillStyle = `rgba(255, 238, 194, ${0.10 + 0.04 * Math.sin(time * 0.7)})`;
  ctx.beginPath();
  ctx.moveTo(mx - 46, HORIZON + 6);
  ctx.lineTo(mx + 46, HORIZON + 6);
  ctx.lineTo(mx + 90, 470);
  ctx.lineTo(mx - 90, 470);
  ctx.closePath();
  ctx.fill();
}

// The far shore: dark rooftops and one lit window, low on the horizon.
function drawFarShore(ctx) {
  ctx.fillStyle = '#141a38';
  ctx.beginPath();
  ctx.moveTo(0, HORIZON);
  ctx.lineTo(0, HORIZON - 26);
  ctx.lineTo(90, HORIZON - 26);
  ctx.lineTo(120, HORIZON - 52);
  ctx.lineTo(170, HORIZON - 52);
  ctx.lineTo(200, HORIZON - 26);
  ctx.lineTo(420, HORIZON - 26);
  ctx.lineTo(450, HORIZON - 44);
  ctx.lineTo(520, HORIZON - 44);
  ctx.lineTo(560, HORIZON - 26);
  ctx.lineTo(980, HORIZON - 26);
  ctx.lineTo(1010, HORIZON - 58);
  ctx.lineTo(1080, HORIZON - 58);
  ctx.lineTo(1110, HORIZON - 26);
  ctx.lineTo(WIDTH, HORIZON - 26);
  ctx.lineTo(WIDTH, HORIZON);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffca6a';
  ctx.fillRect(1028, HORIZON - 48, 8, 10);
  ctx.fillRect(452, HORIZON - 36, 7, 8);
}

// The river: dark water with slow drifting light streaks.
function drawRiver(ctx, time) {
  const water = ctx.createLinearGradient(0, HORIZON, 0, 500);
  water.addColorStop(0, '#232c5c');
  water.addColorStop(1, '#10173a');
  ctx.fillStyle = water;
  ctx.fillRect(0, HORIZON, WIDTH, 500 - HORIZON);
  ctx.strokeStyle = 'rgba(180, 200, 255, 0.20)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    const y = HORIZON + 22 + i * 20;
    const drift = Math.sin(time * 0.5 + i * 1.7) * 26;
    ctx.beginPath();
    ctx.moveTo(80 + drift + i * 40, y);
    ctx.lineTo(420 + drift + i * 30, y);
    ctx.stroke();
  }
}

// The ferry deck: warm planks, a rail, and the mast the bell hangs from.
function drawFerryDeck(ctx, time) {
  const deck = ctx.createLinearGradient(0, 500, 0, 592);
  deck.addColorStop(0, '#6b4a2f');
  deck.addColorStop(1, '#4a3120');
  ctx.fillStyle = deck;
  ctx.fillRect(0, 500, WIDTH, 92);
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.lineWidth = 2;
  for (let x = 0; x < WIDTH; x += 86) {
    ctx.beginPath();
    ctx.moveTo(x, 500);
    ctx.lineTo(x - 14, 592);
    ctx.stroke();
  }
  ctx.fillStyle = '#7d5738';
  ctx.fillRect(0, 500, WIDTH, 10);
  // Rail posts along the deck edge.
  ctx.fillStyle = '#3d2716';
  for (let x = 40; x < WIDTH; x += 160) {
    ctx.fillRect(x, 470, 10, 32);
  }
  ctx.fillRect(0, 466, WIDTH, 8);
}

// The mast with the brass bell's rope, swaying almost imperceptibly.
function drawMast(ctx, time) {
  const sway = Math.sin(time * 0.4) * 2;
  ctx.strokeStyle = '#4a3120';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(925 + sway, 470);
  ctx.lineTo(925 + sway, 60);
  ctx.stroke();
  ctx.strokeStyle = '#3d2716';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(925 + sway, 70);
  ctx.lineTo(1010, 96);
  ctx.stroke();
}

// Once the ferry sails, paper lanterns rise over the bay.
function drawDepartingLanterns(ctx, time) {
  for (let i = 0; i < 9; i++) {
    const x = 120 + i * 130 + Math.sin(time * 0.6 + i) * 12;
    const y = 300 - ((time * 22 + i * 47) % 260);
    drawPaperLantern(ctx, x, y, 16, 0.9, true);
  }
}

// One paper lantern: warm glowing body, dark ribs and a tassel.
export function drawPaperLantern(ctx, x, y, radius, glowStrength, lit) {
  if (lit) {
    const glow = ctx.createRadialGradient(x, y, 4, x, y, radius * 3.2);
    glow.addColorStop(0, `rgba(255, 190, 90, ${0.5 * glowStrength})`);
    glow.addColorStop(1, 'rgba(255, 190, 90, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, radius * 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = lit ? '#ffd98a' : '#c9b8a0';
  ctx.beginPath();
  ctx.ellipse(x, y, radius, radius * 1.15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = lit ? '#b3541e' : '#8a7a68';
  ctx.lineWidth = 1.5;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.ellipse(x, y, radius * (1 - Math.abs(i) * 0.28), radius * 1.15, 0, -0.9, 0.9);
    ctx.stroke();
  }
  ctx.fillStyle = '#7a4a22';
  ctx.fillRect(x - radius * 0.32, y - radius * 1.28, radius * 0.64, radius * 0.22);
  ctx.fillRect(x - 2, y + radius * 1.1, 4, radius * 0.55);
}

// Stars for this scene, built once from a fixed seed.
export function buildStars() {
  return makeStars(createSeededRandom(20261206), 90, WIDTH, 240);
}
