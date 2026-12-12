// Light and dark: the deep gets darker around the diver's lamp, and a few things glow.

import { WIDTH, SURFACE_Y, SEABED_Y } from '../config.js'
import { game } from '../state.js'
import { view, rect } from '../canvas.js'
import { CAT } from '../terrain.js'

function drawGlow(x, y, innerRadius, radius, rgb, strength) {
  const { ctx } = view
  const glow = ctx.createRadialGradient(x, y, innerRadius, x, y, radius)
  glow.addColorStop(0, `rgba(${rgb},${strength})`)
  glow.addColorStop(1, `rgba(${rgb},0)`)
  ctx.globalCompositeOperation = 'lighter'
  ctx.fillStyle = glow
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2)
  ctx.globalCompositeOperation = 'source-over'
}

export function drawDarkness() {
  const { ctx } = view, { diver } = game
  const depth = (diver.y - SURFACE_Y) / (SEABED_Y - SURFACE_Y)
  const darkness = Math.min(.62, Math.max(0, (depth - .4) * 1.2))
  if (darkness <= 0) return
  const y = diver.y - game.cameraY
  const lamp = ctx.createRadialGradient(diver.x, y, 40, diver.x, y, 190)
  lamp.addColorStop(0, 'rgba(2,6,20,0)')
  lamp.addColorStop(1, `rgba(2,6,20,${darkness})`)
  ctx.fillStyle = lamp
  ctx.fillRect(0, 0, WIDTH, view.height)
}

export function drawGlows() {
  const { chest } = game
  if (!chest.held && !chest.onBoat) {
    const y = chest.y - 9 - game.cameraY
    drawGlow(chest.x, y, 4, 46, '255,214,90', .38)
    const twinkle = Math.floor(game.time * 3) % 3
    const [dx, dy] = [[-18, -24], [16, -28], [2, -36]][twinkle]
    rect(chest.x + dx - 2, y + dy, 5, 1, '#fff'); rect(chest.x + dx, y + dy - 2, 1, 5, '#fff')
  }
  for (const alcove of game.alcoves) {
    const y = alcove.y - game.cameraY
    if (y >= -60 && y <= view.height + 60) drawGlow(alcove.x, y, 4, 54, '140,230,255', .22)
  }
  const catY = CAT.y - game.cameraY
  if (catY < view.height + 80) drawGlow(CAT.x, catY, 6, 70, '255,226,170', .3)
}
