// The solid parts of the level: a grid of rock tiles (walls, ledges, alcoves) and the sandy seabed.

import { WIDTH, SURFACE_Y, SEABED_Y, WORLD_HEIGHT, TILE, CAT_X, LEDGE_YS, LEDGES_WITH_ALCOVE } from './config.js'
import { smoothNoise } from './random.js'

export const COLUMNS = WIDTH / TILE
export const ROWS = Math.ceil(WORLD_HEIGHT / TILE)

let rock = new Uint8Array(COLUMNS * ROWS)

export function isRockTile(column, row) {
  if (column < 0 || column >= COLUMNS) return true
  if (row < 0 || row >= ROWS) return false
  return rock[row * COLUMNS + column] === 1
}

export const isRockAt = (x, y) => isRockTile(Math.floor(x / TILE), Math.floor(y / TILE))

export const seabedMound = x => Math.round(36 * Math.max(0, 1 - ((x - CAT_X) / 70) ** 2) + 4 + 4 * Math.sin(x / 38))
export const seabedY = x => SEABED_Y - seabedMound(x)

export const CAT = { x: CAT_X, y: seabedY(CAT_X) - 30 }

export function carveRock() {
  rock = new Uint8Array(COLUMNS * ROWS)
  const setTile = (column, row, value = 1) => {
    if (column >= 0 && column < COLUMNS && row >= 0 && row < ROWS) rock[row * COLUMNS + column] = value
  }

  const firstRow = Math.floor((SURFACE_Y + 130) / TILE), lastRow = Math.floor(SEABED_Y / TILE) + 3
  for (let row = firstRow; row < lastRow; row++) {
    const fadeIn = Math.min(1, (row - firstRow) / 8)
    const leftThickness = Math.round((.6 + smoothNoise(row * .22, 1) * 2.2) * fadeIn)
    const rightThickness = Math.round((.6 + smoothNoise(row * .22, 2) * 2.2) * fadeIn)
    for (let column = 0; column < leftThickness; column++) setTile(column, row)
    for (let column = 0; column < rightThickness; column++) setTile(COLUMNS - 1 - column, row)
  }

  const addLedge = (fromLeft, centerRow, length, thickness, slope, seed) => {
    for (let i = 0; i < length; i++) {
      const height = Math.max(1, Math.round((thickness + smoothNoise(i * .4, seed) * 2) * Math.min(1, (length - i) / 3)))
      const middle = centerRow + Math.round((i - length / 2) * slope + (smoothNoise(i * .3, seed + 50) - .5) * 2)
      for (let k = 0; k < height; k++) setTile(fromLeft ? i : COLUMNS - 1 - i, middle - (height >> 1) + k)
    }
  }

  const alcoves = []
  LEDGE_YS.forEach((y, index) => {
    const fromLeft = index % 2 === 0, centerRow = Math.round(y / TILE)
    addLedge(fromLeft, centerRow, 16 + (index % 2), 2, (index % 3 - 1) * .14, 10 + index)
    if (!LEDGES_WITH_ALCOVE.includes(index)) return
    addLedge(fromLeft, centerRow - 11, 9, 2, 0, 30 + index)
    const x = fromLeft ? 66 : WIDTH - 66, alcoveY = y - 62
    for (let dc = -2; dc <= 2; dc++) for (let dr = -2; dr <= 2; dr++) {
      const column = Math.floor(x / TILE) + dc
      if (column > 1 && column < COLUMNS - 2) setTile(column, Math.floor(alcoveY / TILE) + dr, 0)
    }
    alcoves.push({ x, y: alcoveY })
  })
  return alcoves
}
