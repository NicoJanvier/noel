// Small objects: the chest, air bubbles, the harpoon and particles (bubbles, hearts, sparks).

import { game } from '../state.js'
import { view, rect } from '../canvas.js'

// (x, y) is the middle of the chest's base, in screen coordinates.
export function drawChest(x, y, open) {
  const { ctx } = view
  x = Math.round(x); y = Math.round(y)
  const gold = '#f2c230'
  if (open) {
    ctx.globalAlpha = .25 + Math.sin(game.time * 5) * .08
    for (let i = 0; i < 5; i++) rect(x - 11 + i * 5, y - 58 + (i % 2) * 8, 3, 40, '#fff3a8')
    ctx.globalAlpha = 1
    rect(x - 12, y - 31, 24, 7, '#9a6230')
    rect(x - 11, y - 25, 22, 6, '#3a2a1e')
    rect(x - 9, y - 31, 3, 7, gold); rect(x + 6, y - 31, 3, 7, gold)
    rect(x - 10, y - 17, 20, 6, '#ffe066')
    rect(x - 7, y - 19, 6, 2, '#ffe066'); rect(x + 2, y - 20, 5, 3, '#ffe066')
    rect(x - 5, y - 18, 2, 2, '#fff'); rect(x + 4, y - 16, 2, 2, '#fff')
  } else {
    rect(x - 12, y - 18, 24, 7, '#9a6230')
    rect(x - 11, y - 18, 22, 1, '#b9793f')
    rect(x - 9, y - 18, 3, 7, gold); rect(x + 6, y - 18, 3, 7, gold)
  }
  rect(x - 12, y - 11, 24, 11, '#7a4a21')
  rect(x - 12, y - 6, 24, 1, '#633a18')
  rect(x - 9, y - 11, 3, 11, gold); rect(x + 6, y - 11, 3, 11, gold)
  rect(x - 12, y - 12, 24, 2, gold)
  rect(x - 2, y - 13, 4, 6, gold)
  rect(x - 1, y - 11, 2, 2, '#3a2a1e')
}

export function drawAirBubbles() {
  const { ctx } = view
  for (const bubble of game.airBubbles) {
    if (bubble.cooldown) continue
    const { x } = bubble
    const y = Math.round(bubble.y - game.cameraY + Math.sin(game.time * 2 + x) * 4)
    ctx.strokeStyle = '#d6f3ff'; ctx.lineWidth = 2
    ctx.beginPath(); ctx.arc(x, y, 10, 0, 7); ctx.stroke()
    rect(x - 5, y - 6, 4, 2, '#fff')
    rect(x + 10, y - 14, 4, 4, '#d6f3ff'); rect(x - 15, y + 9, 3, 3, '#d6f3ff')
  }
}

export function drawParticles() {
  for (const particle of game.particles) {
    const x = Math.round(particle.x), y = Math.round(particle.y - game.cameraY)
    if (particle.kind === 'heart') {
      rect(x, y, 2, 2, '#ff9ab8'); rect(x + 3, y, 2, 2, '#ff9ab8'); rect(x, y + 1, 5, 2, '#ff9ab8'); rect(x + 1, y + 3, 3, 1, '#ff9ab8'); rect(x + 2, y + 4, 1, 1, '#ff9ab8')
    } else if (particle.kind === 'bubble') {
      rect(x, y, 4, 4, '#cfefff'); rect(x + 1, y + 1, 2, 2, '#7fc0e8')
    } else rect(x, y, 2, 2, '#fff3a8')
  }
}

export function drawHarpoon() {
  const { harpoon, diver } = game
  if (!harpoon.active) return
  const y = Math.round(harpoon.y - game.cameraY), gunTipX = diver.x + diver.facing * 38
  rect(Math.min(gunTipX, harpoon.x), y, Math.abs(harpoon.x - gunTipX), 2, '#d9dde3')
  rect(Math.round(harpoon.x) - 3, y - 2, 6, 6, '#fff')
}

export function drawConfetti() {
  const colors = ['#d8343a', '#f2c230', '#2e9e5f', '#5ec8ff', '#fff']
  game.confetti.forEach((piece, i) => rect(Math.round(piece.x), Math.round(piece.y), 4, 4, colors[i % 5]))
}
