// Draws one full frame, back to front: whatever is drawn later covers what was drawn before.

import { WORLD_HEIGHT } from '../config.js'
import { game } from '../state.js'
import { view } from '../canvas.js'
import { drawWater, drawDistantBackground, drawRock, drawPlankton, drawSeabedBubbleStreams } from './sea.js'
import { drawSeabed } from './seabed.js'
import { drawSurface, drawWaterline } from './surface.js'
import { drawFish, drawJellyfish, drawShark, drawRay, drawMorays } from './creatures.js'
import { drawChest, drawAirBubbles, drawParticles, drawHarpoon, drawConfetti } from './items.js'
import { drawDiver } from './characters.js'
import { drawDarkness, drawGlows } from './lighting.js'
import { drawControls } from './controls.js'

function followDiver() {
  const diving = game.screen === 'play' || game.screen === 'won'
  game.cameraY = diving ? Math.max(0, Math.min(WORLD_HEIGHT - view.height, game.diver.y - view.height * .45)) : 0
}

function isOnScreen(thing) {
  const y = thing.y - game.cameraY
  return y > -20 && y < view.height + 20
}

function drawPlayer() {
  const { diver, time } = game
  const blinking = diver.stunned > 0 && Math.floor(time * 12) % 2
  if (blinking) return
  const swimming = Math.hypot(diver.vx, diver.vy) > 16
  drawDiver(game.player, diver.x, diver.y - game.cameraY, diver.facing, time, swimming)
}

export function render() {
  followDiver()

  drawWater()
  drawDistantBackground()
  drawShark()
  drawRock()
  drawMorays()
  drawSeabed()
  drawRay()
  drawPlankton()
  drawSeabedBubbleStreams()
  drawSurface()
  drawWaterline()

  drawAirBubbles()
  for (const fish of game.fishes) if (fish.alive && isOnScreen(fish)) drawFish(fish)
  for (const jelly of game.jellyfish) drawJellyfish(jelly)
  if (!game.chest.onBoat) drawChest(game.chest.x, game.chest.y - game.cameraY, false)
  drawParticles()

  if (game.screen === 'play') {
    drawHarpoon()
    drawPlayer()
    drawDarkness()
    drawGlows()
    drawControls()
  }
  drawConfetti()
}
