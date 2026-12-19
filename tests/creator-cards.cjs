// Offline timing and layout checks. No creator photo or browser required.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const window = {};
vm.runInNewContext(fs.readFileSync(require.resolve('../assets/starter/creator-cards.js'), 'utf8'),
  {window, Path2D: class {}});
const {paint, count} = window.CreatorCards;
const portrait = {naturalWidth: 800, naturalHeight: 1000};

function frame(kind, t) {
  const rects = [], labels = [], images = [], arcs = [];
  const c = {
    globalAlpha: 1, save(){}, restore(){}, beginPath(){}, clip(){}, translate(){},
    rotate(){}, scale(){}, fill(){}, stroke(){}, measureText(){return {width: 20}},
    roundRect(x,y,w,h){rects.push({x,y,w,h,color:this.fillStyle})},
    fillText(text,x,y){labels.push({text,x,y,color:this.fillStyle})},
    drawImage(...args){images.push(args)}, arc(x,y){arcs.push({x,y})}
  };
  const shown = paint(c, kind, t, portrait);
  return {shown, rects, labels, images, arcs};
}

test('Reels use the portrait, a compact sheet and blue Follow through the tap', () => {
  for (const f of [-8, 0, 2, 3, 15, 40]) {
    const {rects,labels,images,arcs} = frame('instagram', f/30);
    const [sheet,message,button] = rects;
    assert.equal(images[0][0], portrait);
    assert.equal(sheet.h, 414);
    assert.equal(sheet.h - message.y - message.h, 31);
    assert.equal(message.y - labels.find(l=>l.text.includes('Bengaluru')).y, 42);
    assert.equal(button.color, f < 3 ? '#1876fa' : '#edf0f4');
    assert.equal(labels.at(-1).text, f < 3 ? 'Follow' : '✓  Following');
    assert.ok(!labels.some(l=>/goal/i.test(l.text)));
    if (f === 0) assert.ok(arcs.at(-1).y > message.y && arcs.at(-1).y < message.y+message.h);
  }
  assert.equal(count(-6/30),15);
  assert.equal(count(38/30),99);
  assert.equal(count(39/30),100);
  assert.equal(frame('instagram',2).shown,false);
});

test('YouTube keeps the existing red Subscribe and instant confirmation', () => {
  const before = frame('youtube',-0.1);
  assert.equal(before.rects[0].h,140);
  assert.equal(before.rects[1].color,'#f62f2c');
  assert.equal(before.labels.at(-1).text,'Subscribe');
  assert.equal(frame('youtube',0).labels.at(-1).text,'Subscribed');
});
