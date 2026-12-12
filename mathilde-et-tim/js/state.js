// Everything that changes while the game runs, in one object. world.js fills it in at the start of each dive.

import { WIDTH, SURFACE_Y } from './config.js'
import { seededRandom } from './random.js'
import { CAST } from './draw/characters.js'

const starRandom = seededRandom(7)

export const game = {
  // 'title' → 'play' → 'won' → 'reveal'
  screen: 'title',
  player: CAST.mathilde,
  time: 0,
  cameraY: 0,
  wonAt: 0,
  revealPage: 0,

  diver: null,
  chest: null,
  harpoon: null,
  oxygen: 100,
  fishCaught: 0,
  rescue: 0,
  fishReminderCooldown: 0,
  catHeartCooldown: 0,
  catGreeted: false,

  fishes: [],
  jellyfish: [],
  airBubbles: [],
  particles: [],
  alcoves: [],
  shark: null,
  ray: null,
  morays: [],

  seabedWeeds: [],
  seabedCorals: [],
  distantRocks: [],
  distantSchools: [],
  plankton: [],

  snow: Array.from({ length: 60 }, () => ({ x: Math.random() * WIDTH, y: Math.random() * SURFACE_Y, speed: 12 + Math.random() * 20 })),
  stars: Array.from({ length: 30 }, () => ({ x: starRandom() * WIDTH, y: starRandom() * 70 })),
  confetti: [],
}
