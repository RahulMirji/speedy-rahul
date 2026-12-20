// Canvas renderer shared by the playable example and the film.
// Orthographic 3D mesh. Right-handed world, Y points up. Depth-sorted faces.
function castle(g, w, h, t, dark = 0, fail = 0, angle = 0.05, count = 0) {
  g.save()
  g.scale(w / 1440, h / 810)
  const sin = Math.sin,
    cos = Math.cos,
    pi = Math.PI
  function color(day, night = day) {
    let out = '#'
    for (let i = 1; i < 7; i += 2) {
      let a = parseInt(day.slice(i, i + 2), 16),
        b = parseInt(night.slice(i, i + 2), 16)
      out += Math.round(a + (b - a) * dark)
        .toString(16)
        .padStart(2, '0')
    }
    return out
  }
  function fill(c, x, y, w, h) {
    g.fillStyle = c
    g.fillRect(x, y, w, h)
  }
  function circle(x, y, r, c) {
    g.fillStyle = c
    g.beginPath()
    g.arc(x, y, r, 0, pi * 2)
    g.fill()
  }
  function poly(pts, c) {
    g.beginPath()
    g.moveTo(...pts[0])
    for (let i = 1; i < pts.length; i++) g.lineTo(...pts[i])
    g.closePath()
    g.fillStyle = c
    g.fill()
    g.lineWidth = 0.76
    g.strokeStyle = c
    g.stroke()
  }
  function skyGlow(x, y, r, a, b) {
    let z = g.createRadialGradient(x, y, 0, x, y, r)
    z.addColorStop(0, a)
    z.addColorStop(1, b)
    fill(z, x - r, y - r, r * 2, r * 2)
  }
  let bg = g.createLinearGradient(0, 0, 0, 810)
  bg.addColorStop(0, color('#478be6', '#101235'))
  bg.addColorStop(0.65, color('#b5edff', '#334a86'))
  bg.addColorStop(1, color('#ffe0aa', '#905584'))
  fill(bg, 0, 0, 1440, 810)
  g.globalAlpha = dark
  for (let i = 0; i < 154; i++)
    circle((i * 241.4) % 1440, (i * i * 1.381) % 580, 0.9 + Math.abs(sin(i * 0.735 + t)) * 1.45, '#fff4d9')
  g.globalAlpha = 1
  let sy = 166 + 52 * sin(t * 0.093)
  skyGlow(1132, sy, 242, color('#fffdc6', '#d9eeff') + 'cc', '#e2ebff00')
  circle(1132, sy, 64, color('#fff9bc', '#fffaff'))
  if (dark) {
    g.globalAlpha = dark
    circle(1158, sy - 21, 53, '#243866')
    g.globalAlpha = 1
  }
  for (let j = 0; j < 3; j++) {
    let y = 535 + 70 * j
    for (let n = -1; n <= 13; n++) {
      let x = n * 148 - j * 79 + sin(0.08 * t) * 27
      let top = y - 40 - (1 + sin(n * 3.4 + j * 4)) * 72
      poly(
        [
          [x - 208, 810],
          [x + 37, top],
          [x + 275, 810],
        ],
        color(['#94c9e3', '#709cd1', '#4c7bad'][j], ['#34497b', '#233564', '#172850'][j]),
      )
      poly(
        [
          [x + 37, top],
          [x + 97, top + 99],
          [x + 67, top + 77],
          [x + 60, top + 105],
          [x + 32, top + 60],
          [x - 20, top + 100],
        ],
        color('#d5eff9', '#51659d'),
      )
    }
  }
  for (let j = 0; j < 10; j++) {
    let x = ((1800 + j * 623 + t * (6 + (j % 3) * 4)) % 1900) - 260,
      y = 110 + ((j * 191) % 510)
    g.globalAlpha = 0.59
    g.beginPath()
    for (let k = 0; k < 5; k++) {
      let u = x + 33 * k,
        v = 23 + 18 * sin(k * 0.91 + j)
      g.moveTo(u + v + 15, y - v * 0.4)
      g.arc(u, y - v * 0.4, v + 15, 0, pi * 2)
    }
    g.fillStyle = color('#ffffff', '#54669e')
    g.fill()
    g.globalAlpha = 1
  }
  for (let i = 0; i < 6; i++) {
    let x = 80 + i * 47 + ((t * 8) % 1280),
      y = 214 + sin(i * 2.7) * 28,
      dy = sin(i + t * 4) * 10
    poly(
      [
        [x - 13, y - dy],
        [x, y],
        [x + 13, y - dy],
        [x, y + 4],
      ],
      color('#475978', '#aaadc4'),
    )
  }
  let scale = 1.07 + 0.012 * sin(t * 0.59),
    cx = 720,
    cy = 521 + 7 * sin(0.75 * t),
    ang = 0.04 + angle,
    ca = cos(ang),
    sa = sin(ang),
    faces = [],
    pins = []
  function project([x, y, z]) {
    let zz = z * ca + x * sa
    return [cx + scale * (x * ca - z * sa), cy + scale * (zz * 0.221 - y * 0.975), zz * 0.975 + y * 0.221]
  }
  function face(a, c, fix = 0) {
    let ar = a.map(project)
    faces.push([ar.reduce((n, k) => n + k[2], 0) / ar.length + fix, ar.map((p) => [p[0], p[1]]), c])
  }
  function ring(x, y, z, r, n, off = 0, rz = r) {
    let a = []
    for (let i = 0; i < n; i++)
      a.push([x + r * sin((i * 2 * pi) / n + off), y, z + rz * cos((i * 2 * pi) / n + off)])
    return a
  }
  function join(a, b, pal, z = 0) {
    for (let i = 0; i < a.length; i++) {
      let k = (i + 1) % a.length
      face([a[i], a[k], b[k], b[i]], pal[i % pal.length], z)
    }
  }
  function block(x, y, z, dx, dy, dz, pal) {
    let a = [
        [-1, 1],
        [1, 1],
        [1, -1],
        [-1, -1],
      ].map(([u, v]) => [x + dx * u * 0.5, y, z + dz * v * 0.5]),
      b = a.map(([u, v, w]) => [u, v + dy, w])
    join(a, b, pal)
    face(b, pal[2], dz * 0.51)
  }
  let n = 20,
    top = ring(0, 0, 0, 430, n, 0, 212),
    edge = ring(0, -25, 0, 416, n, 0, 203),
    mid = ring(0, -100, 0, 303, n, 0.05, 166),
    low = ring(0, -171, 0, 173, n, 0, 96),
    end = ring(0, -237, 0, 36, n, 0, 22)
  mid.forEach((v, i) => (v[1] += 34 * sin(i * 13)))
  low.forEach((v, i) => (v[1] += 25 * sin(i * 18)))
  let rock = ['#74586b', '#553d62', '#966972', '#53446a', '#976e5f', '#443955'].map((c, i) =>
    color(c, ['#302242', '#1a1534', '#443664'][i % 3]),
  )
  join(top, edge, [color('#4fad75', '#27706c'), color('#7ec753', '#27846f')], -425)
  join(edge, mid, rock, -430)
  join(mid, low, rock.slice(1), -450)
  join(low, end, rock, -465)
  face(top, color('#a6d951', '#307373'), -278)
  for (let j = 0; j < 8; j++) {
    let x = -239 + j * 7.6,
      y = cy + 39,
      z = color('#5cddfc', '#3cc2f0')
    let u = cx + x * scale
    faces.push([
      -251,
      [
        [u, y + 2],
        [u + 9, y + 1],
        [u + 6, y + 188 + 52 * sin(j * 8 + t * 2)],
        [u - 3, y + 156 + 44 * sin(j + t * 3)],
      ],
      j % 3 ? z : color('#c1ffff', '#89cbfe'),
    ])
  }
  let walls = [
    color('#f5d5aa', '#8389be'),
    color('#c59480', '#46497b'),
    color('#fff4cb', '#acbadd'),
    color('#cca893', '#5b6596'),
  ]
  function trees(x, z, r) {
    let base = [
      color('#186861', '#184961'),
      color('#267f59', '#183d57'),
      color('#499959', '#19606e'),
      color('#8ab95d', '#29687b'),
    ]
    for (let j = 0; j < 3; j++) {
      let a = ring(x, 3 + j * r * 0.68, z, r * (1 - j * 0.17), 6),
        b = ring(x, r * (1.62 + j * 0.6), z, 0, 6)
      join(a, b, base, j * 4)
    }
  }
  for (let i = 0; i < 34; i++) {
    let a = (i * 2 * pi) / 34
    if ((cos(a) > 0.63 && Math.abs(sin(a)) < 0.49) || (Math.abs(sin(a)) < 0.73 && cos(a) > 0)) continue
    trees(382 * sin(a), 166 * cos(a), 17 + 11 * (1 + sin(i * 8)))
  }
  for (let i = -3; i <= 3; i++) {
    let x = i * 90,
      z = [35, -62, 35, -48, 35, -62, 35][i + 3],
      ht = [139, 228, 185, 282, 185, 228, 139][i + 3],
      r = i === 0 ? 60 : 43
    let pal = [walls[0], walls[1], walls[1], walls[3], walls[1], walls[1], walls[0], walls[2]]
    let a = ring(x, 0, z, r, 8, 0.393),
      b = ring(x, ht, z, r, 8, 0.393)
    join(a, b, pal)
    join(ring(x, ht - 12, z, r + 7, 8, 0.393), ring(x, ht, z, r + 7, 8, 0.393), [walls[3], walls[0]], 12)
    let roof = [
      ['#4e5eb0', '#3a316a', '#445d95', '#3f6fb9', '#345d95', '#496eae', '#4d72b4', '#78a8ce'],
      ['#ed6645', '#913457', '#bc3c4f', '#c7444f', '#ed7046', '#ed7e43', '#ff9962', '#ffac5b'],
    ][(i + 4) % 2].map((c, j) =>
      color(c, ['#663a87', '#372971', '#252359', '#5b4992', '#665b9b', '#934e9d', '#ae63ae', '#cf8dcc'][j]),
    )
    let tip = ht + r * 1.52
    join(ring(x, ht, z, r + 14, 8, 0.393), ring(x, tip, z, 0, 8), roof, 36)
    for (let k = 0; k < (i === 0 ? 3 : 2); k++)
      for (let u of [-1, 0, 1]) {
        let px = x + u * r * 0.56,
          pz = z + (u === 0 ? r * 0.935 : r * 0.66),
          py = ht - 48 - k * 48
        let wht = color('#624e60', fail ? '#181931' : '#ffe472')
        face(
          [
            [px - 6, py, pz],
            [px + 6, py, pz],
            [px + 6, py + 17, pz],
            [px, py + 24, pz],
            [px - 6, py + 17, pz],
          ],
          wht,
          18,
        )
      }
    block(x, tip - 5, z, 2.5, 36, 3, walls)
    face(
      [
        [x, tip + 31, z],
        [x + 23, tip + 27 + 4 * sin(t * 4 + i), z],
        [x + 39, tip + 23 + 7 * cos(t * 3 + i), z],
        [x, tip + 12, z],
      ],
      color('#ffe245', '#ffab35'),
      32,
    )
    pins.push(project([x, tip + 38, z]))
  }
  for (let i = -12; i <= 12; i++) block(i * 21, 0, 99, 21, 85, 33, walls)
  for (let i = -12; i <= 12; i++) block(i * 21, 85, 101, 14, 17, 34, walls)
  for (let i = -9; i <= 9; i++) {
    if (Math.abs(i) < 2) continue
    face(
      [
        [i * 26 - 4, 25, 119],
        [i * 26 + 4, 25, 119],
        [i * 26 + 4, 47, 119],
        [i * 26 - 4, 47, 119],
      ],
      color('#835950', '#ffda76'),
      12,
    )
  }
  block(0, 0, 128, 102, 121, 40, walls)
  for (let i = -2; i <= 2; i++) block(i * 21, 121, 130, 13, 18, 37, walls)
  face(
    [
      [-33, 0, 152],
      [33, 0, 152],
      [33, 50, 152],
      [21, 71, 152],
      [0, 79, 152],
      [-21, 71, 152],
      [-33, 50, 152],
    ],
    color('#612f38', '#352844'),
    33,
  )
  for (let i = 0; i < 9; i++)
    block(0, 2 - i * 1.4, 151 + i * 11, 67 + i * 3, 3, 12, [
      walls[3],
      walls[0],
      color('#cd9160', '#c29888'),
    ])
  faces.sort((a, b) => a[0] - b[0])
  for (let q of faces) poly(q[1], q[2])
  if (fail) fill('rgba(2,5,15,' + 0.89 * dark + ')', 0, 0, 1440, 810)
  for (let i = 0; i < count; i++) {
    let [x, y] = pins[i]
    y = Math.max(48, y - 34)
    circle(x, y, 27, '#161b2b')
    circle(x, y, 23, '#ffde61')
    g.font = 'bold 31px Arial'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillStyle = '#141624'
    g.fillText(i + 1, x, y)
  }
  g.restore()
}
if (typeof module !== 'undefined') module.exports = castle
