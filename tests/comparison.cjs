const {test} = require('node:test')
const assert = require('node:assert/strict')
const comparison = require('../kits/youtube-kit/assets/comparison.js')
const castle = require('../kits/youtube-kit/assets/seven-towers.js')
const {createCanvas} = require('@napi-rs/canvas')

test('comparison shots seek cleanly and preserve a stable board', () => {
  const canvas = createCanvas(1920, 1080)
  const ctx = canvas.getContext('2d')
  const board = comparison(ctx, createCanvas)
  const {left, right} = board.colors
  const image = createCanvas(512, 320)
  const page = image.getContext('2d')
  page.fillStyle = '#ffffff'
  page.fillRect(0, 0, 512, 320)
  function proof(time) {
    board.begin(time, 4, 4)
    board.proof(image, 400, 240, 1024, 640, 256, 160, 512, [[1, 210, 120, 100, 80]])
    return ctx.getImageData(912, 560, 1, 1).data[2]
  }
  assert.equal(proof(4), 255)
  assert.ok(proof(6) < 180)
  assert.equal(proof(4), 255)
  function render(time) {
    board.begin(time, 4, 4)
    board.hd('Compare both runs')
    board.gpu(316, 512, 0.5)
    board.tower(false, 750, 600)
    board.tower(true, 1180, 600, 1, 300, 1, 2)
    board.seal('Test', 1610, 410)
    board.foot('Illustrative test')
    return canvas.toBuffer('image/png')
  }
  const first = render(5)
  assert.ok(!first.equals(render(6)))
  assert.ok(first.equals(render(5)))
  board.begin(6, 4, 4)
  board.chart('Example', [['One', 26, 0.1, left], ['Two', 19, 0.5, right]], 40, '%', 'Example')
  board.race(440, 'One', left, 0.7, '5s', 'Example')
  board.check(180, 200)
  board.cross(300, 200)
  board.arrowLine(0, 0, 100, 100)
  assert.equal(board.reports.size, 0)
})

test('castle has distinct day, night and failed states and restores the canvas', () => {
  const canvas = createCanvas(640, 360)
  const ctx = canvas.getContext('2d')
  const render = (night, fail, count) => {
    castle(ctx, 640, 360, 12, night, fail, 0.03, count)
    assert.equal(ctx.getTransform().a, 1)
    return canvas.toBuffer('image/png')
  }
  const day = render(0, 0, 0)
  const night = render(1, 0, 0)
  assert.ok(!day.equals(night))
  assert.ok(!night.equals(render(1, 1, 0)))
  assert.ok(!day.equals(render(0, 0, 7)))
})
