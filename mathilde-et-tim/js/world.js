// Builds a fresh level: rock, fish, jellyfish, air bubbles, the big animals, the diver and the chest.

import { WIDTH, SURFACE_Y, SEABED_Y, TILE, DIVER, CHEST_X } from './config.js'
import { seededRandom } from './random.js'
import { COLUMNS, carveRock, isRockTile, isRockAt, seabedY } from './terrain.js'
import { game } from './state.js'

const JELLYFISH_SPOTS = [[190, 610], [180, 1210], [180, 1810], [230, 2250]]
const EXTRA_AIR_BUBBLES = [[60, 396], [300, 2300]]
const MORAY_SPOTS = [{ y: 1130, direction: -1 }, { y: 2150, direction: 1 }]

function hasRoomForFish(x, y) {
  for (let dx = -24; dx <= 24; dx += 12) for (let dy = -14; dy <= 14; dy += 14) if (isRockAt(x + dx, y + dy)) return false
  return true
}

function placeMoray({ y, direction }) {
  const row = Math.floor(y / TILE)
  let column = direction > 0 ? 0 : COLUMNS - 1
  while (isRockTile(column, row) && column > 0 && column < COLUMNS - 1) column += direction
  return { x: direction > 0 ? column * TILE : (column + 1) * TILE, y: row * TILE + 6, direction }
}

export function resetWorld() {
  const random = seededRandom(2512)
  const backdropRandom = seededRandom(99)
  const depth = SEABED_Y - SURFACE_Y

  game.alcoves = carveRock()

  game.seabedWeeds = Array.from({ length: 11 }, () => ({ x: 12 + random() * (WIDTH - 24), height: 14 + random() * 34, phase: random() * 6 }))
  game.seabedCorals = Array.from({ length: 7 }, (_, i) => ({ x: 20 + i * 50 + random() * 20, color: ['#ff7a9a', '#ff9d4a', '#c77dff'][i % 3], height: 8 + random() * 10 }))

  game.distantRocks = Array.from({ length: 22 }, (_, i) => ({ y: 260 + i * 78 + backdropRandom() * 40, onLeft: i % 2 === 0, width: 30 + backdropRandom() * 50, height: 60 + backdropRandom() * 120 }))
  game.distantSchools = Array.from({ length: 7 }, (_, i) => ({ x: backdropRandom() * WIDTH, y: 300 + i * 230 + backdropRandom() * 80, direction: backdropRandom() > .5 ? 1 : -1, speed: 8 + backdropRandom() * 10, count: 5 + (backdropRandom() * 4 | 0), seed: backdropRandom() * 10 }))
  game.plankton = Array.from({ length: 70 }, () => ({ x: backdropRandom() * WIDTH, y: SURFACE_Y + depth * (.55 + backdropRandom() * .45), phase: backdropRandom() * 6 }))

  game.fishes = []
  for (let i = 0; i < 15; i++) {
    let x, y, tries = 0
    do {
      y = SURFACE_Y + 120 + i * (depth - 220) / 15 + random() * 40 + tries * 8
      x = 50 + random() * (WIDTH - 100)
    } while (!hasRoomForFish(x, y) && ++tries < 40)
    const species = i < 7 ? 0 : i < 13 ? 1 : 2
    game.fishes.push({ x, y, homeY: y, direction: random() > .5 ? 1 : -1, speed: 28 + random() * 32, phase: random() * 6, species, alive: true })
  }
  for (const alcove of game.alcoves) {
    game.fishes.push({ x: alcove.x, y: alcove.y + 24, homeY: alcove.y + 24, direction: 1, speed: 14, phase: random() * 6, species: 2, alive: true })
  }

  game.jellyfish = JELLYFISH_SPOTS.map(([x, y]) => ({ x, y, homeY: y, phase: random() * 6 }))
  game.airBubbles = [...game.alcoves.map(a => [a.x, a.y]), ...EXTRA_AIR_BUBBLES].map(([x, y]) => ({ x, y, cooldown: 0 }))

  game.shark = { x: -90, direction: 1 }
  game.ray = { x: WIDTH + 70, direction: -1 }
  game.morays = MORAY_SPOTS.map(placeMoray)

  game.particles = []
  game.diver = { x: DIVER.startX, y: DIVER.startY, vx: 0, vy: 0, facing: 1, stunned: 0, bubbleTimer: 0 }
  game.chest = { x: CHEST_X, y: seabedY(CHEST_X), held: false, onBoat: false }
  game.harpoon = { active: false, x: 0, y: 0, direction: 1, travelled: 0, cooldown: 0 }
  game.oxygen = 100
  game.fishCaught = 0
  game.rescue = 0
  game.fishReminderCooldown = 0
  game.wonAt = 0
  game.catHeartCooldown = 0
  game.catGreeted = false
}
