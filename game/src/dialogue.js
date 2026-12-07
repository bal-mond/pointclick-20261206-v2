// Every line anyone says in Marrow Bay. Old Bulo the ferryman remembers what
// Wren has already done and answers differently each time, so re-reading the
// scene after each puzzle step gives a new line. Wren's own lines are the
// "examine" answers when she clicks a hotspot with nothing selected.

// What Bulo says when Wren talks to him, by how far the crossing has got.
export function buloLine(state) {
  if (state.won) return 'Off we go, across Marrow Bay — mind the lanterns, they follow us home.';
  if (state.lanternLit) return 'She burns bright! Now ring the bell — twice — and we sail.';
  if (state.boxOpen) return 'Matches! Strike one on the lantern and we are nearly home.';
  if (state.hasKey) return 'A brass key? That opens the ticket box, I would wager. Try it there.';
  if (state.hasLantern) return 'Good, you have the lantern. Now find the key — it hides under the seat cushion.';
  if (state.talkedToBulo) return 'The ferry leaves when the last lantern burns and the bell rings twice. That is the whole of it.';
  return 'Evening, traveller. I am Bulo, keeper of this ferry. She will not leave till the last lantern burns and the bell rings twice.';
}

// What Wren says when she looks at a hotspot with empty hands.
export function examineLine(hotspotId, state) {
  switch (hotspotId) {
    case 'rack':
      return state.hasLantern
        ? 'The rack is empty now — one lantern left, and it is in my hands.'
        : 'Paper lanterns hang from the rack. One of them is unlit — the last one.';
    case 'cushion':
      return state.hasKey
        ? 'The cushion is flat and empty. Whatever hid here is in my pocket now.'
        : 'A worn seat cushion. Something hard pokes at the corner of it...';
    case 'ticketBox':
      if (state.boxOpen) return 'The ticket box stands open. Inside, a little box of matches.';
      if (state.hasKey) return 'The ticket box is locked. The brass key should fit this lock.';
      return 'The ticket box is locked tight. The fares are inside, and so, I bet, is something useful.';
    case 'brazier':
      return state.lanternLit
        ? 'The brazier glows, and my lantern burns beside it. The bay is warm with light.'
        : 'A cold brazier. It needs a lit lantern nearby — or a match — to matter.';
    case 'bell':
      if (state.lanternLit) return 'The bell hangs ready. Two rings and the ferry sails.';
      return 'The brass bell. Bulo says it must ring twice — but only once the lantern burns.';
    case 'bulo':
      return 'Old Bulo, hands on the tiller, eyes on the river. He has run this ferry for forty years.';
    default:
      return 'Nothing more to see there.';
  }
}

// Put a line in the dialogue bar, naming its speaker.
export function say(state, speaker, text) {
  state.speaker = speaker;
  state.dialogue = text;
  const status = document.getElementById('status');
  if (status) status.textContent = `${speaker === 'bulo' ? 'Bulo' : speaker === 'wren' ? 'Wren' : 'Narrator'}: ${text}`;
}

// A short toast over the scene for pickups, shown for a few seconds.
export function toast(state, text) {
  state.toast = text;
  state.toastUntil = state.time + 3;
}
