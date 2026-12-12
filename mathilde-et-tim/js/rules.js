// The rules of the game, applied a little on every frame. `dt` is the time since the last frame, in seconds.

import { WIDTH, SURFACE_Y, TILE, FISH_GOAL, DIVER, OXYGEN, HARPOON } from './config.js'
import { TEXTS } from './texts.js'
import { game } from './state.js'
import { view } from './canvas.js'
import { isRockTile, isRockAt, seabedY, CAT } from './terrain.js'
import { readMovement } from './input.js'
import { beep, playMelody, playCatChirp } from './audio.js'
import { showMessage, updateCounters, showDepth } from './ui.js'

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)

function diverHitsRock(x, y) {
  const below = game.chest.held ? 32 : 9
  for (let row = Math.floor((y - 9) / TILE); row <= Math.floor((y + below) / TILE); row++) {
    for (let column = Math.floor((x - 22) / TILE); column <= Math.floor((x + 22) / TILE); column++) {
      if (isRockTile(column, row)) return true
    }
  }
  return false
}

export function fireHarpoon() {
  const { diver, harpoon } = game
  if (game.screen !== 'play' || harpoon.active || harpoon.cooldown > 0 || game.rescue || diver.y < SURFACE_Y + 16) return
  Object.assign(harpoon, { active: true, x: diver.x + diver.facing * 42, y: diver.y + 2, direction: diver.facing, travelled: 0, cooldown: HARPOON.cooldown })
  beep(520, .05)
}

function animateScenery(dt) {
  const { time } = game
  for (const flake of game.snow) {
    flake.y += flake.speed * dt
    flake.x += Math.sin(time + flake.speed) * 8 * dt
    if (flake.y > SURFACE_Y - 4) { flake.y = 0; flake.x = Math.random() * WIDTH }
  }
  for (const fish of game.fishes) {
    if (!fish.alive) continue
    fish.x += fish.direction * fish.speed * dt
    fish.y = fish.homeY + Math.sin(time * 1.5 + fish.phase) * 8
    if (fish.x < 30 || isRockAt(fish.x - 18, fish.homeY)) fish.direction = 1
    if (fish.x > WIDTH - 30 || isRockAt(fish.x + 18, fish.homeY)) fish.direction = -1
  }
  for (const jelly of game.jellyfish) jelly.y = jelly.homeY + Math.sin(time * .8 + jelly.phase) * 44

  const { shark, ray } = game
  shark.x += shark.direction * 26 * dt
  if (shark.x > WIDTH + 110) shark.direction = -1
  if (shark.x < -110) shark.direction = 1
  ray.x += ray.direction * 18 * dt
  if (ray.x > WIDTH + 80) ray.direction = -1
  if (ray.x < -80) ray.direction = 1

  for (const school of game.distantSchools) {
    school.x += school.direction * school.speed * dt
    if (school.x > WIDTH + 60) school.x = -60
    if (school.x < -60) school.x = WIDTH + 60
  }
  for (const particle of game.particles) { particle.x += particle.vx * dt; particle.y += particle.vy * dt; particle.life -= dt }
  game.particles = game.particles.filter(particle => particle.life > 0 && particle.y > SURFACE_Y)
  for (const piece of game.confetti) {
    piece.y += piece.fallSpeed * dt
    piece.x += Math.sin(time * 3 + piece.phase) * 24 * dt
    if (piece.y > view.height) piece.y = -8
  }
}

// Out of air: the screen fades to black, the diver is put back at the boat, then it fades back in.
function continueRescue(dt) {
  const { diver, chest } = game
  const before = game.rescue
  game.rescue += dt * 1.1
  if (before < 1.5 && game.rescue >= 1.5) {
    diver.x = DIVER.startX; diver.y = DIVER.startY; diver.vx = diver.vy = 0
    game.oxygen = 100
    if (chest.held) { chest.held = false; updateCounters() }
  }
  if (game.rescue >= 2) game.rescue = 0
}

function moveDiver(dt) {
  const { diver, chest } = game
  const direction = readMovement()
  const speed = chest.held ? DIVER.speedWithChest : DIVER.speed
  diver.vx += (direction.x * speed - diver.vx) * Math.min(1, dt * 6)
  diver.vy += (direction.y * speed - diver.vy) * Math.min(1, dt * 6)
  if (Math.abs(direction.x) > .2) diver.facing = Math.sign(direction.x)

  // If the diver somehow ends up inside rock, let them move freely so they can get out.
  const alreadyStuck = diverHitsRock(diver.x, diver.y)
  const nextX = Math.max(DIVER.minX, Math.min(DIVER.maxX, diver.x + diver.vx * dt))
  if (alreadyStuck || !diverHitsRock(nextX, diver.y)) diver.x = nextX; else diver.vx = 0
  const nextY = Math.max(SURFACE_Y + 10, Math.min(seabedY(diver.x) - 16, diver.y + diver.vy * dt))
  if (alreadyStuck || !diverHitsRock(diver.x, nextY)) diver.y = nextY; else diver.vy = 0

  diver.stunned = Math.max(0, diver.stunned - dt)
  diver.bubbleTimer -= dt
  const underwater = diver.y > SURFACE_Y + 22
  if (diver.bubbleTimer <= 0 && underwater) {
    diver.bubbleTimer = .5
    game.particles.push({ kind: 'bubble', x: diver.x + diver.facing * 28, y: diver.y - 6, vx: 0, vy: -44, life: 1.6 })
  }
  return underwater
}

function breathe(dt, underwater) {
  game.oxygen = underwater
    ? game.oxygen - dt * 100 / OXYGEN.secondsUnderwater
    : Math.min(100, game.oxygen + dt * OXYGEN.refillPerSecondAtSurface)
  if (game.oxygen > 0) return true
  game.oxygen = 0
  game.rescue = 1
  showMessage(TEXTS.outOfAir)
  beep(180, .3, 'sawtooth')
  return false
}

function catchFish(fish) {
  const { harpoon, chest } = game
  fish.alive = false
  harpoon.active = false
  game.fishCaught++
  for (let i = 0; i < 10; i++) {
    game.particles.push({ kind: 'spark', x: fish.x, y: fish.y, vx: (Math.random() - .5) * 100, vy: (Math.random() - .5) * 100, life: .5 })
  }
  beep(880, .08)
  setTimeout(() => beep(1175, .1), 70)
  updateCounters()
  if (game.fishCaught === FISH_GOAL) showMessage(chest.onBoat ? TEXTS.enoughFishChestAboard : TEXTS.enoughFishChestMissing)
}

function moveHarpoon(dt) {
  const { harpoon } = game
  harpoon.cooldown = Math.max(0, harpoon.cooldown - dt)
  if (!harpoon.active) return
  harpoon.x += harpoon.direction * HARPOON.speed * dt
  harpoon.travelled += HARPOON.speed * dt
  for (const fish of game.fishes) {
    if (fish.alive && Math.abs(fish.x - harpoon.x) < 14 && Math.abs(fish.y - harpoon.y) < 11) { catchFish(fish); break }
  }
  if (harpoon.travelled > HARPOON.range || harpoon.x < 8 || harpoon.x > WIDTH - 8 || isRockAt(harpoon.x, harpoon.y)) harpoon.active = false
}

function touchJellyfish() {
  const { diver } = game
  for (const jelly of game.jellyfish) {
    if (diver.stunned > 0 || distance(jelly, diver) >= 20) continue
    diver.stunned = 1.5
    game.oxygen = Math.max(4, game.oxygen - OXYGEN.jellyfishLoss)
    diver.vy = -100
    diver.vx = (diver.x < jelly.x ? -1 : 1) * 100
    showMessage(TEXTS.jellyfish, 1600)
    beep(140, .15, 'sawtooth')
  }
}

function collectAirBubbles(dt) {
  for (const bubble of game.airBubbles) {
    bubble.cooldown = Math.max(0, bubble.cooldown - dt)
    if (bubble.cooldown || distance(bubble, game.diver) >= 24) continue
    bubble.cooldown = OXYGEN.airBubbleRespawn
    game.oxygen = Math.min(100, game.oxygen + OXYGEN.airBubbleRefill)
    beep(660, .12, 'sine', .08)
  }
}

function carryChest(dt, underwater) {
  const { diver, chest } = game
  if (!chest.held && !chest.onBoat) {
    const restingY = seabedY(chest.x)
    if (chest.y < restingY && !isRockAt(chest.x, chest.y + 1)) chest.y = Math.min(restingY, chest.y + 24 * dt)
    if (Math.hypot(chest.x - diver.x, chest.y - 9 - diver.y) < 26) {
      chest.held = true
      showMessage(TEXTS.chestGrabbed)
      playMelody([523, 659, 784])
      updateCounters()
    }
  }
  if (chest.held) {
    chest.x = diver.x
    chest.y = diver.y + 34
    if (!underwater) {
      chest.held = false
      chest.onBoat = true
      playMelody([659, 784, 1047])
      updateCounters()
    }
  }
}

function visitCat(dt) {
  game.catHeartCooldown -= dt
  const distanceToCat = distance(game.diver, CAT)
  if (distanceToCat > 120) game.catGreeted = false
  if (game.catHeartCooldown > 0 || distanceToCat >= 70) return
  game.catHeartCooldown = .4
  game.particles.push({ kind: 'heart', x: CAT.x - 12 + Math.random() * 24, y: CAT.y - 30, vx: (Math.random() - .5) * 14, vy: -28, life: 2 })
  if (!game.catGreeted) { game.catGreeted = true; playCatChirp() }
}

function checkBackAtBoat(dt, underwater) {
  game.fishReminderCooldown = Math.max(0, game.fishReminderCooldown - dt)
  if (underwater || !game.chest.onBoat) return
  if (game.fishCaught >= FISH_GOAL) {
    game.screen = 'won'
    game.wonAt = game.time
    return
  }
  if (!game.fishReminderCooldown) {
    showMessage(TEXTS.fishMissing(FISH_GOAL - game.fishCaught))
    game.fishReminderCooldown = 8
  }
}

export function update(dt) {
  game.time += dt
  animateScenery(dt)
  if (game.screen !== 'play') return
  if (game.rescue) return continueRescue(dt)

  const underwater = moveDiver(dt)
  if (!breathe(dt, underwater)) return
  moveHarpoon(dt)
  touchJellyfish()
  collectAirBubbles(dt)
  carryChest(dt, underwater)
  visitCat(dt)
  checkBackAtBoat(dt, underwater)
  if (game.screen === 'play') showDepth(Math.max(0, Math.round((game.diver.y - SURFACE_Y - 10) / 120)))
}
