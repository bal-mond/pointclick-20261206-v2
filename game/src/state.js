// The game's state: flags for the three-step puzzle chain, the inventory,
// the dialogue line on screen, and the win/restart flow. Nothing here draws;
// it only remembers what Wren has done, so the ferryman can remember too.
export function createGameState() {
  return {
    // Story progress, in order: meet Bulo, gather, unlock, light, ring, sail.
    talkedToBulo: false,
    hasLantern: false,
    hasKey: false,
    boxOpen: false,
    hasMatches: false,
    lanternLit: false,
    bellRings: 0,
    won: false,
    // Inventory: objects Wren carries, in the order she picked them up.
    inventory: [],
    // The inventory slot currently selected for "use on" actions, or null.
    selected: null,
    // The line shown in the dialogue bar at the bottom of the screen.
    dialogue: 'Evening on Marrow Bay. The ferry waits, its last lantern unlit.',
    // Who is speaking the dialogue line: 'wren', 'bulo' or 'narrator'.
    speaker: 'narrator',
    // A short-lived toast for pickups ("Picked up: Brass Key").
    toast: '',
    toastUntil: 0,
    // Elapsed seconds since the game started (frozen in screenshot mode).
    time: 0,
    // True while the page runs under ?shot=, for deterministic renders.
    shotMode: false,
  };
}

// Reset every flag so "Play again" starts a fresh crossing.
export function resetGameState(state) {
  const fresh = createGameState();
  fresh.shotMode = state.shotMode;
  Object.assign(state, fresh);
}

// Add an object to the inventory, once only.
export function addToInventory(state, id, label) {
  if (!state.inventory.some((item) => item.id === id)) {
    state.inventory.push({ id, label });
  }
}

// Remove an object from the inventory (the key stays after use: it is a keepsake).
export function removeFromInventory(state, id) {
  state.inventory = state.inventory.filter((item) => item.id !== id);
  if (state.selected === id) state.selected = null;
}
