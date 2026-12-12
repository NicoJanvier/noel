// The HTML layered over the canvas: messages, counters, the title card and the gift reveal.

import { WIDTH, FISH_GOAL } from './config.js'
import { TEXTS } from './texts.js'
import { game } from './state.js'
import { view, rect, drawOn } from './canvas.js'
import { resetWorld } from './world.js'
import { input, resetTouchHints } from './input.js'
import { beep, playMelody } from './audio.js'
import { CAST, drawDiver } from './draw/characters.js'
import { drawFish } from './draw/creatures.js'
import { drawChest } from './draw/items.js'

const element = id => document.getElementById(id)

let messageTimer
export function showMessage(text, milliseconds = 3200) {
  const box = element('message')
  box.textContent = text
  box.classList.add('on')
  clearTimeout(messageTimer)
  messageTimer = setTimeout(() => box.classList.remove('on'), milliseconds)
}

export function updateCounters() {
  const { fishCaught, chest } = game
  element('fishCount').textContent = `${fishCaught}/${FISH_GOAL}${fishCaught >= FISH_GOAL ? ' ✓' : ''}`
  element('chestStatus').textContent = chest.onBoat ? TEXTS.chestAboard : chest.held ? TEXTS.chestHeld : TEXTS.chestOnSeabed
}

export function showDepth(metres) {
  element('depth').textContent = metres
}

function drawCounterIcons() {
  drawOn(element('fishIcon'), () => {
    view.ctx.clearRect(0, 0, 30, 14)
    drawFish({ x: 18, y: 7 + game.cameraY, direction: 1, phase: 0, species: 0 })
  })
  drawOn(element('chestIcon'), () => {
    view.ctx.clearRect(0, 0, 26, 22)
    drawChest(13, 22, false)
  })
}

function startDive(character) {
  game.player = character
  resetWorld()
  beep(440, .1, 'triangle', .06)
  element('title').hidden = true
  element('hud').style.display = 'block'
  resetTouchHints()
  drawCounterIcons()
  updateCounters()
  game.screen = 'play'
  showMessage(TEXTS.intro(FISH_GOAL), 6000)
  setTimeout(() => {
    if (game.screen === 'play') showMessage(input.isTouch ? TEXTS.controlsTouch : TEXTS.controlsKeyboard, 6000)
  }, 6400)
}

function showRevealPage() {
  const page = TEXTS.reveal[game.revealPage]
  element('revealTitle').textContent = page.title
  element('revealText').textContent = page.text
  element('revealNext').textContent = page.button
  element('revealSignature').hidden = game.revealPage !== TEXTS.reveal.length - 1
}

export function showReveal() {
  game.screen = 'reveal'
  game.revealPage = 0
  input.joystick = null
  element('hud').style.display = 'none'
  element('reveal').hidden = false
  showRevealPage()
}

function backToTitle() {
  game.confetti.length = 0
  element('reveal').hidden = true
  element('title').hidden = false
  resetWorld()
  game.screen = 'title'
}

function nextRevealPage() {
  if (game.revealPage === TEXTS.reveal.length - 1) return backToTitle()
  game.revealPage++
  if (game.revealPage === 1) {
    playMelody([523, 659, 784, 1047, 784, 1047])
    for (let i = 0; i < 50; i++) {
      game.confetti.push({ x: Math.random() * WIDTH, y: Math.random() * view.height - view.height, fallSpeed: 40 + Math.random() * 60, phase: Math.random() * 6 })
    }
  } else beep(660, .1, 'triangle', .06)
  showRevealPage()
}

export function setUpMenus() {
  for (const button of document.querySelectorAll('.pick button')) {
    const character = CAST[button.dataset.who]
    drawOn(button.querySelector('canvas'), () => {
      rect(0, 0, 96, 48, '#1a6fa8')
      drawDiver(character, 46, 26, 1, 0, false)
    })
    button.addEventListener('click', () => startDive(character))
  }
  element('revealNext').addEventListener('click', nextRevealPage)
}
