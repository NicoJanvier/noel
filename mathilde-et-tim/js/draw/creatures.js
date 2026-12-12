// Sea life: the fish you can catch, jellyfish, and the big animals that only pass by.

import { SEABED_Y } from '../config.js'
import { game } from '../state.js'
import { view, rect } from '../canvas.js'

const FISH_SPECIES = [
  { body: '#ff8a3c', belly: '#ffb37a', accent: '#fff', fin: '#e0641a' },
  { body: '#3f8fe0', belly: '#7fc0ff', accent: '#1b4f9a', fin: '#f2c230' },
  { body: '#e0483a', belly: '#ff8f7a', accent: '#ffd84a', fin: '#ffd84a' },
]
const FISH_HALF_WIDTHS = [3, 6, 8, 9, 10, 10, 10, 9, 8, 6, 3]

const SHARK_DEPTH = 1815
const RAY_HEIGHT_ABOVE_SEABED = 175

export function drawFish(fish) {
  const { ctx } = view, { time } = game
  const colors = FISH_SPECIES[fish.species]
  ctx.save()
  ctx.translate(Math.round(fish.x), Math.round(fish.y - game.cameraY))
  ctx.scale(fish.direction, 1)
  const tailFlick = Math.sin(time * 8 + fish.phase) > 0 ? 0 : 1
  rect(-14, -3, 5, 6, colors.fin)
  rect(-17, -5 + tailFlick, 3, 10 - tailFlick * 2, colors.fin)
  rect(-4, -7, 8, 2, colors.fin)
  FISH_HALF_WIDTHS.forEach((halfWidth, i) => rect(-halfWidth, -5 + i, halfWidth * 2, 1, i > 6 ? colors.belly : colors.body))
  if (fish.species === 0) { rect(-4, -4, 2, 9, colors.accent); rect(3, -4, 2, 9, colors.accent) }
  if (fish.species === 1) { rect(-8, -1, 13, 1, colors.accent); rect(-6, 1, 8, 1, colors.accent) }
  if (fish.species === 2) for (let i = 0; i < 4; i++) rect(-6 + i * 3, -2 + (i & 1) * 2, 1, 1, colors.accent)
  rect(-1, 1, 3, 2, colors.fin)
  rect(5, -3, 3, 3, '#fff')
  rect(6, -2, 2, 2, '#111')
  ctx.restore()
}

export function drawJellyfish(jelly) {
  const { time } = game
  const x = Math.round(jelly.x), y = Math.round(jelly.y - game.cameraY)
  ;[6, 10, 12, 14, 14, 14].forEach((width, i) => rect(x - width / 2, y - 14 + i * 2, width, 2, i < 2 ? '#ffb7e2' : '#ff8fd0'))
  rect(x - 4, y - 11, 3, 2, '#ffd9ef')
  rect(x - 7, y - 2, 14, 2, '#ffb7e2')
  for (let tentacle = 0; tentacle < 4; tentacle++) for (let segment = 0; segment < 5; segment++) {
    rect(x - 6 + tentacle * 4 + Math.round(Math.sin(time * 4 + tentacle + segment * .8)), y + segment * 3, 2, 3, segment % 2 ? '#ff8fd0' : '#ffb7e2')
  }
}

export function drawShark() {
  const { ctx } = view, { time, shark } = game
  const y = Math.round(SHARK_DEPTH + Math.sin(time * .25) * 50 - game.cameraY)
  if (y < -60 || y > view.height + 60) return
  const body = '#6f8296', fins = '#56677a', tail = Math.round(Math.sin(time * 4) * 2)
  ctx.save()
  ctx.translate(Math.round(shark.x), y)
  ctx.scale(shark.direction, 1)
  rect(-72, -16 + tail, 8, 14, fins); rect(-68, -10 + tail, 6, 8, fins); rect(-70, 2 + tail, 8, 10, fins)
  rect(-64, -4 + (tail >> 1), 10, 8, body)
  rect(-56, -5, 10, 10, body)
  rect(-50, -8, 92, 16, body)
  rect(40, -6, 12, 12, body); rect(50, -3, 6, 7, body)
  rect(-44, 3, 90, 5, '#cfd8e0'); rect(42, 3, 10, 3, '#cfd8e0')
  rect(-8, -14, 14, 6, fins); rect(-4, -20, 8, 6, fins); rect(-1, -24, 4, 4, fins)
  rect(6, 8, 14, 5, fins); rect(2, 13, 10, 4, fins)
  rect(-34, 8, 8, 4, fins)
  for (let gill = 0; gill < 3; gill++) rect(24 + gill * 4, -3, 1, 7, fins)
  rect(43, -3, 2, 2, '#111')
  rect(40, 5, 10, 1, '#3a4654')
  ctx.restore()
}

export function drawRay() {
  const { ctx } = view, { time, ray } = game
  const y = Math.round(SEABED_Y - RAY_HEIGHT_ABOVE_SEABED + Math.sin(time * .6) * 14 - game.cameraY)
  if (y < -50 || y > view.height + 50) return
  const body = '#8ea6c6', edge = '#6f88aa', flap = Math.sin(time * 3)
  ctx.save()
  ctx.translate(Math.round(ray.x), y)
  ctx.scale(ray.direction, 1)
  rect(-46, -1, 32, 2, edge)
  for (let i = 0; i < 5; i++) {
    rect(-12 + i * 2, -6 - i * 3 + Math.round(flap * i), 24 - i * 5, 4, i > 2 ? edge : body)
    rect(-12 + i * 2, 3 + i * 3 + Math.round(flap * i), 24 - i * 5, 4, i > 2 ? edge : body)
  }
  rect(-16, -4, 34, 8, body)
  rect(18, -3, 5, 6, body)
  rect(-6, -2, 2, 2, '#c3d3e8'); rect(2, 1, 2, 2, '#c3d3e8'); rect(-12, 1, 2, 2, '#c3d3e8')
  rect(16, -3, 2, 2, '#111'); rect(16, 2, 2, 2, '#111')
  ctx.restore()
}

export function drawMorays() {
  const { time } = game
  for (const moray of game.morays) {
    const { x, direction } = moray
    const y = Math.round(moray.y - game.cameraY)
    if (y < -40 || y > view.height + 40) continue
    rect(direction > 0 ? x - 10 : x, y - 7, 10, 14, '#050d18')
    const segmentsOut = 4 + Math.round(2 + 2 * Math.sin(time * .5 + moray.y))
    for (let i = 0; i < segmentsOut; i++) {
      const segmentX = x + direction * i * 6 - (direction < 0 ? 7 : 0), segmentY = y - 4 + Math.round(Math.sin(time * 2 + i * .6) * i * .8)
      rect(segmentX, segmentY, 7, 8, '#8a8f3a')
      rect(segmentX, segmentY + 6, 7, 2, '#6c7030')
      if (i % 2) rect(segmentX + 2, segmentY + 2, 2, 2, '#c9c46a')
    }
    const headX = x + direction * segmentsOut * 6 - (direction < 0 ? 10 : 0)
    const headY = y - 5 + Math.round(Math.sin(time * 2 + segmentsOut * .6) * segmentsOut * .8)
    const jawGap = Math.sin(time * 1.5 + moray.y) > .5 ? 2 : 0
    rect(headX, headY, 10, 7, '#8a8f3a')
    rect(headX + (direction > 0 ? 2 : 0), headY + 7 + jawGap, 8, 3, '#6c7030')
    if (jawGap) rect(headX + (direction > 0 ? 3 : 1), headY + 7, 6, 2, '#3a1a1a')
    rect(headX + (direction > 0 ? 6 : 2), headY + 1, 2, 2, '#fff'); rect(headX + (direction > 0 ? 7 : 2), headY + 2, 1, 1, '#111')
  }
}
