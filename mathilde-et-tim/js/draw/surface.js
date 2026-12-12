// Everything above the water: dawn sky, island and lighthouse, snow, the boat and the people on it.

import { WIDTH, SURFACE_Y, DECK_X } from '../config.js'
import { game } from '../state.js'
import { view, rect } from '../canvas.js'
import { CAST, drawPerson } from './characters.js'
import { drawChest } from './items.js'

function drawSky(surfaceY) {
  const { ctx } = view, { time } = game
  const sky = ctx.createLinearGradient(0, surfaceY - SURFACE_Y, 0, surfaceY)
  sky.addColorStop(0, '#101a3a'); sky.addColorStop(.55, '#5a4a7a'); sky.addColorStop(1, '#f2a66b')
  ctx.fillStyle = sky
  ctx.fillRect(0, surfaceY - SURFACE_Y - 800, WIDTH, SURFACE_Y + 800)
  for (const star of game.stars) rect(Math.round(star.x), Math.round(star.y - game.cameraY), 1, 1, '#fff')
  ctx.fillStyle = '#ffd9a0'
  ctx.beginPath(); ctx.arc(300, surfaceY, 22, Math.PI, 0); ctx.fill()
  ctx.globalAlpha = .5
  for (const [startX, y, width] of [[40, 34, 54], [230, 56, 64], [150, 20, 40]]) {
    const x = Math.round((startX + time * 3) % (WIDTH + 80)) - 40
    rect(x, surfaceY - SURFACE_Y + y, width, 4, '#8a7aaa'); rect(x + 8, surfaceY - SURFACE_Y + y - 4, width - 20, 4, '#8a7aaa')
  }
  ctx.globalAlpha = 1
}

function drawIslandAndLighthouse(surfaceY) {
  const { ctx } = view, { time } = game
  for (let i = 0; i < 6; i++) rect(0, surfaceY - 4 - i * 4, 96 - i * 15, 4, '#2c2650')
  rect(20, surfaceY - 58, 8, 36, '#e8dcc8'); rect(20, surfaceY - 48, 8, 5, '#b8433a'); rect(20, surfaceY - 36, 8, 5, '#b8433a')
  rect(18, surfaceY - 62, 12, 4, '#2a2f3d')
  const lampOn = Math.floor(time) % 3 === 0
  rect(22, surfaceY - 67, 4, 5, lampOn ? '#fff3a8' : '#8a7a4a')
  if (lampOn) { ctx.globalAlpha = .18; rect(26, surfaceY - 67, 150, 5, '#fff3a8'); ctx.globalAlpha = 1 }
  for (const treeX of [44, 58, 70]) for (let i = 0; i < 3; i++) rect(treeX - i * 2, surfaceY - 30 + i * 4 + (treeX % 3) * 3, 2 + i * 4, 4, '#1f1b3a')
}

function drawSunReflectionAndSnow(surfaceY) {
  const { time } = game
  for (let i = 0; i < 5; i++) if ((Math.floor(time * 3) + i) % 3) rect(286 + i * 2, surfaceY + 8 + i * 7, 28 - i * 4, 2, '#ffd9a0')
  for (const flake of game.snow) rect(Math.round(flake.x), Math.round(flake.y - game.cameraY), 2, 2, '#fff')
}

function drawBoat(deckY) {
  const { ctx } = view
  rect(240, deckY - 40, 48, 40, '#e8dcc8')
  rect(240, deckY - 40, 48, 3, '#f6efe0')
  rect(284, deckY - 40, 4, 40, '#cdbfa6')
  rect(234, deckY - 46, 60, 6, '#b8433a')
  rect(234, deckY - 41, 60, 1, '#8f322b')
  for (const windowX of [246, 266]) { rect(windowX, deckY - 32, 14, 14, '#2a3a5c'); rect(windowX + 1, deckY - 31, 12, 12, '#7fd0f0'); rect(windowX + 2, deckY - 30, 4, 2, '#d6f3ff') }
  ctx.strokeStyle = '#d8343a'; ctx.lineWidth = 3
  ctx.beginPath(); ctx.arc(256, deckY - 8, 5, 0, 7); ctx.stroke()
  rect(255, deckY - 14, 2, 3, '#fff'); rect(255, deckY - 5, 2, 3, '#fff')

  for (let i = 0; i < 6; i++) rect(40 + i * 3, deckY + i * 4, 252 - i * 6, 4, i < 3 ? '#f4efe6' : '#b8433a')
  rect(40, deckY, 252, 1, '#fff')
  rect(46, deckY + 11, 240, 1, '#d9cdb6')
  rect(36, deckY - 3, 260, 3, '#d9cdb6')
  const blink = Math.floor(game.time * 2)
  for (let i = 0; i < 16; i++) rect(46 + i * 16, deckY + 4, 2, 2, ['#d8343a', '#f2c230', '#2e9e5f', '#5ec8ff'][(i + blink) % 4])
  rect(292, deckY - 2, 2, 30, '#8d95a3'); rect(300, deckY - 2, 2, 30, '#8d95a3')
  for (let i = 0; i < 4; i++) rect(292, deckY + 4 + i * 7, 10, 2, '#8d95a3')
}

function drawChristmasTree(x, baseY) {
  rect(x - 2, baseY - 6, 4, 6, '#5a3a22')
  for (let i = 0; i < 6; i++) rect(x - 4 - i * 3, baseY - 48 + i * 7, 8 + i * 6, 7, i % 2 ? '#2e7d4f' : '#35915c')
  rect(x - 2, baseY - 54, 4, 6, '#f2c230'); rect(x - 4, baseY - 52, 8, 2, '#f2c230')
  const blink = Math.floor(game.time * 2) % 2
  ;[[-3, -38, '#d8343a'], [4, -31, '#f2c230'], [-7, -24, '#5ec8ff'], [6, -18, '#d8343a'], [-11, -11, '#f2c230'], [1, -10, '#5ec8ff'], [11, -12, '#fff']]
    .forEach(([dx, dy, color], i) => rect(x + dx, baseY + dy, 2, 2, (i + blink) % 2 ? color : '#fff'))
}

function drawCrew(feetY) {
  drawChristmasTree(60, feetY)
  drawPerson(CAST.nico, DECK_X.nico, feetY)
  drawPerson(CAST.camille, DECK_X.camille, feetY)
  const inTheWater = game.screen === 'play' ? game.player : null
  if (inTheWater !== CAST.mathilde) drawPerson(CAST.mathilde, DECK_X.mathilde, feetY)
  if (inTheWater !== CAST.tim) drawPerson(CAST.tim, DECK_X.tim, feetY)
  if (game.chest.onBoat) drawChest(DECK_X.chest, feetY, game.screen === 'reveal' && game.revealPage > 0)
}

export function drawSurface() {
  const surfaceY = SURFACE_Y - game.cameraY
  if (surfaceY < -120) return
  drawSky(surfaceY)
  drawIslandAndLighthouse(surfaceY)
  drawSunReflectionAndSnow(surfaceY)
  const bob = Math.round(Math.sin(game.time * 1.6) * 1.5)
  const deckY = surfaceY + bob - 16
  drawBoat(deckY)
  drawCrew(deckY - 3)
}

export function drawWaterline() {
  const { time } = game
  const surfaceY = SURFACE_Y - game.cameraY
  if (surfaceY <= -8) return
  for (let x = 0; x < WIDTH; x += 12) rect(x + (Math.floor(time * 4 + x) % 2) * 2, surfaceY + (Math.floor(time * 2 + x / 12) % 2) * 2, 6, 2, '#d6f3ff')
}
