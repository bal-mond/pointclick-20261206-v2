// Hotspots: the clickable places in the scene. Each has a rectangle in the
// 1280x720 scene, a label, and a glow when the mouse is over it. The cursor
// says what answers back: hovering a hotspot shows its label, and hovering
// with an inventory item selected says "Use <item> on <hotspot>".
// The win screen's Play Again button is a hotspot too, so it is clickable.

export const HOTSPOTS = [
  { id: 'rack', label: 'Lantern Rack', x: 120, y: 180, w: 190, h: 240 },
  { id: 'cushion', label: 'Seat Cushion', x: 380, y: 470, w: 150, h: 60 },
  { id: 'ticketBox', label: 'Ticket Box', x: 570, y: 420, w: 160, h: 110 },
  { id: 'brazier', label: 'Brazier', x: 725, y: 420, w: 110, h: 115 },
  { id: 'bell', label: 'Brass Bell', x: 895, y: 96, w: 70, h: 80 },
  { id: 'bulo', label: 'Old Bulo', x: 1020, y: 330, w: 140, h: 170 },
];

// The Play Again button on the win screen, in scene coordinates.
export const PLAY_AGAIN = { id: 'playAgain', label: 'Play Again', x: 540, y: 560, w: 200, h: 56 };

// The hotspot under a scene point, or null. The win screen only offers Play Again.
export function hotspotAt(state, x, y) {
  if (state.won) return pointIn(PLAY_AGAIN, x, y) ? PLAY_AGAIN : null;
  for (const hotspot of HOTSPOTS) {
    if (pointIn(hotspot, x, y)) return hotspot;
  }
  return null;
}

function pointIn(rect, x, y) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

// The label the cursor shows for a hotspot, naming the selected item when one is.
export function cursorLabel(state, hotspot) {
  if (!hotspot) return '';
  if (state.selected) {
    const item = state.inventory.find((entry) => entry.id === state.selected);
    return item ? `Use ${item.label} on ${hotspot.label}` : hotspot.label;
  }
  return hotspot.label;
}

// Draw the glow ring and label under every hotspot so the scene reads as a
// point and click game at a glance, even before the mouse moves.
export function drawHotspotHints(ctx, state, hovered, time) {
  if (state.won) return;
  const pulse = 0.5 + 0.3 * Math.sin(time * 2.4);
  for (const hotspot of HOTSPOTS) {
    const cx = hotspot.x + hotspot.w / 2;
    const cy = hotspot.y + hotspot.h / 2;
    const isHovered = hovered && hovered.id === hotspot.id;
    ctx.strokeStyle = isHovered ? 'rgba(255, 217, 138, 0.95)' : `rgba(255, 217, 138, ${pulse * 0.55})`;
    ctx.lineWidth = isHovered ? 3 : 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.ellipse(cx, cy, hotspot.w / 2 + 6, hotspot.h / 2 + 6, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // Label chip under the hotspot.
    ctx.font = 'bold 15px Georgia, serif';
    const labelWidth = ctx.measureText(hotspot.label).width + 18;
    const lx = cx - labelWidth / 2;
    const ly = hotspot.y + hotspot.h + 4;
    ctx.fillStyle = 'rgba(10, 14, 42, 0.78)';
    ctx.beginPath();
    ctx.roundRect(lx, ly, labelWidth, 22, 6);
    ctx.fill();
    ctx.fillStyle = '#ffeec2';
    ctx.textAlign = 'center';
    ctx.fillText(hotspot.label, cx, ly + 16);
    ctx.textAlign = 'left';
  }
}
