// The bottom of the sea: sand, the shipwreck behind it, and the cat statue.

import { WIDTH, SEABED_Y, WORLD_HEIGHT, CHEST_X } from '../config.js'
import { game } from '../state.js'
import { view, rect } from '../canvas.js'
import { seabedMound, CAT } from '../terrain.js'

function drawWreck(seabedScreenY) {
  const { ctx } = view
  const y = seabedScreenY, hull = '#3f5f82', hullDark = '#38567a', beams = '#4a6c92', offsetX = 44
  ctx.globalAlpha = .75
  for (let i = 0; i < 14; i++) rect(300 + offsetX - i * 3, y - 60 - i * 8, 5, 9, beams)
  rect(258 + offsetX, y - 150, 34, 3, beams)
  for (let i = 0; i < 6; i++) rect(200 + offsetX + i * 24, y - 58, 4, 54, beams)
  for (let i = 0; i < 7; i++) rect(190 + offsetX + i * 4, y - 6 - i * 6, 150 - i * 10, 6, i % 2 ? hull : hullDark)
  ctx.globalAlpha = .22
  rect(264 + offsetX, y - 147, 22, 16, '#dcd2be'); rect(268 + offsetX, y - 131, 10, 8, '#dcd2be')
  ctx.globalAlpha = 1
}

// (x, y) is the middle of the statue's base, in screen coordinates.
function drawCatStatue(x, y) {
  const stone = '#9aa3b0', shadow = '#7d8695', light = '#b9c1cc', dark = '#4d5563', pink = '#e8a0aa', moss = '#2e9e5f'
  rect(x + 10, y - 6, 8, 5, stone); rect(x + 15, y - 12, 3, 7, stone); rect(x + 13, y - 14, 3, 3, stone)
  rect(x - 11, y - 12, 22, 10, stone); rect(x - 10, y - 2, 20, 2, stone)
  rect(x - 10, y - 20, 20, 8, stone)
  rect(x - 8, y - 27, 16, 7, stone)
  rect(x - 9, y - 42, 18, 16, stone)
  rect(x - 10, y - 39, 20, 10, stone)
  rect(x - 10, y - 45, 7, 4, stone); rect(x - 10, y - 48, 5, 3, stone); rect(x - 10, y - 50, 3, 2, stone)
  rect(x + 3, y - 45, 7, 4, stone); rect(x + 5, y - 48, 5, 3, stone); rect(x + 7, y - 50, 3, 2, stone)
  rect(x - 11, y - 12, 2, 10, shadow); rect(x - 10, y - 20, 2, 8, shadow); rect(x - 10, y - 39, 2, 10, shadow); rect(x - 10, y - 50, 2, 8, shadow)
  rect(x + 7, y - 38, 2, 7, light); rect(x + 8, y - 18, 2, 8, light)
  rect(x - 1, y - 11, 2, 11, shadow)
  rect(x - 6, y - 3, 5, 3, light); rect(x + 1, y - 3, 5, 3, light)
  rect(x - 6, y - 36, 3, 1, dark); rect(x - 7, y - 35, 1, 1, dark); rect(x - 3, y - 35, 1, 1, dark)
  rect(x + 3, y - 36, 3, 1, dark); rect(x + 2, y - 35, 1, 1, dark); rect(x + 6, y - 35, 1, 1, dark)
  rect(x - 1, y - 33, 2, 1, pink)
  rect(x - 2, y - 21, 2, 2, pink); rect(x + 1, y - 21, 2, 2, pink); rect(x - 2, y - 20, 5, 2, pink); rect(x - 1, y - 18, 3, 1, pink); rect(x, y - 17, 1, 1, pink)
  rect(x - 11, y - 3, 4, 2, moss); rect(x + 4, y - 44, 3, 2, moss)
  for (const [offset, petals] of [[-22, '#ff9ab8'], [-17, '#fff'], [22, '#fff'], [27, '#ff9ab8']]) {
    rect(x + offset, y - 6, 1, 6, moss); rect(x + offset - 1, y - 8, 3, 3, petals); rect(x + offset, y - 7, 1, 1, '#f2c230')
  }
}

export function drawSeabed() {
  const { time } = game
  const seabedScreenY = SEABED_Y - game.cameraY
  if (seabedScreenY > view.height + 80) return
  drawWreck(seabedScreenY)

  for (let x = 0; x < WIDTH; x += 4) {
    const top = seabedScreenY - seabedMound(x)
    rect(x, top, 4, WORLD_HEIGHT - SEABED_Y + 120, '#c9b27a')
    rect(x, top, 4, 3, '#e2cf9a')
  }
  for (let i = 0; i < 12; i++) rect(i * 34 + (i % 3) * 6, seabedScreenY + 10 + (i % 4) * 9, 14, 2, '#b59c62')

  const keepClear = x => Math.abs(x - CAT.x) < 34 || Math.abs(x - CHEST_X) < 40
  for (const coral of game.seabedCorals) {
    const x = Math.round(coral.x), y = seabedScreenY - seabedMound(x), { height, color } = coral
    if (keepClear(x)) continue
    rect(x, y - height, 3, height, color); rect(x - 5, y - height + 4, 3, height - 4, color); rect(x + 5, y - height + 2, 3, height - 2, color)
    rect(x - 5, y - height + 4, 8, 2, color); rect(x, y - height - 2, 2, 2, '#fff')
  }
  for (const weed of game.seabedWeeds) {
    if (keepClear(weed.x)) continue
    for (let i = 0; i < weed.height; i += 4) {
      rect(Math.round(weed.x + Math.sin(time * 1.5 + weed.phase + i * .2) * 3), seabedScreenY - seabedMound(weed.x) - i - 4, 4, 4, (i >> 2) % 2 ? '#2e9e5f' : '#1f7d48')
    }
  }
  rect(180, seabedScreenY + 14, 8, 2, '#ff9d4a'); rect(183, seabedScreenY + 11, 2, 8, '#ff9d4a')
  drawCatStatue(CAT.x, seabedScreenY - seabedMound(CAT.x))
}
