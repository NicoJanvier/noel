// Repeatable randomness, so the level looks the same on every visit.

export function seededRandom(seed) {
  return () => {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed)
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}

export function hash(a, b) {
  const h = Math.imul(a * 374761393 + b * 668265263, 1274126177)
  return ((h ^ h >>> 13) >>> 0) / 4294967296
}

export function smoothNoise(x, seed) {
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f)
  return hash(i, seed) * (1 - u) + hash(i + 1, seed) * u
}
