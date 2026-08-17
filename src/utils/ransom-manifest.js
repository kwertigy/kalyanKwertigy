// Real Cut-out Alphabet Assets Manifest & Composition Engine (/alphabets/*.webp)

export const RANSOM_VARIANTS = {
  K: [
    { id: 'K_2', src: '/alphabets/K_2.webp' },
    { id: 'K_3', src: '/alphabets/K_3.webp' },
  ],
  W: [
    { id: 'W_2', src: '/alphabets/W_2.webp' },
    { id: 'W_4', src: '/alphabets/W_4.webp' },
    { id: 'W_6', src: '/alphabets/W_6.webp' },
  ],
  E: [
    { id: 'E_3', src: '/alphabets/E_3.webp' },
    { id: 'E_6', src: '/alphabets/E_6.webp' },
  ],
  R: [
    { id: 'R_1', src: '/alphabets/R_1.webp' },
    { id: 'R_2', src: '/alphabets/R_2.webp' },
    { id: 'R_4', src: '/alphabets/R_4.webp' },
  ],
  T: [
    { id: 'T_2', src: '/alphabets/T_2.webp' },
  ],
  I: [
    { id: 'I_3', src: '/alphabets/I_3.webp' },
    { id: 'I_5', src: '/alphabets/I_5.webp' },
  ],
  G: [
    { id: 'G_3', src: '/alphabets/G_3.webp' },
    { id: 'G_6', src: '/alphabets/G_6.webp' },
  ],
  Y: [
    { id: 'Y_1', src: '/alphabets/Y_1.webp' },
    { id: 'Y_2', src: '/alphabets/Y_2.webp' },
    { id: 'Y_3', src: '/alphabets/Y_3.webp' },
  ],
}

function mulberry32(seed) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function composeRansomWord(text, seed, jitter = { rot: 8, dy: 2.5, scale: 0.12 }) {
  const rnd = mulberry32(seed)
  const result = []

  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (ch === ' ') {
      result.push({ kind: 'space', ch: ' ' })
      continue
    }

    const up = ch.toUpperCase()
    const variants = RANSOM_VARIANTS[up] || RANSOM_VARIANTS['K']
    // Pick a random variant each time using the seed PRNG
    const variant = variants[Math.floor(rnd() * variants.length)]

    const rot = ((rnd() * 2 - 1) * jitter.rot).toFixed(1)
    const dy = ((rnd() * 2 - 1) * jitter.dy).toFixed(1)
    const scale = (1 + (rnd() * 2 - 1) * jitter.scale).toFixed(2)

    result.push({
      kind: 'glyph',
      ch,
      variant,
      rot,
      dy,
      scale,
    })
  }

  return result
}
