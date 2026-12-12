// Player input: keyboard, and on touch screens a joystick that appears under the thumb plus a harpoon button.

import { WIDTH } from './config.js'
import { canvas, view, toGamePoint } from './canvas.js'
import { game } from './state.js'

export const JOYSTICK_RADIUS = 36
const FIRE_BUTTON_TOUCH_RADIUS = 50

export const input = {
  keys: {},
  joystick: null,
  isTouch: false,
  showMoveHint: false,
  showFireHint: false,
  onFire: () => {},
}

export const fireButtonPosition = () => ({ x: WIDTH - 56, y: view.height - 58 })
export const moveHintPosition = () => ({ x: 56, y: view.height - 58 })

export function resetTouchHints() {
  input.isTouch = input.showMoveHint = input.showFireHint = matchMedia('(pointer: coarse)').matches
}

export function readMovement() {
  const { keys, joystick } = input
  let x = 0, y = 0
  if (joystick) { x = (joystick.x - joystick.startX) / JOYSTICK_RADIUS; y = (joystick.y - joystick.startY) / JOYSTICK_RADIUS }
  if (keys.ArrowLeft || keys.KeyA || keys.KeyQ) x -= 1
  if (keys.ArrowRight || keys.KeyD) x += 1
  if (keys.ArrowUp || keys.KeyW || keys.KeyZ) y -= 1
  if (keys.ArrowDown || keys.KeyS) y += 1
  const length = Math.hypot(x, y)
  return length > 1 ? { x: x / length, y: y / length } : { x, y }
}

addEventListener('keydown', event => {
  input.keys[event.code] = true
  if (event.code === 'Space') { event.preventDefault(); input.onFire() }
})
addEventListener('keyup', event => { input.keys[event.code] = false })

canvas.addEventListener('pointerdown', event => {
  if (game.screen !== 'play') return
  const point = toGamePoint(event), button = fireButtonPosition()
  if (Math.hypot(point.x - button.x, point.y - button.y) < FIRE_BUTTON_TOUCH_RADIUS) {
    input.showFireHint = false
    input.onFire()
    return
  }
  if (!input.joystick) {
    input.showMoveHint = false
    input.joystick = { pointerId: event.pointerId, startX: point.x, startY: point.y, x: point.x, y: point.y }
    canvas.setPointerCapture(event.pointerId)
  }
})
canvas.addEventListener('pointermove', event => {
  const { joystick } = input
  if (joystick && joystick.pointerId === event.pointerId) { const point = toGamePoint(event); joystick.x = point.x; joystick.y = point.y }
})
const releaseJoystick = event => { if (input.joystick && input.joystick.pointerId === event.pointerId) input.joystick = null }
canvas.addEventListener('pointerup', releaseJoystick)
canvas.addEventListener('pointercancel', releaseJoystick)
canvas.addEventListener('contextmenu', event => event.preventDefault())
