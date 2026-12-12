// Every number worth tuning. Distances are in game pixels (the screen is 360 wide), times in seconds.

export const WIDTH = 360
export const SURFACE_Y = 140
export const SEABED_Y = 2520
export const WORLD_HEIGHT = 2600
export const TILE = 12

export const FISH_GOAL = 3

export const DIVER = {
  startX: 316,
  startY: SURFACE_Y + 12,
  speed: 128,
  speedWithChest: 96,
  minX: 40,
  maxX: WIDTH - 40,
}

export const OXYGEN = {
  secondsUnderwater: 130,
  refillPerSecondAtSurface: 70,
  airBubbleRefill: 40,
  airBubbleRespawn: 12,
  jellyfishLoss: 10,
}

export const HARPOON = { speed: 480, range: 130, cooldown: .45 }

export const LEDGE_YS = [460, 760, 1060, 1360, 1660, 1960]
export const LEDGES_WITH_ALCOVE = [1, 3, 4]

export const CAT_X = 104
export const CHEST_X = 222
export const DECK_X = { nico: 92, camille: 122, mathilde: 152, tim: 206, chest: 179 }
