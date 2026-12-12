// The drawing surface: a canvas always 360 game pixels wide, stretched by CSS to fill the screen.

import { WIDTH } from './config.js'

export const canvas = document.getElementById('screen')
const stage = document.getElementById('stage')

export const view = { ctx: canvas.getContext('2d'), height: 640 }

export function rect(x, y, width, height, color) {
  view.ctx.fillStyle = color
  view.ctx.fillRect(x, y, width, height)
}

export function drawOn(otherCanvas, draw) {
  const main = view.ctx
  view.ctx = otherCanvas.getContext('2d')
  draw()
  view.ctx = main
}

export function toGamePoint(event) {
  const box = canvas.getBoundingClientRect()
  return { x: (event.clientX - box.left) * WIDTH / box.width, y: (event.clientY - box.top) * view.height / box.height }
}

function resize() {
  const aspect = Math.min(2.2, Math.max(1.5, innerHeight / innerWidth))
  view.height = Math.round(WIDTH * aspect)
  canvas.width = WIDTH
  canvas.height = view.height
  const scale = Math.min(innerWidth / WIDTH, innerHeight / view.height)
  stage.style.width = WIDTH * scale + 'px'
  stage.style.height = view.height * scale + 'px'
  stage.style.fontSize = scale * 16 + 'px'
}
addEventListener('resize', resize)
resize()
