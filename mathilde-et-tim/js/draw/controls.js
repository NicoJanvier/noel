// What sits on top of the game while diving: oxygen gauge, harpoon button, joystick, and the rescue fade.

import { WIDTH } from '../config.js'
import { game } from '../state.js'
import { view, rect } from '../canvas.js'
import { input, fireButtonPosition, moveHintPosition, JOYSTICK_RADIUS } from '../input.js'

const PANEL = '#0c1630'

function disc(x, y, radius, color, opacity) {
  const { ctx } = view
  ctx.globalAlpha = opacity
  ctx.fillStyle = color
  ctx.beginPath(); ctx.arc(x, y, radius, 0, 7); ctx.fill()
}

function ring(x, y, radius, color, opacity) {
  const { ctx } = view
  ctx.globalAlpha = opacity
  ctx.strokeStyle = color; ctx.lineWidth = 3
  ctx.beginPath(); ctx.arc(x, y, radius, 0, 7); ctx.stroke()
}

function drawOxygenGauge() {
  const { ctx } = view, { oxygen, time } = game
  ctx.globalAlpha = .8; ctx.fillStyle = PANEL
  ctx.beginPath(); ctx.roundRect(5, 5, 204, 26, 8); ctx.fill()
  ctx.globalAlpha = 1
  rect(10, 10, 108, 16, '#060d1f')
  const width = Math.round(104 * oxygen / 100)
  const color = oxygen < 25 ? (Math.floor(time * 6) % 2 ? '#ff5a5a' : '#ffb0b0') : '#5ee0a0'
  rect(12, 12, width, 12, color)
  rect(12, 12, width, 3, '#ffffff55')
}

// Both thumb controls pulse until they have been used once.
function hintPulse() {
  return input.showFireHint ? 3 + Math.sin(game.time * 4) * 3 : 0
}

function drawFireButton() {
  const { x, y } = fireButtonPosition()
  const ready = game.harpoon.cooldown <= 0
  disc(x, y, 34, PANEL, .55)
  ring(x, y, 33 + hintPulse(), '#f2c230', ready ? .9 : .35)
  rect(x - 20, y - 2, 28, 4, '#e8eef5'); rect(x - 20, y - 5, 6, 10, '#8e9aa8')
  rect(x + 6, y - 8, 4, 16, '#f2c230'); rect(x + 10, y - 6, 4, 12, '#f2c230'); rect(x + 14, y - 4, 4, 8, '#f2c230'); rect(x + 18, y - 2, 4, 4, '#f2c230')
  view.ctx.globalAlpha = 1
}

function drawMoveHint() {
  const { x, y } = moveHintPosition()
  const wiggle = input.showMoveHint ? Math.round(Math.sin(game.time * 3) * 8) : 0
  disc(x, y, 34, PANEL, .55)
  ring(x, y, 33 + (input.showMoveHint ? hintPulse() : 0), '#e8eef5', .9)
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let step = 0; step < 3; step++) {
    rect(x + dx * (20 + step * 2) - (dy ? 5 - step * 2 : 1), y + dy * (20 + step * 2) - (dx ? 5 - step * 2 : 1), dy ? 10 - step * 4 : 2, dx ? 10 - step * 4 : 2, '#e8eef5')
  }
  disc(x + wiggle, y, 9, '#e8eef5', .8)
  view.ctx.globalAlpha = 1
}

function drawJoystick() {
  const { startX, startY, x, y } = input.joystick
  disc(startX, startY, JOYSTICK_RADIUS, '#fff', .3)
  const dx = x - startX, dy = y - startY, overshoot = Math.max(1, Math.hypot(dx, dy) / JOYSTICK_RADIUS)
  disc(startX + dx / overshoot, startY + dy / overshoot, 16, '#fff', .6)
  view.ctx.globalAlpha = 1
}

function drawRescueFade() {
  view.ctx.globalAlpha = 1 - Math.min(1, Math.abs(game.rescue - 1.5) * 2)
  rect(0, 0, WIDTH, view.height, '#000')
  view.ctx.globalAlpha = 1
}

export function drawControls() {
  drawOxygenGauge()
  drawFireButton()
  if (input.isTouch && !input.joystick) drawMoveHint()
  if (input.joystick) drawJoystick()
  if (game.rescue) drawRescueFade()
}
