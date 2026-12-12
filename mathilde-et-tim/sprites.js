const CAST = {
  mathilde: { name: 'Mathilde', skin: '#f7d3ae', hair: '#f3d46e', style: 'long', eye: '#2f7be0', mouth: '#d9737f', top: '#e0527a', pants: '#1c2233', shoes: '#e0527a', suit: '#e0527a', thin: true, legs: 7, torso: 8 },
  tim: { name: 'Tim', skin: '#eac09a', hair: '#5a3a22', style: 'mid', eye: '#111', mouth: '#b5776a', stubble: '#b08e74', top: '#2f9e8f', pants: '#1c2233', shoes: '#2f9e8f', suit: '#2f9e8f', wide: true, legs: 8, torso: 9 },
  nico: { name: 'Nico', skin: '#eac09a', hair: '#2e1d14', style: 'short', eye: '#111', mouth: '#b5776a', beard: '#17100c', top: '#c23b3b', stripe: '#f4efe6', pants: '#2b3a5c', shoes: '#3a2a1e', thin: true, legs: 12, torso: 12, hat: true },
  camille: { name: 'Camille', skin: '#f7d3ae', hair: '#e2924c', style: 'volume', eye: '#2f7be0', mouth: '#d9737f', top: '#2e7d4f', stripe: '#f4efe6', pants: '#2b3a5c', shoes: '#3a2a1e', legs: 10, torso: 10, hat: true },
}

function makeSprites(getCtx) {
  const r = (x, y, w, h, col) => { const g = getCtx(); g.fillStyle = col; g.fillRect(x, y, w, h) }

  function person(c, cx, fy) {
    const lw = c.thin ? 2 : 3
    const tw = c.thin ? 7 : c.wide ? 11 : 9
    const legTop = fy - c.legs
    const torTop = legTop - c.torso
    const ht = torTop - 9
    const tx = cx - (tw >> 1)

    if (c.style === 'long') r(cx - 5, ht + 1, 11, 12, c.hair)
    if (c.style === 'volume') { r(cx - 6, ht - 1, 13, 14, c.hair); r(cx - 7, ht + 2, 15, 8, c.hair) }

    r(cx - lw, legTop, lw, c.legs, c.pants)
    r(cx + 1, legTop, lw, c.legs, c.pants)
    r(cx - lw - 1, fy - 2, lw + 1, 2, c.shoes)
    r(cx + 1, fy - 2, lw + 1, 2, c.shoes)
    r(tx, torTop, tw, c.torso + 1, c.top)
    r(tx - 2, torTop + 1, 2, c.torso - 3, c.top)
    r(tx + tw, torTop + 1, 2, c.torso - 3, c.top)
    if (c.wide) { r(tx - 2, torTop, 2, 1, c.top); r(tx + tw, torTop, 2, 1, c.top) }
    r(tx - 2, torTop + c.torso - 2, 2, 2, c.skin)
    r(tx + tw, torTop + c.torso - 2, 2, 2, c.skin)
    if (c.stripe) {
      r(tx - 2, torTop + 3, tw + 4, 1, c.stripe)
      for (let i = 0; i < tw; i += 2) r(tx + i, torTop + 5, 1, 1, c.stripe)
    }
    r(cx - 1, torTop - 1, 3, 1, c.skin)

    r(cx - 4, ht, 9, 8, c.skin)
    r(cx - 4, ht - 1, 9, 3, c.hair)
    r(cx - 3, ht - 2, 7, 1, c.hair)
    if (c.style === 'long') { r(cx - 4, ht + 2, 3, 1, c.hair); r(cx - 4, ht + 3, 1, 5, c.hair); r(cx + 4, ht + 2, 1, 6, c.hair) }
    if (c.style === 'volume') { r(cx - 5, ht - 3, 11, 2, c.hair); r(cx - 4, ht + 2, 4, 1, c.hair); r(cx - 4, ht + 3, 1, 4, c.hair); r(cx + 4, ht + 2, 1, 5, c.hair) }
    if (c.style === 'mid') { r(cx - 5, ht, 1, 4, c.hair); r(cx + 5, ht, 1, 4, c.hair); r(cx - 2, ht - 3, 2, 1, c.hair); r(cx + 2, ht - 3, 1, 1, c.hair); r(cx - 4, ht + 2, 2, 1, c.hair); r(cx + 3, ht + 2, 2, 1, c.hair) }
    if (c.style === 'short') { r(cx - 5, ht, 1, 3, c.hair); r(cx + 5, ht, 1, 3, c.hair) }

    r(cx - 3, ht + 3, 2, 2, '#fff')
    r(cx - 2, ht + 3, 1, 2, c.eye)
    r(cx + 2, ht + 3, 2, 2, '#fff')
    r(cx + 2, ht + 3, 1, 2, c.eye)
    if (c.beard) {
      r(cx - 4, ht + 2, 1, 4, c.beard)
      r(cx + 4, ht + 2, 1, 4, c.beard)
      r(cx - 4, ht + 5, 9, 3, c.beard)
      r(cx - 3, ht + 8, 7, 1, c.beard)
    }
    if (c.stubble) for (let x = -4; x <= 4; x++) for (let y = 5; y <= 7; y++) if ((x + y) & 1) r(cx + x, ht + y, 1, 1, c.stubble)
    r(cx - 1, ht + 6, 3, 1, c.mouth)

    if (c.hat) {
      r(cx - 4, ht - 6, 9, 4, '#d8343a')
      r(cx - 1, ht - 8, 7, 2, '#d8343a')
      r(cx + 4, ht - 7, 3, 4, '#d8343a')
      r(cx + 6, ht - 4, 3, 3, '#fff')
      r(cx - 5, ht - 2, 11, 2, '#fff')
    }
  }

  function diver(c, x, y, face, t, moving) {
    const g = getCtx()
    g.save()
    g.translate(Math.round(x), Math.round(y))
    g.scale(face, 1)
    const k = moving ? Math.round(Math.sin(t * 10)) : 0
    const th = c.thin ? 5 : c.wide ? 8 : 6
    r(-18, -2 + k, 7, 3, '#f2c230')
    r(-18, 2 - k, 7, 3, '#f2c230')
    r(-12, -1, 11, c.thin ? 3 : 4, '#1c2233')
    r(-12, -1, 11, 1, c.suit)
    r(-2, -3, 10, th, c.suit)
    r(-2, -3 + th - 1, 10, 1, '#1c2233')
    r(-1, -6, 8, 3, '#c9ced6')
    r(7, -5, 1, 1, '#7d8591')
    r(7, -5, 7, 7, c.skin)
    r(7, -6, 7, 2, c.hair)
    r(6, -6, 2, 5, c.hair)
    if (c.style === 'long') { r(-1, -8, 9, 2, c.hair); r(-5, -8 + k, 5, 2, c.hair); r(2, -6, 5, 1, c.hair) }
    if (c.style === 'mid') { r(5, -7, 6, 1, c.hair); r(5, -5, 1, 4, c.hair) }
    if (c.stubble) for (let px = 8; px <= 12; px++) for (let py = 0; py <= 1; py++) if ((px + py) & 1) r(px, py, 1, 1, c.stubble)
    r(8, -3, 2, 1, '#111')
    r(10, -4, 1, 3, '#111')
    r(11, -4, 3, 3, '#aee3f7')
    r(12, -3, 1, 2, c.eye)
    r(13, 0, 2, 2, '#333')
    r(3, 2, 8, 2, c.suit)
    r(11, 2, 2, 2, c.skin)
    r(12, 2, 8, 1, '#d9dde3')
    r(12, 3, 2, 2, '#555')
    g.restore()
  }

  return { person, diver }
}
