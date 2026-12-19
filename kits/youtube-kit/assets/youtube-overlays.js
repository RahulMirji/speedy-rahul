// Paint over a finished 1920 x 1080 scene after its optional full-frame vignette.
// Pass one or two arrays of timed words: { word, start, end } in seconds.
// The full line and channel handle never get a painted background.
(function (root) {
  function paint(ctx, {lines = [], time, hideHandle = false, hero = false,
                       light = false, font = 'Jakarta, Arial, sans-serif'}) {
    if (!Number.isFinite(time) || lines.length > 2) {
      throw Error('Use a finite timestamp and at most two caption lines.')
    }
    ctx.save()
    try {
      ctx.textBaseline = 'middle'
      ctx.shadowColor = light ? 'rgba(255,255,255,0.55)' : 'rgba(4,12,24,0.65)'
      ctx.shadowOffsetY = 2
      ctx.shadowBlur = 4
      if (!hideHandle) {
        ctx.font = '800 31px ' + font
        ctx.textAlign = 'right'
        ctx.fillStyle = light ? '#101624' : '#f7f9ff'
        ctx.fillText('rahul_mirji.ai', 1855, 61)
      }
      ctx.textAlign = 'left'
      const size = hero ? 54 : 50
      ctx.font = '800 ' + size + 'px ' + font
      const gap = 20
      lines.forEach((words, row) => {
        const y = 952 - 72 * (lines.length - 1 - row)
        const widths = words.map(w => ctx.measureText(w.word).width)
        const width = widths.reduce((sum, w) => sum + w, 0) + gap * (words.length - 1)
        if (width > 1252) throw Error('Split this caption at a spoken boundary.')
        let x = 960 - width / 2
        words.forEach(({word, start, end}, i) => {
          const active = start <= time && time < end
          if (active) {
            ctx.save()
            ctx.shadowColor = 'transparent'
            const left = x - 8, right = x + widths[i] + 8, h = size + 10
            ctx.fillStyle = '#195cd8'
            ctx.fillRect(left, y - h/2, right - left, h)
            ctx.strokeStyle = '#438cff'
            ctx.lineWidth = 2
            ctx.strokeRect(left, y - h/2, right - left, h)
            for (const [cx,cy] of [[left,y-h/2],[right,y+h/2]]) {
              ctx.fillStyle = '#318bff'
              ctx.strokeStyle = '#fff'
              ctx.beginPath()
              ctx.arc(cx,cy,6,0,2*Math.PI)
              ctx.fill()
              ctx.stroke()
            }
            ctx.restore()
          }
          ctx.fillStyle = active ? '#fff' : light ? '#192235' : '#d4d9e4'
          ctx.fillText(word, x, y)
          x += widths[i] + gap
        })
      })
    } finally {
      ctx.restore()
    }
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = {paint}
  else root.YouTubeOverlays = {paint}
})(globalThis)
