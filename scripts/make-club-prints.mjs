// Recursos originales para la portada MAMBA. Regenerar: node scripts/make-club-prints.mjs
// Composición de tintas térmicas hecha de campos de ruido y grano de película.
import { PNG } from 'pngjs'
import { createWriteStream } from 'node:fs'
import { unlink } from 'node:fs/promises'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const run = promisify(execFile)
const width = 1800
const height = 1100
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x))
const smooth = x => x * x * (3 - 2 * x)
function hash(x, y, seed) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295
}
function noise(x, y, seed) {
  const ix = Math.floor(x), iy = Math.floor(y)
  const u = smooth(x - ix), v = smooth(y - iy)
  const a = hash(ix, iy, seed) * (1 - u) + hash(ix + 1, iy, seed) * u
  const b = hash(ix, iy + 1, seed) * (1 - u) + hash(ix + 1, iy + 1, seed) * u
  return (a * (1 - v) + b * v) * 2 - 1
}
const ellipsoid = (x, y, [cx, cy, sx, sy]) => Math.exp(-2.2 * (((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2))

const plates = [
  {
    file: 'mamba-thermal-hero',
    seed: 29,
    // La zona izquierda deja sitio al título; el centro óptico está detrás del mazo.
    inks: [
      [0.86, 0.20, 0.34, 0.37, [47, 45, 247], 0.98],
      [0.71, 0.42, 0.26, 0.35, [219, 35, 222], 0.85],
      [1.00, 0.66, 0.33, 0.37, [255, 75, 113], 1.02],
      [0.70, 0.89, 0.33, 0.29, [255, 159, 73], 1.00],
      [0.94, 0.43, 0.22, 0.22, [45, 232, 229], 1.25],
      [0.63, 0.74, 0.20, 0.22, [148, 82, 255], 0.85],
    ],
  },
  {
    file: 'mamba-thermal-gallery',
    seed: 73,
    // Las áreas de lectura centrales siguen oscuras; el pigmento sale a los bordes.
    inks: [
      [0.06, 0.12, 0.32, 0.41, [42, 106, 243], 0.88],
      [0.19, 0.57, 0.29, 0.42, [111, 37, 236], 0.93],
      [0.01, 0.89, 0.32, 0.31, [242, 62, 183], 0.87],
      [0.96, 0.26, 0.39, 0.36, [239, 55, 197], 1.12],
      [0.87, 0.79, 0.36, 0.36, [255, 117, 76], 1.04],
      [0.73, 0.98, 0.27, 0.26, [48, 216, 229], 0.91],
    ],
  },
]

for (const plate of plates) {
  const png = new PNG({ width, height })
  for (let py = 0; py < height; py++) {
    const y = py / height
    for (let px = 0; px < width; px++) {
      const x = px / width
      // Distorsión continua, nunca una onda periódica ni una figura de contorno.
      const warpX = noise(x * 3.2 + 1, y * 3.8, plate.seed) * 0.115
        + noise(x * 7.5, y * 8, plate.seed + 1) * 0.032
      const warpY = noise(x * 3.5, y * 3.3 + 3, plate.seed + 2) * 0.13
        + noise(x * 9, y * 7, plate.seed + 3) * 0.024
      const xx = x + warpX, yy = y + warpY
      const small = noise(x * 19, y * 18, plate.seed + 4)
      const values = plate.inks.map(([cx, cy, sx, sy, , power]) =>
        ellipsoid(xx, yy, [cx, cy, sx, sy]) * power)
      const total = values.reduce((a, b) => a + b, 0)
      const light = smooth(clamp((total + small * 0.10 - 0.12) / 0.95))
      // Halo de impresión térmica: el color aparece en el borde del calor,
      // no como una línea geométrica añadida encima de la fotografía.
      const spectralEdge = Math.exp(-(((total + small * .045 - .55) / .11) ** 2)) * .43
      const warmEdge = Math.exp(-(((total + small * .04 - .92) / .12) ** 2)) * .20
      const mixed = [0, 0, 0]
      for (let i = 0; i < values.length; i++) {
        const weight = (values[i] ** 1.65) / (values.reduce((a, b) => a + b ** 1.65, 0) || 1)
        for (let c = 0; c < 3; c++) mixed[c] += plate.inks[i][4][c] * weight
      }
      const fleck = (hash(px, py, plate.seed + 200) - .5) * (16 + light * 35)
      const chroma = noise(x * 13 + 6, y * 11, plate.seed + 7) * 18 * light
      const idx = (py * width + px) * 4
      const base = [7, 7, 17]
      for (let c = 0; c < 3; c++) {
        const channelShift = c === 0 ? chroma : c === 2 ? -chroma : 0
        const edgeInk = c === 0 ? 63 : c === 1 ? 211 : 235
        const warmInk = c === 0 ? 255 : c === 1 ? 159 : 82
        png.data[idx + c] = clamp(
          (base[c] * (1 - light) + (mixed[c] + channelShift) * light)
            * (1 - spectralEdge - warmEdge)
            + edgeInk * spectralEdge + warmInk * warmEdge + fleck,
          0, 255)
      }
      png.data[idx + 3] = 255
    }
  }
  const file = resolve(root, 'public', `${plate.file}.png`)
  await new Promise((done, fail) => {
    const stream = createWriteStream(file)
    png.pack().pipe(stream).on('finish', done).on('error', fail)
  })
  const output = resolve(root, 'public', `${plate.file}.webp`)
  await run('magick', [file, '-quality', '88', output])
  await unlink(file)
  console.log(output)
}
