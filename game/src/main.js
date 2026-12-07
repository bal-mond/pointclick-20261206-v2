// The Lantern Ferry of Marrow Bay — boot, render loop and input.
// Wren, a young lantern-keeper, must light the last paper lantern and ring
// the brass bell twice so Old Bulo's ferry can leave across the bay.
// One canvas, 1280x720, scaled to the window; all art is drawn in code.
import { createGameState, resetGameState } from './state.js';
import { say } from './dialogue.js';
import { drawScene, buildStars, drawPaperLantern } from './scene.js';
import { drawBulo, drawLanternRack, drawTicketBox, drawBrazier, drawBell, drawCushion } from './characters.js';
import { hotspotAt, cursorLabel, drawHotspotHints, PLAY_AGAIN } from './hotspots.js';
import { drawInventoryStrip, inventorySlotAt } from './inventory.js';
import { handleHotspotClick, handleInventoryClick, useItemOn } from './puzzles.js';
import { playSound } from './audio.js';
import { applyShot, shotFromUrl } from './shots.js';

const WIDTH = 1280;
const HEIGHT = 720;
const DIALOGUE_Y = 592;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createGameState();
const stars = buildStars();
let hovered = null;
let mouse = { x: -1, y: -1 };
let frozenTime = null;

// Screenshot mode: a fixed state and a frozen clock, so renders are identical.
const { shot } = shotFromUrl();
if (shot) frozenTime = applyShot(state, shot);

// --- Input: mouse position in scene coordinates, clicks, and keys. ---

function toScene(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * WIDTH,
    y: ((clientY - rect.top) / rect.height) * HEIGHT,
  };
}

canvas.addEventListener('mousemove', (event) => {
  const point = toScene(event.clientX, event.clientY);
  mouse = point;
  hovered = hotspotAt(state, point.x, point.y);
  canvas.style.cursor = hovered ? 'pointer' : 'default';
});

canvas.addEventListener('click', (event) => {
  const point = toScene(event.clientX, event.clientY);
  onTap(point.x, point.y);
});

canvas.addEventListener('keydown', (event) => {
  // Keyboard play: Tab cycles hotspots, Enter activates, Esc puts an item away.
  if (event.key === 'Escape' && state.selected) {
    state.selected = null;
    say(state, 'wren', 'Put it away.');
  }
});

function onTap(x, y) {
  if (state.won) {
    if (x >= PLAY_AGAIN.x && x <= PLAY_AGAIN.x + PLAY_AGAIN.w && y >= PLAY_AGAIN.y && y <= PLAY_AGAIN.y + PLAY_AGAIN.h) {
      resetGameState(state);
      say(state, 'narrator', 'Evening on Marrow Bay. The ferry waits, its last lantern unlit.');
      playSound('click');
    }
    return;
  }
  // Clicking another inventory slot while holding an item uses it on that item.
  const slot = inventorySlotAt(x, y);
  if (slot >= 0 && state.inventory[slot]) {
    if (state.selected && state.selected !== state.inventory[slot].id) {
      useItemOn(state, state.selected, state.inventory[slot].id, playSound);
    } else {
      handleInventoryClick(state, slot, playSound);
    }
    return;
  }
  const hotspot = hotspotAt(state, x, y);
  if (hotspot) {
    handleHotspotClick(state, hotspot.id, playSound);
    return;
  }
  // Clicking empty water or sky: Wren looks around.
  if (y < 500) say(state, 'wren', 'The river is wide and dark, and the far shore sleeps. The ferry is where the work is.');
}

// --- Rendering: scene, props, hints, dialogue bar, inventory, overlays. ---

function drawDialogueBar() {
  ctx.fillStyle = 'rgba(8, 10, 30, 0.92)';
  ctx.fillRect(0, DIALOGUE_Y, WIDTH, 72);
  ctx.fillStyle = '#3a2f5e';
  ctx.fillRect(0, DIALOGUE_Y, WIDTH, 2);
  const speakerLabel = state.speaker === 'bulo' ? 'BULO' : state.speaker === 'wren' ? 'WREN' : '';
  if (speakerLabel) {
    ctx.fillStyle = state.speaker === 'bulo' ? '#c9a35a' : '#8fb8ff';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillText(speakerLabel, 24, DIALOGUE_Y + 22);
  }
  ctx.fillStyle = '#f5eeda';
  ctx.font = '19px Georgia, serif';
  wrapText(state.dialogue, 24, DIALOGUE_Y + 46, 1232, 24);
}

function wrapText(text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let lineY = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, lineY);
      line = word;
      lineY += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, lineY);
}

function drawToast() {
  if (!state.toast || state.time > state.toastUntil) return;
  ctx.font = 'bold 17px Georgia, serif';
  const width = ctx.measureText(state.toast).width + 28;
  const x = (WIDTH - width) / 2;
  ctx.fillStyle = 'rgba(10, 14, 42, 0.85)';
  ctx.beginPath();
  ctx.roundRect(x, 40, width, 36, 8);
  ctx.fill();
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#ffeec2';
  ctx.textAlign = 'center';
  ctx.fillText(state.toast, WIDTH / 2, 63);
  ctx.textAlign = 'left';
}

function drawHoverLabel() {
  if (!hovered || mouse.x < 0 || state.won) return;
  const label = cursorLabel(state, hovered);
  ctx.font = 'bold 15px Georgia, serif';
  const width = ctx.measureText(label).width + 20;
  let x = Math.min(Math.max(mouse.x + 14, 8), WIDTH - width - 8);
  let y = Math.min(mouse.y + 18, 560);
  ctx.fillStyle = 'rgba(10, 14, 42, 0.9)';
  ctx.beginPath();
  ctx.roundRect(x, y, width, 26, 6);
  ctx.fill();
  ctx.fillStyle = '#ffeec2';
  ctx.fillText(label, x + 10, y + 18);
}

function drawWinScreen(time) {
  ctx.fillStyle = 'rgba(8, 10, 30, 0.72)';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  // A ring of rising lanterns around the panel.
  for (let i = 0; i < 7; i++) {
    const x = 90 + i * 185 + Math.sin(time * 0.5 + i * 2) * 10;
    const y = 640 - ((time * 26 + i * 83) % 560);
    drawPaperLantern(ctx, x, y, 15, 0.9, true);
  }
  ctx.fillStyle = 'rgba(10, 14, 42, 0.94)';
  ctx.beginPath();
  ctx.roundRect(290, 180, 700, 340, 16);
  ctx.fill();
  ctx.strokeStyle = '#c9a35a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffeec2';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The Ferry Sails!', WIDTH / 2, 260);
  ctx.fillStyle = '#f5eeda';
  ctx.font = '20px Georgia, serif';
  ctx.fillText('Two rings of the bell, one burning lantern,', WIDTH / 2, 320);
  ctx.fillText('and Marrow Bay opens before you.', WIDTH / 2, 350);
  ctx.fillText('Old Bulo tips his hat. The lanterns follow you home.', WIDTH / 2, 380);
  ctx.font = 'italic 17px Georgia, serif';
  ctx.fillStyle = '#c9d2ff';
  ctx.fillText('You lit the last lantern and rang the bell twice.', WIDTH / 2, 440);
  ctx.fillText('Thank you for playing The Lantern Ferry of Marrow Bay.', WIDTH / 2, 468);
  // Play Again button.
  ctx.fillStyle = '#c9a35a';
  ctx.beginPath();
  ctx.roundRect(PLAY_AGAIN.x, PLAY_AGAIN.y, PLAY_AGAIN.w, PLAY_AGAIN.h, 10);
  ctx.fill();
  ctx.fillStyle = '#1c1c1c';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('Play Again', WIDTH / 2, PLAY_AGAIN.y + 36);
  ctx.textAlign = 'left';
}

function render(time) {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);
  drawScene(ctx, state, stars, time);
  drawLanternRack(ctx, state, time);
  drawCushion(ctx, state);
  drawTicketBox(ctx, state, time);
  drawBrazier(ctx, state, time);
  drawBell(ctx, time);
  drawBulo(ctx, time);
  drawHotspotHints(ctx, state, hovered, time);
  drawDialogueBar();
  drawInventoryStrip(ctx, state);
  drawToast();
  drawHoverLabel();
  if (state.won) drawWinScreen(time);
}

// The title line, drawn once over the opening scene.
function drawTitle() {
  ctx.fillStyle = 'rgba(10, 14, 42, 0.55)';
  ctx.fillRect(0, 0, WIDTH, 54);
  ctx.fillStyle = '#ffeec2';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The Lantern Ferry of Marrow Bay', WIDTH / 2, 34);
  ctx.textAlign = 'left';
}

// --- The loop: real time in play, frozen time in screenshot mode. ---

let last = performance.now();
function frame(now) {
  const delta = Math.min((now - last) / 1000, 0.1);
  last = now;
  if (frozenTime === null) state.time += delta;
  render(state.time);
  drawTitle();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// A hook for play-testing from the browser console or a CDP script: the
// state, the tap handler and the hotspot list, read-only except through taps.
window.__game = { state, onTap, hotspotAt, PLAY_AGAIN };
