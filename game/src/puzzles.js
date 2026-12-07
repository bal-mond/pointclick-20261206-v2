// The three-step story puzzle chain. Every click on a hotspot lands here:
// either Wren uses the selected inventory object on it, or she interacts
// with it empty-handed. Steps must happen in story order — the key opens the
// ticket box, the matches light the lantern, the bell only sails once the
// lantern burns — so the puzzle is solved from the story, not by trying
// everything on everything.
import { addToInventory, removeFromInventory } from './state.js';
import { buloLine, examineLine, say, toast } from './dialogue.js';

// Handle a click on a hotspot. Returns true when the click did something.
export function handleHotspotClick(state, hotspotId, playSound) {
  const selected = state.selected;
  if (selected) return useItemOn(state, selected, hotspotId, playSound);
  switch (hotspotId) {
    case 'bulo':
      state.talkedToBulo = true;
      say(state, 'bulo', buloLine(state));
      playSound('talk');
      return true;
    case 'rack':
      if (state.hasLantern) {
        say(state, 'wren', examineLine('rack', state));
      } else {
        state.hasLantern = true;
        addToInventory(state, 'lantern', 'Paper Lantern');
        say(state, 'wren', 'The last lantern — unlit, but mine now. It needs a flame.');
        toast(state, 'Picked up: Paper Lantern');
        playSound('pickup');
      }
      return true;
    case 'cushion':
      if (state.hasKey) {
        say(state, 'wren', examineLine('cushion', state));
      } else {
        state.hasKey = true;
        addToInventory(state, 'key', 'Brass Key');
        say(state, 'wren', 'Under the cushion — a brass key, warm from the sun. This must open the ticket box.');
        toast(state, 'Picked up: Brass Key');
        playSound('pickup');
      }
      return true;
    case 'ticketBox':
      if (state.boxOpen) {
        say(state, 'wren', examineLine('ticketBox', state));
      } else if (state.hasKey) {
        say(state, 'wren', 'Locked. I should use the brass key on it — click the key first, then the box.');
      } else {
        say(state, 'wren', examineLine('ticketBox', state));
      }
      playSound('click');
      return true;
    case 'brazier':
      say(state, 'wren', examineLine('brazier', state));
      playSound('click');
      return true;
    case 'bell':
      return ringBell(state, playSound);
    default:
      return false;
  }
}

// Use the selected inventory object on a hotspot (or on another inventory object).
export function useItemOn(state, itemId, hotspotId, playSound) {
  if (itemId === 'key' && hotspotId === 'ticketBox') {
    if (state.boxOpen) {
      say(state, 'wren', 'The box is already open — the key has done its work.');
    } else {
      state.boxOpen = true;
      state.hasMatches = true;
      addToInventory(state, 'matches', 'Matches');
      say(state, 'wren', 'The key turns! Inside the ticket box: a little box of matches. Now I can light the lantern.');
      toast(state, 'The ticket box opens — found Matches');
      playSound('unlock');
    }
    state.selected = null;
    return true;
  }
  if (itemId === 'matches' && hotspotId === 'lantern') {
    return lightLantern(state, playSound);
  }
  if (itemId === 'matches' && hotspotId === 'rack') {
    return lightLantern(state, playSound);
  }
  if (itemId === 'lantern' && hotspotId === 'brazier') {
    if (state.hasMatches) return lightLantern(state, playSound);
    say(state, 'wren', 'The lantern is unlit, and the brazier is cold. I need a flame — matches, perhaps.');
    state.selected = null;
    playSound('click');
    return true;
  }
  if (itemId === 'matches' && hotspotId === 'brazier') {
    say(state, 'wren', 'The brazier catches for a moment, then dies. The flame belongs in the lantern, not the bowl.');
    state.selected = null;
    playSound('click');
    return true;
  }
  const names = { rack: 'lantern rack', cushion: 'seat cushion', ticketBox: 'ticket box', brazier: 'brazier', bell: 'brass bell', bulo: 'ferryman', lantern: 'paper lantern', matches: 'matchbox', key: 'brass key' };
  say(state, 'wren', `That does not work — the ${itemLabel(state, itemId)} has nothing to do with the ${names[hotspotId] || hotspotId}.`);
  state.selected = null;
  playSound('click');
  return true;
}

// Strike a match on the paper lantern: step two of the chain.
function lightLantern(state, playSound) {
  if (state.lanternLit) {
    say(state, 'wren', 'The lantern already burns, warm and steady.');
  } else if (!state.hasLantern) {
    say(state, 'wren', 'I have no lantern to light. The rack holds the last unlit one.');
  } else {
    state.lanternLit = true;
    say(state, 'wren', 'The match flares — and the paper lantern blooms with light! Bulo smiles for the first time.');
    toast(state, 'The last lantern burns!');
    playSound('light');
  }
  state.selected = null;
  return true;
}

// Ring the brass bell. It only sails the ferry once the lantern burns, and it
// takes two rings: the first is a warning, the second is the departure.
function ringBell(state, playSound) {
  if (!state.lanternLit) {
    say(state, 'wren', examineLine('bell', state));
    playSound('click');
    return true;
  }
  state.bellRings += 1;
  playSound('bell');
  if (state.bellRings === 1) {
    say(state, 'bulo', 'One ring! Once more, Wren — ring it again and we sail!');
  } else {
    state.won = true;
    say(state, 'bulo', 'Two rings! Cast off — the ferry sails across Marrow Bay!');
    toast(state, 'The ferry departs!');
    playSound('win');
  }
  return true;
}

// The display label of an inventory object, for "that does not work" lines.
function itemLabel(state, itemId) {
  const item = state.inventory.find((entry) => entry.id === itemId);
  return item ? item.label : itemId;
}

// Handle a click on an inventory slot: select the object, or put it away.
export function handleInventoryClick(state, slotIndex, playSound) {
  const item = state.inventory[slotIndex];
  if (!item) return false;
  if (state.selected === item.id) {
    state.selected = null;
    say(state, 'wren', `Put away the ${item.label}.`);
  } else {
    state.selected = item.id;
    say(state, 'wren', `Holding the ${item.label}. Click something to use it on.`);
  }
  playSound('click');
  return true;
}
