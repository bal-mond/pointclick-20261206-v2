// Screenshot mode: ?shot=start|cover|puzzle|end&seed=1 puts the game into a
// fixed, deterministic state and freezes the clock, so the same URL always
// renders the same frame. The screenshots are real renders of the game's own
// code in a browser, taken at these URLs.
import { addToInventory } from './state.js';
import { buloLine, say } from './dialogue.js';

// The frozen clock for each shot, in seconds — animation phases stay put.
const SHOT_TIMES = { start: 2.0, cover: 3.5, puzzle: 5.0, end: 8.0 };

// Apply a shot preset to a fresh state. Returns the frozen time for the shot.
export function applyShot(state, shot) {
  state.shotMode = true;
  switch (shot) {
    case 'cover': {
      // The cover: both first objects in the inventory, Bulo mid-advice,
      // every hotspot labelled, dialogue on screen.
      state.talkedToBulo = true;
      state.hasLantern = true;
      addToInventory(state, 'lantern', 'Paper Lantern');
      state.hasKey = true;
      addToInventory(state, 'key', 'Brass Key');
      say(state, 'bulo', buloLine(state));
      break;
    }
    case 'puzzle': {
      // The puzzle mid-solve: the ticket box open, matches found, the
      // lantern just lit, the brazier burning.
      state.talkedToBulo = true;
      state.hasLantern = true;
      addToInventory(state, 'lantern', 'Paper Lantern');
      state.hasKey = true;
      addToInventory(state, 'key', 'Brass Key');
      state.boxOpen = true;
      state.hasMatches = true;
      addToInventory(state, 'matches', 'Matches');
      state.lanternLit = true;
      say(state, 'wren', 'The match flares — and the paper lantern blooms with light! Bulo smiles for the first time.');
      break;
    }
    case 'end': {
      // The win screen: the ferry sails, lanterns rise over the bay.
      state.talkedToBulo = true;
      state.hasLantern = true;
      addToInventory(state, 'lantern', 'Paper Lantern');
      state.hasKey = true;
      addToInventory(state, 'key', 'Brass Key');
      state.boxOpen = true;
      state.hasMatches = true;
      addToInventory(state, 'matches', 'Matches');
      state.lanternLit = true;
      state.bellRings = 2;
      state.won = true;
      say(state, 'bulo', 'Two rings! Cast off — the ferry sails across Marrow Bay!');
      break;
    }
    case 'start':
    default: {
      // The opening: Bulo has just greeted Wren, nothing picked up yet.
      state.talkedToBulo = true;
      say(state, 'bulo', buloLine(state));
      break;
    }
  }
  const frozen = SHOT_TIMES[shot] ?? SHOT_TIMES.start;
  state.time = frozen;
  return frozen;
}

// Read the ?shot= and ?seed= query parameters from the page URL.
export function shotFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return {
    shot: params.get('shot') || null,
    seed: Number(params.get('seed') || 1) || 1,
  };
}
