// Adapted from Rahul's Glimmer vs Qwen edit. Draw on a 1920 x 1080 Canvas 2D context.
// Pass a canvas factory for the cached grain layer. All clocks are in seconds.
function comparison(g, createCanvas) {
  const W = 1920,
    H = 1080,
    A = {},
    reports = new Set()
  let T = 0,
    t = 0,
    p = 0
  const white = '#fbfcff',
    ink = '#12141c',
    gray = '#aab2c6',
    red = '#ff746c'
  const G = '#91aaff',
    Q = '#c299ff',
    Y = '#ffdf66',
    M = '#7ee9c5',
    dim = '#92a3a8',
    rule = '#415053'
  const unit = (x) => Math.max(0, Math.min(x, 1)),
    sm = (x) => ((x = unit(x)), x * x * (3 - 2 * x)),
    ease = (x) => 1 - (1 - unit(x)) ** 3,
    phase = (at, d = 0.4) => sm((t - at) / d),
    beat = (at = 0, d = 0.45) => ease((t - at) / d),
    mix = (a, b, u) => a + (b - a) * u
  function save(fn) {
    g.save()
    fn()
    g.restore()
  }
  function at(x, y, k, fn, r = 0) {
    if (!k) return
    save(() => {
      g.translate(x, y)
      g.scale(k, k)
      if (r) g.rotate(r)
      fn()
    })
  }
  function alpha(k, fn) {
    if (k <= 0) return
    save(() => {
      g.globalAlpha *= unit(k)
      fn()
    })
  }
  function rect(x, y, w, h, col, r = 0, border = null, lw = 2) {
    g.beginPath()
    if (r) g.roundRect(x, y, w, h, Math.min(h / 2, w / 2, r))
    else g.rect(x, y, w, h)
    if (col) {
      g.fillStyle = col
      g.fill()
    }
    if (border) {
      g.strokeStyle = border
      g.lineWidth = lw
      g.stroke()
    }
  }
  function dot(x, y, r, col) {
    if (r < 0) return
    g.beginPath()
    g.arc(x, y, r, 0, 2 * Math.PI)
    g.fillStyle = col
    g.fill()
  }
  function line(x, y, a, b, col, w = 3) {
    g.beginPath()
    g.strokeStyle = col
    g.lineCap = 'round'
    g.lineWidth = w
    g.moveTo(x, y)
    g.lineTo(a, b)
    g.stroke()
  }
  function font(s, f = 'Display') {
    g.font =
      (f === 'Code' ? 400 : f === 'Body' || f === 'Mono' ? 700 : 800) + ' ' + s + 'px ' + f + ', Arial'
    g.textBaseline = 'middle'
  }
  function tx(v, x, y, size = 50, color = white, align = 'center', f = 'Display', mw = 1800) {
    font(size, f)
    g.textAlign = align
    g.fillStyle = color
    let w = g.measureText(String(v)).width
    if (w > mw * 1.2) reports.add(v + ' ' + w.toFixed() + '/' + mw)
    g.fillText(String(v), x, y, mw)
    return Math.min(w, mw)
  }
  const label = (v, x, y, size = 32, color = gray, a = 'center', w = 1680) =>
    tx(v, x, y, size, color, a, 'Mono', w)
  function title(s, x, y, sz, co = white, align = 'center', mw = 1640) {
    tx(s, x, y, sz, co, align, 'Display', mw)
  }
  function clip(x, y, w, h, r, fn) {
    save(() => {
      rect(x, y, w, h, null, r)
      g.clip()
      fn()
    })
  }
  function board() {
    if (!A.board) {
      let z = createCanvas(W, H),
        a = z.getContext('2d'),
        v = a.createRadialGradient(884, 463, 100, 885, 470, 1190)
      v.addColorStop(0, '#202b2e')
      v.addColorStop(1, '#101416')
      a.fillStyle = v
      a.fillRect(0, 0, W, H)
      let seed = 12345
      let pixels = a.getImageData(0, 0, W, H),
        d = pixels.data
      for (let j = 0; j < d.length; j += 4) {
        let h = ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296) * 5 - 2.5
        d[j] += h
        d[j + 1] += h
        d[j + 2] += h
      }
      a.putImageData(pixels, 0, 0)
      a.fillStyle = '#9fb9be14'
      for (let x = 0; x < W; x += 36) for (let y = 0; y < H; y += 36) a.fillRect(x, y, 1.8, 1.8)
      A.board = z
    }
    g.drawImage(A.board, 0, 0)
  }
  function sample(k, x, y, s, col = white, a = 'center', w = 1700) {
    tx(k, x, y, s, col, a, 'Code', w)
  }
  function hd(v, col = white) {
    title(v, 960, 187, 73, col, 'center', 1730)
  }
  // Retired on 23 Dec 2026: no source line or other micro text in the frame. Sources go in the description.
  function foot(str) {}
  function seal(v, x, y, n = 0, col = Y, z = 39, rot = -0.061) {
    let a = beat(n, 0.28)
    if (!a) return
    alpha(a * 2, () =>
      at(
        x,
        y,
        1 + 0.3 * (1 - a),
        () => {
          font(z, 'Mono')
          let w = g.measureText(v).width + 48
          rect(-w / 2, -z * 0.86, w, z * 1.72, '#192124', 3, col, 3)
          label(v, 0, 0, z, col)
        },
        rot,
      ),
    )
  }
  function under(x, y, w, k, u = 1, c = Y) {
    line(x - w * 0.5, y, x + w * (u - 0.5), y + 2, c, k)
  }
  function track(x, y, w, h, v, col) {
    rect(x, y, w, h, '#12191c', 3, rule, 2)
    if (v <= 0.003) return
    let b = w * unit(v)
    clip(x, y, b, h, 2, () => {
      rect(x, y, b, h, col + '47')
      g.beginPath()
      for (let j = -h - 20; j < b + h; j += 12) {
        let off = (T * 14) % 12
        g.moveTo(x + j + off, y + h)
        g.lineTo(x + j + off + h, y)
      }
      g.strokeStyle = col + '9b'
      g.lineWidth = 3
      g.stroke()
    })
    rect(x, y, b, h, null, 2, col, 2)
  }
  function check(x, y, u = 1, c = M, k = 1) {
    at(x, y, k, () => {
      if (!u) return
      line(-29, -2, -29 + 21 * unit(u * 2), -2 + 21 * unit(u * 2), c, 7)
      if (u > 0.5) line(-8, 19, -8 + 41 * (u * 2 - 1), 19 - 47 * (u * 2 - 1), c, 7)
    })
  }
  function cross(x, y, c = red, k = 1) {
    at(x, y, k, () => {
      line(-20, 20, 20, -20, c, 7)
      line(-20, -20, 20, 20, c, 7)
    })
  }
  function ring(x, y, r, c = rule, w = 3, f = 1, a = -Math.PI / 2) {
    g.beginPath()
    g.arc(x, y, r, a, a + 2 * Math.PI * unit(f))
    g.lineWidth = w
    g.strokeStyle = c
    g.stroke()
  }
  function gpu(x, y, k = 1) {
    at(x, y, k, () => {
      rect(-245, -104, 480, 211, '#151a1d', 15, '#a7b5bb', 4)
      rect(-228, -88, 449, 179, null, 9, rule)
      for (let j = 0; j < 12; j++) line(-196 + j * 12, 108, -196 + j * 12, 120, Y, 7)
      for (let j = 0; j < 5; j++) line(128 + j * 9, 108, 128 + j * 9, 113, gray, 4)
      for (let u of [-118, 116]) {
        ring(u, 0, 76, gray, 3)
        for (let j = 0; j < 12; j++)
          at(
            u,
            0,
            1,
            () => {
              g.beginPath()
              g.moveTo(15, 0)
              g.quadraticCurveTo(45, 34, 69, 5)
              g.lineTo(63, -15)
              g.quadraticCurveTo(46, 11, 16, -6)
              g.strokeStyle = '#a7bdc9'
              g.lineWidth = 2
              g.stroke()
            },
            (j * Math.PI) / 6 + T * 1.76,
          )
        dot(u, 0, 19, gray)
        dot(u, 0, 9, rule)
      }
      line(-255, -120, -255, 130, gray, 5)
      line(-292, -120, -255, -120, gray, 5)
    })
  }
  function tower(q, x, y, k = 1, h = 300, lit = 1, active = 16) {
    let col = q ? Q : G
    at(x, y, k, () => {
      let w = 252,
        d = 25
      rect(-w / 2 + d, -h - d, w, h, null, 4, col, 2)
      for (let j of [-w / 2, w / 2]) for (let n of [0, -h]) line(j, n, j + d, n - d, col, 2)
      rect(-w / 2, -h, w, h, '#19232a', 3, col, 3)
      for (let j = 0; j < 16; j++) {
        let y1 = -h + ((j + 0.6) * h) / 16,
          hot = (j + Math.floor(T * 2)) % 16 < active
        let lt = hot ? lit : 0
        rect(-118, y1 - 5, 236, 10, lt > 0.5 ? col + 'bb' : col + '23')
        for (let k = 0; k < 11; k++) rect(-117 + 22 * k, y1 - 5, 2, 10, '#202832')
      }
      let yy = -h * ((T * 0.57) % 1)
      line(-125, yy, 125, yy, white, 2)
    })
  }
  function arrowLine(ax, ay, bx, by, u = 1, col = gray) {
    if (!u) return
    let x = mix(ax, bx, u),
      y = mix(ay, by, u)
    line(ax, ay, x, y, col, 3)
    at(
      x,
      y,
      1,
      () => {
        line(-18, -11, 0, 0, col, 3)
        line(-18, 11, 0, 0, col, 3)
      },
      Math.atan2(by - ay, bx - ax),
    )
  }
  // Mark rectangles use the source's logical pixel grid, before the animated crop.
  function proof(im, x, y, w, h, cx, cy, crop, marks = [], zoom = 0.08, vw = im.width) {
    let sc = (w / crop) * (1 + zoom * sm(p)),
      r = im.width / vw
    let ww = im.width / r,
      hh = im.height / r,
      sx = Math.min(0, Math.max(w - ww * sc, w / 2 - cx * sc)),
      sy = Math.min(0, Math.max(h - hh * sc, h / 2 - cy * sc))
    rect(x - 6, y - 6, w + 12, h + 12, '#c1cfe1', 12)
    clip(x, y, w, h, 7, () => {
      g.translate(x + sx, y + sy)
      g.scale(sc, sc)
      g.drawImage(im, 0, 0, ww, hh)
      for (let [at, xx, yy, ww, hh] of marks) {
        let a = beat(at, 0.54)
        if (!a) continue
        save(() => {
          g.globalCompositeOperation = 'multiply'
          rect(xx - 2, yy - 1, (ww + 4) * a, hh + 2, '#ffe243c7', 1)
        })
      }
    })
  }
  function chart(head, rows, scale, unit1, src, prec = 1) {
    hd(head)
    let x = 539,
      y = 350,
      h = rows.length === 2 ? 197 : 143,
      w = 1045
    for (let j = 0; j <= 4; j++) {
      let xx = x + (j * w) / 4
      line(xx, 301, xx, y + rows.length * h - 27, rule, 1.9)
      sample(((scale * j) / 4).toFixed(scale % 4 === 0 ? 0 : 1), xx, 272, 26, dim)
    }
    for (let [j, [n, val, tm, col, ico]] of rows.entries()) {
      let yy = y + j * h,
        a = phase(tm, 0.98)
      sample(n, x - 37, yy + 42, 41, col, 'right', 384)
      track(x, yy, w, 83, (a * val) / scale, col)
      if (a > 0.24)
        title(val.toFixed(prec) + unit1, x + 25 + (a * w * val) / scale, yy + 42, 55, col, 'left', 238)
      if (ico) g.drawImage(ico, 71.5, yy + 3.5, 77, 77)
    }
    foot(src)
  }
  function race(y, n, col, v, secs, tag) {
    let x = 466,
      w = 1095
    sample(n, 400, y, 39, col, 'right', 330)
    line(x, y, x + w, y, rule, 4)
    let xx = x + w * unit(v)
    track(x, y - 19, w, 38, v, col)
    dot(xx, y, 18, white)
    if (tag) sample(tag, x, y - 56, 31, white, 'left')
    if (secs) title(secs, 1726, y, 55, col)
    for (let j = 0; j < 4; j++)
      for (let l = 0; l < 4; l++) rect(x + w + j * 12, y - 75 + l * 12, 12, 12, (l + j) % 2 ? white : ink)
    line(x + w, y - 79, x + w, y + 35, white, 3)
  }

  function begin(time, start, duration) {
    if (![time, start, duration].every(Number.isFinite) || duration <= 0)
      throw Error('Expected seconds and a positive shot duration')
    T = time
    t = time - start
    p = unit(t / duration)
    board()
  }
  return {
    begin,
    hd,
    foot,
    track,
    chart,
    race,
    seal,
    tower,
    gpu,
    proof,
    check,
    cross,
    ring,
    arrowLine,
    under,
    sample,
    colors: { left: G, right: Q, focus: Y, pass: M, fail: red },
    reports,
  }
}
if (typeof module !== 'undefined') module.exports = comparison
