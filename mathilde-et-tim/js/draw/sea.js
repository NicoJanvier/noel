// The water itself, the distant background, and the rock with what grows on it.

import { WIDTH, SURFACE_Y, SEABED_Y, TILE } from '../config.js'
import { game } from '../state.js'
import { view, rect } from '../canvas.js'
import { hash } from '../random.js'
import { COLUMNS, ROWS, isRockTile } from '../terrain.js'

const WATER_COLORS = [[46, 170, 210], [24, 96, 170], [8, 20, 52]]
const SILHOUETTE = '#061426'

// depth goes from 0 at the surface to 1 at the seabed
function waterColor(depth) {
  const from = depth < .45 ? 0 : 1, blend = from ? (depth - .45) / .55 : depth / .45
  return `rgb(${WATER_COLORS[from].map((value, channel) => value + (WATER_COLORS[from + 1][channel] - value) * blend | 0)})`
}

export function drawWater() {
  const { ctx } = view, { time, cameraY } = game
  for (let y = Math.max(0, Math.floor(SURFACE_Y - cameraY)); y < view.height; y += 6) {
    ctx.fillStyle = waterColor(Math.min(1, (y + cameraY - SURFACE_Y) / (SEABED_Y - SURFACE_Y)))
    ctx.fillRect(0, y, WIDTH, 6)
  }
  const surfaceY = SURFACE_Y - cameraY
  if (surfaceY > -300) {
    ctx.globalAlpha = .05
    for (let i = 0; i < 5; i++) rect(30 + i * 74 + Math.sin(time * .5 + i) * 10, Math.max(0, surfaceY), 22, 300 + surfaceY, '#fff')
    ctx.globalAlpha = 1
  }
}

// Scrolls slower than the camera, which makes it look far away.
export function drawDistantBackground() {
  const { ctx } = view, { time } = game
  const toScreenY = y => Math.round(y - game.cameraY * .6)

  ctx.globalAlpha = .22
  for (const rock of game.distantRocks) {
    const y = toScreenY(rock.y)
    if (y > view.height || y + rock.height + 16 < 0) continue
    rect(rock.onLeft ? 0 : WIDTH - rock.width, y, rock.width, rock.height, SILHOUETTE)
    rect(rock.onLeft ? 0 : WIDTH - rock.width * .6, y - 14, rock.width * .6, 14, SILHOUETTE)
    rect(rock.onLeft ? 0 : WIDTH - rock.width * .8, y + rock.height, rock.width * .8, 16, SILHOUETTE)
  }

  ctx.globalAlpha = .16
  const whaleX = Math.round((time * 6) % (WIDTH + 320)) - 160, whaleY = toScreenY(1100)
  rect(whaleX, whaleY, 90, 22, SILHOUETTE); rect(whaleX + 10, whaleY - 5, 60, 5, SILHOUETTE); rect(whaleX + 12, whaleY + 22, 50, 4, SILHOUETTE)
  rect(whaleX + 90, whaleY + 3, 12, 16, SILHOUETTE); rect(whaleX - 18, whaleY + 6, 18, 8, SILHOUETTE)
  rect(whaleX - 28, whaleY - 2, 10, 8, SILHOUETTE); rect(whaleX - 28, whaleY + 12, 10, 8, SILHOUETTE); rect(whaleX + 50, whaleY + 26, 8, 12, SILHOUETTE)

  ctx.globalAlpha = .3
  for (const school of game.distantSchools) {
    const y = toScreenY(school.y)
    if (y < -30 || y > view.height + 30) continue
    for (let i = 0; i < school.count; i++) {
      const fishX = Math.round(school.x - school.direction * (i % 3) * 11 + Math.sin(school.seed + i) * 8), fishY = y + (i * 7 % 20) - 10
      rect(fishX, fishY, 5, 2, SILHOUETTE); rect(fishX - school.direction * 2 + (school.direction < 0 ? 3 : 0), fishY - 1, 2, 4, SILHOUETTE)
    }
  }
  ctx.globalAlpha = 1
}

function drawRockTile(column, row) {
  const x = column * TILE, y = row * TILE - Math.round(game.cameraY)
  const openAbove = !isRockTile(column, row - 1), openBelow = !isRockTile(column, row + 1)
  const openLeft = !isRockTile(column - 1, row), openRight = !isRockTile(column + 1, row)
  const cutTopLeft = openAbove && openLeft ? 4 : 0, cutTopRight = openAbove && openRight ? 4 : 0
  const cutBottomLeft = openBelow && openLeft ? 4 : 0, cutBottomRight = openBelow && openRight ? 4 : 0
  const base = hash(column, row) > .5 ? '#12304f' : '#102b48'
  rect(x + cutTopLeft, y, TILE - cutTopLeft - cutTopRight, 4, base)
  rect(x, y + 4, TILE, 4, base)
  rect(x + cutBottomLeft, y + 8, TILE - cutBottomLeft - cutBottomRight, 4, base)
  if (openAbove) rect(x + cutTopLeft, y, TILE - cutTopLeft - cutTopRight, 3, '#1d4770')
  if (openBelow) rect(x + cutBottomLeft, y + 9, TILE - cutBottomLeft - cutBottomRight, 3, '#0a1b30')
  if (openLeft) rect(x, y + cutTopLeft, 2, TILE - cutTopLeft - cutBottomLeft, '#18395c')
  if (openRight) rect(x + TILE - 2, y + cutTopRight, 2, TILE - cutTopRight - cutBottomRight, '#0c2038')
  const variation = hash(column * 7 + 3, row * 13 + 1)
  if (!openAbove && !openBelow && variation > .8) rect(x + 3, y + 5, 5, 2, '#0e2740')
  if (openBelow && variation > .6) rect(x + 4, y + TILE, 4, 3 + (variation * 10 | 0) % 5, '#0a1b30')
}

// A tile's position decides, always the same way, whether kelp, coral, an anemone or a starfish grows on it.
function drawRockGrowth(column, row) {
  const { time } = game
  const pick = hash(column * 31 + 7, row * 17 + 5), x = column * TILE + 4, y = row * TILE - Math.round(game.cameraY)
  if (pick < .14) {
    let roomAbove = 0
    while (roomAbove < 7 && !isRockTile(column, row - 2 - roomAbove)) roomAbove++
    const length = Math.min(roomAbove * TILE, 20 + pick / .14 * 56)
    for (let i = 0; i < length; i += 5) {
      const swayX = x + Math.round(Math.sin(time * 1.2 + i * .15 + column) * 3)
      rect(swayX, y - i - 5, 4, 5, (i / 5) % 2 ? '#2e9e5f' : '#1f7d48')
      if ((i / 5) % 3 === 0) rect(swayX + ((i / 5) % 2 ? 4 : -4), y - i - 3, 4, 2, '#35b36b')
    }
  } else if (pick < .21) {
    rect(x, y - 12, 3, 12, '#ff7a9a'); rect(x - 5, y - 8, 3, 8, '#ff7a9a'); rect(x + 5, y - 10, 3, 10, '#ff7a9a'); rect(x - 5, y - 8, 8, 2, '#ff7a9a'); rect(x, y - 14, 2, 2, '#fff')
  } else if (pick < .27) {
    rect(x - 2, y - 6, 8, 6, '#7b4bc4')
    for (let i = 0; i < 4; i++) rect(x - 3 + i * 3 + Math.round(Math.sin(time * 3 + i)), y - 12, 2, 6, i % 2 ? '#c77dff' : '#e2b6ff')
  } else if (pick < .31) {
    rect(x - 3, y - 3, 8, 2, '#ff9d4a'); rect(x, y - 6, 2, 8, '#ff9d4a')
  }
}

export function drawRock() {
  const firstRow = Math.max(0, Math.floor(game.cameraY / TILE))
  const lastRow = Math.min(ROWS - 1, Math.floor((game.cameraY + view.height) / TILE))
  for (let row = firstRow; row <= lastRow; row++) for (let column = 0; column < COLUMNS; column++) {
    if (isRockTile(column, row)) drawRockTile(column, row)
  }
  for (let row = firstRow; row <= Math.min(ROWS - 1, lastRow + 8); row++) for (let column = 1; column < COLUMNS - 1; column++) {
    const isLedgeTop = isRockTile(column, row) && !isRockTile(column, row - 1)
    if (isLedgeTop && row * TILE >= SURFACE_Y + 220) drawRockGrowth(column, row)
  }
}

export function drawPlankton() {
  const { time } = game
  for (const speck of game.plankton) {
    const y = speck.y - game.cameraY
    if (y > 0 && y < view.height && Math.sin(time * 2 + speck.phase) > .2) {
      rect(Math.round(speck.x + Math.sin(time * .4 + speck.phase) * 6), Math.round(y), 2, 2, speck.phase > 3 ? '#7dffd9' : '#9fe8ff')
    }
  }
}

export function drawSeabedBubbleStreams() {
  for (const x of [22, 336]) for (let i = 0; i < 7; i++) {
    const rise = (game.time * 50 + i * 80 + x) % 560
    rect(Math.round(x + Math.sin(rise * .05 + i) * 5), Math.round(SEABED_Y - rise - game.cameraY), 3, 3, '#cfefff')
  }
}
