// The inventory strip along the bottom of the screen: two (or three) slots
// holding the objects Wren carries, each drawn as a small canvas icon with a
// label. Clicking a slot selects the object for "use on" actions; clicking it
// again puts it away. The selected slot glows gold.
import { drawPaperLantern } from './scene.js';

const STRIP_Y = 664;
const STRIP_HEIGHT = 52;
const SLOT_SIZE = 44;

// Draw the strip: title, slots, and the current objective on the right.
export function drawInventoryStrip(ctx, state) {
  ctx.fillStyle = 'rgba(8, 10, 30, 0.92)';
  ctx.fillRect(0, STRIP_Y, 1280, STRIP_HEIGHT);
  ctx.fillStyle = '#3a2f5e';
  ctx.fillRect(0, STRIP_Y, 1280, 2);
  ctx.fillStyle = '#ffeec2';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('Wren carries:', 16, STRIP_Y + 31);
  const slots = Math.max(2, state.inventory.length);
  for (let i = 0; i < slots; i++) {
    const x = 140 + i * 170;
    const y = STRIP_Y + 4;
    const item = state.inventory[i];
    const selected = item && state.selected === item.id;
    ctx.fillStyle = selected ? '#4a3a1e' : '#1b2450';
    ctx.strokeStyle = selected ? '#ffd98a' : '#5a6a9a';
    ctx.lineWidth = selected ? 3 : 1.5;
    ctx.beginPath();
    ctx.roundRect(x, y, SLOT_SIZE, SLOT_SIZE, 6);
    ctx.fill();
    ctx.stroke();
    if (item) {
      drawInventoryIcon(ctx, item.id, x + SLOT_SIZE / 2, y + SLOT_SIZE / 2, state);
      ctx.fillStyle = '#e8ecff';
      ctx.font = '12px Georgia, serif';
      ctx.fillText(item.label, x + SLOT_SIZE + 4, y + SLOT_SIZE - 4);
    }
  }
  // The objective, right-aligned, so the player always knows the next step.
  ctx.fillStyle = '#c9d2ff';
  ctx.font = 'italic 15px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(objectiveLine(state), 1264, STRIP_Y + 31);
  ctx.textAlign = 'left';
}

// One line telling Wren what the crossing still needs.
export function objectiveLine(state) {
  if (state.won) return 'The ferry sails — thank you for playing!';
  if (state.lanternLit) return 'Ring the bell twice to sail.';
  if (state.boxOpen) return 'Light the lantern with the matches.';
  if (state.hasKey) return 'Unlock the ticket box with the brass key.';
  if (state.hasLantern) return 'Find the brass key — it hides under the seat cushion.';
  if (state.talkedToBulo) return 'Take the unlit lantern from the rack.';
  return 'Talk to Old Bulo, the ferryman.';
}

// The slot (by index) under a scene point, or -1.
export function inventorySlotAt(x, y) {
  if (y < STRIP_Y + 4 || y > STRIP_Y + 4 + SLOT_SIZE) return -1;
  const slots = 3;
  for (let i = 0; i < slots; i++) {
    const sx = 140 + i * 170;
    if (x >= sx && x <= sx + SLOT_SIZE) return i;
  }
  return -1;
}

// Draw one inventory object: a paper lantern, a brass key, or a matchbox.
export function drawInventoryIcon(ctx, id, cx, cy, state) {
  if (id === 'lantern') {
    drawPaperLantern(ctx, cx, cy, 11, 0.9, state.lanternLit);
  } else if (id === 'key') {
    ctx.strokeStyle = '#ffd98a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx - 6, cy - 4, 7, 0, Math.PI * 2);
    ctx.moveTo(cx + 1, cy - 4);
    ctx.lineTo(cx + 14, cy - 4);
    ctx.moveTo(cx + 10, cy - 4);
    ctx.lineTo(cx + 10, cy + 3);
    ctx.moveTo(cx + 14, cy - 4);
    ctx.lineTo(cx + 14, cy + 3);
    ctx.stroke();
  } else if (id === 'matches') {
    ctx.fillStyle = '#c94f2e';
    ctx.fillRect(cx - 13, cy - 8, 26, 16);
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(cx - 13, cy - 8, 26, 5);
    ctx.fillStyle = '#f5e9c8';
    for (let i = 0; i < 3; i++) ctx.fillRect(cx - 10 + i * 9, cy + 1, 3, 6);
  }
}
