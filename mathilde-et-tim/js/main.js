// Entry point. Sixty times a second: apply the rules (update), then redraw everything (render).

import { game } from './state.js'
import { resetWorld } from './world.js'
import { input } from './input.js'
import { update, fireHarpoon } from './rules.js'
import { render } from './draw/render.js'
import { setUpMenus, showReveal } from './ui.js'

const PAUSE_BEFORE_REVEAL = .8

resetWorld()
setUpMenus()
input.onFire = fireHarpoon

let lastFrame = performance.now()
function frame(now) {
  const dt = Math.min(.05, (now - lastFrame) / 1000)
  lastFrame = now
  update(dt)
  if (game.screen === 'won' && game.time - game.wonAt > PAUSE_BEFORE_REVEAL) showReveal()
  render()
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)

// Handy in the browser console, e.g. `game.oxygen = 100` or `game.diver.y = 2400`.
window.game = game
