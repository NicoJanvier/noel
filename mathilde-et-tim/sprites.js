const NEO = '#20263a', NEO_DARK = '#141826'

const CAST = {
  mathilde: { name: 'Mathilde', skin: '#f7d3ae', hair: '#f3d46e', style: 'long', eye: '#2f7be0', mouth: '#d9737f', blush: true, outfit: 'wetsuit', suit: '#8e5bd6', mask: '#f4f6fa', tw: 12, lw: 4, legs: 14, torso: 15 },
  tim: { name: 'Tim', skin: '#eac09a', hair: '#1f1d22', style: 'mid', eye: '#111', mouth: '#a8695c', stubble: '#c4a184', outfit: 'wetsuit', suit: '#f08a24', mask: '#f2c230', tw: 15, lw: 5, legs: 16, torso: 17 },
  nico: { name: 'Nico', skin: '#eac09a', hair: '#2e1d14', style: 'short', eye: '#111', mouth: '#a8695c', beard: '#17100c', outfit: 'sweater', top: '#2e7d4f', stripe: '#f4efe6', pants: '#2b3a5c', shoes: '#3a2a1e', tw: 13, lw: 4, legs: 24, torso: 22, hat: true },
  camille: { name: 'Camille', skin: '#f7d3ae', hair: '#e2924c', style: 'volume', eye: '#2f7be0', mouth: '#d9737f', blush: true, outfit: 'sweater', top: '#c23b3b', stripe: '#f4efe6', pants: '#2b3a5c', shoes: '#3a2a1e', tw: 14, lw: 5, legs: 20, torso: 19, hat: true },
}

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16)
  const t = f < 0 ? 0 : 255, a = Math.abs(f)
  const ch = s => Math.round(((n >> s) & 255) * (1 - a) + t * a)
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`
}

function makeSprites(getCtx) {
  const r = (x, y, w, h, col) => { const g = getCtx(); g.fillStyle = col; g.fillRect(x, y, w, h) }

  function person(c, cx, fy) {
    const { tw, lw } = c
    const wet = c.outfit === 'wetsuit'
    const top = wet ? NEO : c.top
    const pants = wet ? NEO : c.pants
    const legTop = fy - c.legs
    const torTop = legTop - c.torso
    const ht = torTop - 17
    const tx = cx - (tw >> 1)
    const hairHi = shade(c.hair, .25), hairLo = shade(c.hair, -.25), skinLo = shade(c.skin, -.14)

    if (c.style === 'long') { r(cx - 9, ht + 2, 19, 22, c.hair); r(cx - 9, ht + 20, 19, 4, hairLo) }
    if (c.style === 'volume') { r(cx - 11, ht - 1, 23, 25, c.hair); r(cx - 12, ht + 4, 25, 15, c.hair); r(cx - 11, ht + 21, 23, 3, hairLo); r(cx - 12, ht + 8, 1, 4, hairHi); r(cx + 12, ht + 10, 1, 4, hairHi) }

    r(cx - lw - 1, legTop, lw, c.legs, pants)
    r(cx + 1, legTop, lw, c.legs, pants)
    r(cx - 2, legTop, 1, c.legs, shade(pants, -.3))
    r(cx + 1, legTop, 1, c.legs, shade(pants, -.3))
    if (wet) {
      r(cx - lw - 1, legTop + 2, 1, c.legs - 7, c.suit)
      r(cx + lw, legTop + 2, 1, c.legs - 7, c.suit)
      r(cx - lw - 1, legTop + (c.legs >> 1) - 1, lw, 3, NEO_DARK)
      r(cx + 1, legTop + (c.legs >> 1) - 1, lw, 3, NEO_DARK)
      r(cx - lw - 2, fy - 4, lw + 2, 4, '#0d0f18')
      r(cx + 1, fy - 4, lw + 2, 4, '#0d0f18')
      r(cx - lw - 2, fy - 4, lw + 2, 1, c.suit)
      r(cx + 1, fy - 4, lw + 2, 1, c.suit)
    } else {
      r(cx - lw - 2, fy - 3, lw + 2, 3, c.shoes)
      r(cx + 1, fy - 3, lw + 2, 3, c.shoes)
    }

    r(tx, torTop, tw, c.torso + 2, top)
    r(tx - 2, torTop, tw + 4, 2, top)
    r(tx - 3, torTop + 1, 3, c.torso - 4, top)
    r(tx + tw, torTop + 1, 3, c.torso - 4, top)
    r(tx, torTop + 2, 1, c.torso - 2, shade(top, -.3))
    r(tx + tw - 1, torTop + 2, 1, c.torso - 2, shade(top, -.3))
    r(tx - 3, torTop + c.torso - 3, 3, 3, c.skin)
    r(tx + tw, torTop + c.torso - 3, 3, 3, c.skin)
    if (wet) {
      r(tx - 2, torTop, tw + 4, 2, c.suit)
      r(tx - 3, torTop + 1, 3, 4, c.suit)
      r(tx + tw, torTop + 1, 3, 4, c.suit)
      r(tx, torTop + 2, tw, 4, c.suit)
      r(tx, torTop + 5, tw, 1, shade(c.suit, -.25))
      r(tx + 1, torTop + 6, 2, c.torso - 6, c.suit)
      r(tx + tw - 3, torTop + 6, 2, c.torso - 6, c.suit)
      r(cx, torTop + 1, 1, c.torso - 2, '#cfd4dc')
      r(cx - 1, torTop + 1, 3, 2, '#f2c230')
      r(tx - 3, torTop + c.torso - 5, 3, 1, c.suit)
      r(tx + tw, torTop + c.torso - 5, 3, 1, c.suit)
      r(tx, torTop + c.torso - 1, tw, 2, '#0d0f18')
      r(cx - 1, torTop + c.torso - 1, 3, 2, '#f2c230')
    } else {
      r(cx - 3, torTop, 7, 1, c.stripe)
      r(tx - 3, torTop + 5, tw + 6, 1, c.stripe)
      for (let i = -3; i < tw + 3; i += 2) r(tx + i, torTop + 7 + ((i >> 1) & 1), 1, 1, c.stripe)
      r(tx - 3, torTop + 10, tw + 6, 1, c.stripe)
      r(tx, torTop + c.torso, tw, 2, shade(top, -.25))
      r(tx - 3, torTop + c.torso - 5, 3, 2, shade(top, -.25))
      r(tx + tw, torTop + c.torso - 5, 3, 2, shade(top, -.25))
    }
    r(cx - 2, torTop - 2, 5, 2, skinLo)

    r(cx - 7, ht, 15, 15, c.skin)
    r(cx - 8, ht + 2, 17, 11, c.skin)
    r(cx - 6, ht - 3, 13, 1, c.hair)
    r(cx - 8, ht - 2, 17, 5, c.hair)
    r(cx - 4, ht - 2, 6, 1, hairHi)
    if (c.style === 'long') { r(cx - 8, ht + 3, 2, 13, c.hair); r(cx + 7, ht + 3, 2, 13, c.hair); r(cx - 8, ht + 3, 7, 1, c.hair); r(cx - 8, ht + 4, 4, 1, c.hair); r(cx + 4, ht + 3, 5, 1, c.hair); r(cx - 8, ht + 6, 1, 8, hairHi) }
    if (c.style === 'volume') { r(cx - 9, ht - 4, 19, 3, c.hair); r(cx - 10, ht - 1, 21, 5, c.hair); r(cx - 8, ht + 3, 2, 11, c.hair); r(cx + 7, ht + 3, 2, 11, c.hair); r(cx - 8, ht + 3, 8, 1, c.hair); r(cx - 8, ht + 4, 5, 1, c.hair); r(cx + 5, ht + 3, 4, 2, c.hair); r(cx - 6, ht - 3, 5, 1, hairHi); r(cx + 3, ht - 1, 4, 1, hairHi) }
    if (c.style === 'mid') { r(cx - 9, ht - 1, 2, 8, c.hair); r(cx + 8, ht - 1, 2, 8, c.hair); r(cx - 5, ht - 4, 4, 1, c.hair); r(cx + 1, ht - 5, 3, 2, c.hair); r(cx + 5, ht - 4, 2, 1, c.hair); r(cx - 8, ht + 3, 5, 2, c.hair); r(cx - 2, ht + 3, 3, 1, c.hair); r(cx + 4, ht + 3, 5, 1, c.hair) }
    if (c.style === 'short') { r(cx - 9, ht, 1, 6, c.hair); r(cx + 9, ht, 1, 6, c.hair); r(cx - 8, ht + 3, 17, 1, c.hair) }

    r(cx - 6, ht + 5, 4, 1, hairLo)
    r(cx + 3, ht + 5, 4, 1, hairLo)
    r(cx - 5, ht + 7, 3, 3, '#fff')
    r(cx - 4, ht + 7, 2, 3, c.eye)
    r(cx + 3, ht + 7, 3, 3, '#fff')
    r(cx + 3, ht + 7, 2, 3, c.eye)
    r(cx - 4, ht + 7, 1, 1, '#fff')
    r(cx + 3, ht + 7, 1, 1, '#fff')
    r(cx, ht + 9, 1, 2, skinLo)
    if (c.blush) { r(cx - 6, ht + 10, 2, 1, '#f2a9a0'); r(cx + 5, ht + 10, 2, 1, '#f2a9a0') }
    if (c.beard) {
      r(cx - 8, ht + 7, 2, 6, c.beard); r(cx + 7, ht + 7, 2, 6, c.beard)
      r(cx - 8, ht + 10, 17, 5, c.beard)
      r(cx - 7, ht + 15, 15, 2, c.beard)
      r(cx - 5, ht + 17, 11, 1, c.beard)
    }
    if (c.stubble) { r(cx - 8, ht + 9, 2, 4, c.stubble); r(cx + 7, ht + 9, 2, 4, c.stubble); r(cx - 7, ht + 11, 15, 4, c.stubble); r(cx - 3, ht + 10, 7, 1, c.stubble) }
    r(cx - 2, ht + 12, 5, 1, c.mouth)
    r(cx - 3, ht + 11, 1, 1, c.mouth)
    r(cx + 3, ht + 11, 1, 1, c.mouth)

    if (wet) {
      r(cx - 9, ht, 19, 2, '#2a2f3d')
      r(cx - 6, ht - 3, 13, 1, c.mask)
      r(cx - 7, ht - 2, 15, 4, c.mask)
      r(cx - 6, ht + 2, 5, 1, c.mask)
      r(cx + 2, ht + 2, 5, 1, c.mask)
      for (const lx of [cx - 6, cx + 1]) {
        r(lx, ht - 2, 6, 4, '#6cc4ea')
        r(lx, ht - 2, 6, 1, '#c8efff')
        r(lx, ht + 1, 6, 1, '#3f9fd0')
        r(lx + 1, ht - 1, 1, 1, '#fff')
        r(lx + 2, ht - 2, 1, 1, '#fff')
      }
      r(cx - 6, ht - 2, 1, 1, c.mask); r(cx + 6, ht - 2, 1, 1, c.mask)
      r(cx - 6, ht + 1, 1, 1, c.mask); r(cx + 6, ht + 1, 1, 1, c.mask)
    }
    if (c.hat) {
      r(cx - 8, ht - 10, 17, 6, '#d8343a')
      r(cx - 5, ht - 14, 14, 4, '#d8343a')
      r(cx + 2, ht - 17, 10, 3, '#d8343a')
      r(cx + 9, ht - 15, 4, 8, '#d8343a')
      r(cx - 8, ht - 10, 3, 6, shade('#d8343a', -.2))
      r(cx + 9, ht - 8, 5, 5, '#fff')
      r(cx - 10, ht - 4, 21, 4, '#fff')
      r(cx - 10, ht - 1, 21, 1, '#d9dde3')
    }
  }

  function diver(c, x, y, face, t, moving) {
    const g = getCtx()
    g.save()
    g.translate(Math.round(x), Math.round(y))
    g.scale(face, 1)
    const k = moving ? Math.round(Math.sin(t * 10) * 2) : 0
    const th = c.tw > 14 ? 12 : c.tw > 12 ? 11 : 10
    const hairHi = shade(c.hair, .25), suitLo = shade(c.suit, -.25)

    for (const [fy, lk] of [[3 - k, 1], [-5 + k, 0]]) {
      r(-35, fy, 13, 5, '#f2c230')
      r(-35, fy + 1, 13, 1, '#c99a1a'); r(-35, fy + 3, 13, 1, '#c99a1a')
      r(-36, fy + 1, 1, 3, '#f2c230')
      r(-23, fy, 5, 5, '#0d0f18')
      r(-20, lk ? 1 : -3, 20, 5, lk ? NEO_DARK : NEO)
    }
    r(-20, -1, 20, 2, c.suit)
    r(-12, -3, 4, 5, NEO_DARK)

    r(13, -10, 2, 13, '#0d0f18')
    r(-8, -13, 20, 6, '#c9ced6')
    r(-9, -12, 1, 4, '#c9ced6')
    r(-8, -13, 20, 1, '#eef1f5')
    r(-8, -8, 20, 1, '#8d95a3')
    r(-3, -13, 2, 6, '#2a2f3d'); r(6, -13, 2, 6, '#2a2f3d')
    r(12, -12, 3, 3, '#555c6b')

    r(-2, -7, 18, th, NEO)
    r(2, -7, 11, th, c.suit)
    r(2, -7 + th - 3, 11, 3, suitLo)
    r(5, -7, 2, th, '#0d0f18')
    r(-2, -7, 3, th, '#0d0f18')
    r(-2, -3, 3, 2, '#f2c230')

    r(16, -9, 12, 11, c.skin)
    r(17, -10, 10, 13, c.skin)
    r(15, -12, 12, 3, c.hair)
    r(14, -11, 3, 9, c.hair)
    r(18, -12, 6, 1, hairHi)
    if (c.style === 'long') { r(2, -15, 14, 3, c.hair); r(-6, -16 + (k >> 1), 9, 3, c.hair); r(-10, -15 + (k >> 1), 5, 2, c.hair); r(3, -15, 10, 1, hairHi) }
    if (c.style === 'mid') { r(13, -13, 10, 2, c.hair); r(12, -10, 3, 6, c.hair); r(20, -14, 4, 1, c.hair) }
    r(17, -4, 2, 3, shade(c.skin, -.14))
    if (c.stubble) r(19, -1, 8, 4, c.stubble)
    r(14, -6, 8, 2, '#2a2f3d')
    r(20, -7, 2, 4, c.mask)
    r(21, -9, 2, 8, '#1a1d28')
    r(23, -10, 6, 1, c.mask)
    r(23, -2, 5, 1, c.mask)
    r(28, -9, 1, 7, c.mask)
    r(23, -9, 5, 7, '#a9def2')
    r(23, -9, 5, 1, '#d6f3ff')
    r(23, -3, 5, 1, '#6cc4ea')
    r(25, -6, 2, 3, c.eye)
    r(24, -8, 1, 1, '#fff'); r(25, -9, 1, 1, '#fff')
    r(26, -1, 3, 2, '#1a1d28')
    r(15, 2, 10, 1, '#0d0f18')
    r(25, 0, 5, 4, '#2a2f3d')
    r(26, 1, 3, 2, '#8d95a3')

    r(8, -1, 12, 4, NEO)
    r(8, -1, 12, 1, c.suit)
    r(15, -1, 2, 4, '#f2c230')
    r(20, 0, 4, 4, '#0d0f18')
    r(18, 1, 20, 2, '#d9dde3')
    r(24, 0, 8, 1, '#e0483a')
    r(21, 3, 3, 4, '#555c6b')
    r(36, 0, 2, 4, '#8d95a3')
    r(38, 1, 4, 2, '#fff')
    g.restore()
  }

  return { person, diver }
}
