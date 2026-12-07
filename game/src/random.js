// Seeded random numbers (mulberry32) so a screenshot run is reproducible:
// the same seed always paints the same stars, fireflies and river shimmer.
export function createSeededRandom(seed) {
  let a = seed >>> 0;
  return function nextRandom() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Pick a value from a range with a seeded random source.
export function randomRange(random, min, max) {
  return min + random() * (max - min);
}

// A stable list of star positions for the night sky, from one seed.
export function makeStars(random, count, width, height) {
  const stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      x: random() * width,
      y: random() * height,
      radius: 0.6 + random() * 1.6,
      twinkle: random() * Math.PI * 2,
    });
  }
  return stars;
}
