// The people and props of the ferry, drawn in canvas 2D: Old Bulo at the
// tiller, the lantern rack, the ticket box, the brazier, the brass bell and
// the seat cushion. Each reads by silhouette: Bulo's wide hat and long coat,
// the rack's row of glowing lanterns, the bell's bright brass.
import { drawPaperLantern } from './scene.js';

// Old Bulo, the ferryman: wide straw hat, grey beard, long indigo coat, one
// hand resting on the tiller. He stands at the right of the deck, facing Wren.
export function drawBulo(ctx, time) {
  const bob = Math.sin(time * 0.9) * 1.5;
  const x = 1085;
  const y = 500 + bob;
  // Long coat.
  ctx.fillStyle = '#2c3a6e';
  ctx.beginPath();
  ctx.moveTo(x - 34, y - 118);
  ctx.quadraticCurveTo(x - 52, y - 30, x - 46, y);
  ctx.lineTo(x + 46, y);
  ctx.quadraticCurveTo(x + 52, y - 30, x + 34, y - 118);
  ctx.closePath();
  ctx.fill();
  // Coat trim and sash.
  ctx.strokeStyle = '#c9a35a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 34, y - 118);
  ctx.lineTo(x, y - 60);
  ctx.lineTo(x + 34, y - 118);
  ctx.stroke();
  ctx.fillStyle = '#8a2f2f';
  ctx.fillRect(x - 34, y - 62, 68, 10);
  // Head and grey beard.
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath();
  ctx.arc(x, y - 138, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d8d8d8';
  ctx.beginPath();
  ctx.moveTo(x - 16, y - 128);
  ctx.quadraticCurveTo(x - 12, y - 100, x, y - 98);
  ctx.quadraticCurveTo(x + 12, y - 100, x + 16, y - 128);
  ctx.closePath();
  ctx.fill();
  // Wide straw hat.
  ctx.fillStyle = '#c9a35a';
  ctx.beginPath();
  ctx.ellipse(x, y - 152, 46, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y - 154, 20, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#8a2f2f';
  ctx.fillRect(x - 20, y - 160, 40, 6);
  // Eyes, looking out at the river.
  ctx.fillStyle = '#1c1c1c';
  ctx.beginPath();
  ctx.arc(x - 7, y - 140, 2.2, 0, Math.PI * 2);
  ctx.arc(x + 7, y - 140, 2.2, 0, Math.PI * 2);
  ctx.fill();
  // Arm to the tiller.
  ctx.strokeStyle = '#2c3a6e';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(x + 30, y - 100);
  ctx.lineTo(x + 62, y - 52);
  ctx.stroke();
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath();
  ctx.arc(x + 62, y - 52, 7, 0, Math.PI * 2);
  ctx.fill();
  // The tiller, pointing back toward the stern.
  ctx.strokeStyle = '#6b4a2f';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x + 62, y - 52);
  ctx.lineTo(x + 108, y - 30);
  ctx.stroke();
}

// The lantern rack on the left: a wooden frame with three paper lanterns.
// The middle lantern is the unlit one until Wren takes it; once her lantern
// is lit, it glows brightest of all.
export function drawLanternRack(ctx, state, time) {
  ctx.strokeStyle = '#3d2716';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(120, 180);
  ctx.lineTo(120, 420);
  ctx.moveTo(300, 180);
  ctx.lineTo(300, 420);
  ctx.moveTo(110, 180);
  ctx.lineTo(310, 180);
  ctx.stroke();
  const flicker = 0.85 + 0.15 * Math.sin(time * 6.1) * Math.sin(time * 3.7);
  drawPaperLantern(ctx, 160, 250, 26, flicker, true);
  // The last lantern: unlit and pale until taken, then gone from the rack.
  if (!state.hasLantern) {
    drawPaperLantern(ctx, 210, 250, 26, 0.4, false);
  }
  drawPaperLantern(ctx, 260, 250, 26, 0.9 + 0.1 * Math.sin(time * 5.3), true);
  // A small sign nailed to the rack.
  ctx.fillStyle = '#d8c9a3';
  ctx.fillRect(150, 300, 120, 34);
  ctx.fillStyle = '#3d2716';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('LANTERNS', 210, 322);
  ctx.textAlign = 'left';
}

// The ticket box on the deck: a small brass-bound chest. Locked until the
// brass key opens it; open, its lid stands up and matches show inside.
export function drawTicketBox(ctx, state, time) {
  const x = 590;
  const y = 470;
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(x, y, 120, 60);
  ctx.fillStyle = '#7d5738';
  ctx.fillRect(x, y, 120, 12);
  ctx.fillStyle = '#c9a35a';
  ctx.fillRect(x + 52, y + 22, 16, 16);
  ctx.beginPath();
  ctx.arc(x + 60, y + 30, 5, 0, Math.PI * 2);
  ctx.fillStyle = '#3d2716';
  ctx.fill();
  if (state.boxOpen) {
    // Lid swung open, matches glowing faintly inside.
    ctx.fillStyle = '#7d5738';
    ctx.save();
    ctx.translate(x + 8, y + 2);
    ctx.rotate(-0.55);
    ctx.fillRect(0, -44, 112, 16);
    ctx.restore();
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(x + 20, y + 8, 80, 6);
    ctx.fillStyle = '#c94f2e';
    for (let i = 0; i < 5; i++) ctx.fillRect(x + 26 + i * 14, y + 2, 5, 6);
  } else {
    ctx.fillStyle = '#8a6a3a';
    ctx.fillRect(x, y, 120, 8);
  }
}

// The brazier: a squat iron bowl on three legs. Cold and dark until a match
// wakes it; then it burns with a small lively flame and a curl of smoke.
export function drawBrazier(ctx, state, time) {
  const x = 775;
  const y = 500;
  ctx.strokeStyle = '#2a2a2a';
  ctx.lineWidth = 6;
  for (const leg of [-26, 0, 26]) {
    ctx.beginPath();
    ctx.moveTo(x + leg, y + 6);
    ctx.lineTo(x + leg * 1.3, y + 34);
    ctx.stroke();
  }
  ctx.fillStyle = '#3a3a3a';
  ctx.beginPath();
  ctx.moveTo(x - 40, y - 14);
  ctx.lineTo(x + 40, y - 14);
  ctx.lineTo(x + 28, y + 10);
  ctx.lineTo(x - 28, y + 10);
  ctx.closePath();
  ctx.fill();
  if (state.lanternLit) {
    // Flame.
    const fl = 1 + 0.18 * Math.sin(time * 9) * Math.sin(time * 5.7);
    const flame = ctx.createRadialGradient(x, y - 26, 2, x, y - 26, 30 * fl);
    flame.addColorStop(0, 'rgba(255, 220, 120, 0.95)');
    flame.addColorStop(0.5, 'rgba(255, 140, 50, 0.7)');
    flame.addColorStop(1, 'rgba(255, 140, 50, 0)');
    ctx.fillStyle = flame;
    ctx.beginPath();
    ctx.arc(x, y - 26, 30 * fl, 0, Math.PI * 2);
    ctx.fill();
    // Smoke curling up.
    ctx.strokeStyle = 'rgba(220, 220, 230, 0.35)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x, y - 40);
    ctx.quadraticCurveTo(x + 12 + Math.sin(time * 2) * 6, y - 70, x - 4, y - 96);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#1c1c1c';
    ctx.beginPath();
    ctx.ellipse(x, y - 12, 26, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

// The brass bell hanging from the mast, bright enough to spot at a glance.
export function drawBell(ctx, time) {
  const sway = Math.sin(time * 0.4) * 2;
  const x = 925 + sway;
  const y = 130;
  ctx.strokeStyle = '#8a6a3a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, 96);
  ctx.lineTo(x, y - 26);
  ctx.stroke();
  const brass = ctx.createLinearGradient(x - 24, y - 26, x + 24, y - 26);
  brass.addColorStop(0, '#8a6a3a');
  brass.addColorStop(0.5, '#ffd98a');
  brass.addColorStop(1, '#8a6a3a');
  ctx.fillStyle = brass;
  ctx.beginPath();
  ctx.moveTo(x - 26, y + 22);
  ctx.quadraticCurveTo(x - 26, y - 26, x, y - 26);
  ctx.quadraticCurveTo(x + 26, y - 26, x + 26, y + 22);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c9a35a';
  ctx.fillRect(x - 30, y + 20, 60, 6);
  ctx.beginPath();
  ctx.arc(x, y + 30, 6, 0, Math.PI * 2);
  ctx.fill();
}

// The worn seat cushion where the brass key hides.
export function drawCushion(ctx, state) {
  const x = 400;
  const y = 500;
  ctx.fillStyle = '#7a2f3a';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + 60, y - 14, x + 130, y);
  ctx.lineTo(x + 130, y + 26);
  ctx.quadraticCurveTo(x + 60, y + 34, x, y + 26);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#a34a56';
  ctx.fillRect(x + 18, y + 8, 94, 6);
  if (!state.hasKey) {
    // A glint of brass at the cushion's corner.
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.arc(x + 118, y + 4, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 217, 138, 0.5)';
    ctx.beginPath();
    ctx.arc(x + 118, y + 4, 10, 0, Math.PI * 2);
    ctx.fill();
  }
}
