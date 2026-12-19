const {test} = require('node:test')
const assert = require('node:assert/strict')
const {paint} = require('../kits/youtube-kit/assets/youtube-overlays.js')

function capture(options) {
  const fills = [], text = []
  const ctx = {
    save(){}, restore(){}, beginPath(){}, arc(){}, fill(){}, stroke(){}, strokeRect(){},
    measureText(word){ return {width:word.length*24} },
    fillRect(x,y,w,h){ fills.push([this.fillStyle,x,y,w,h]) },
    fillText(word,x,y){ text.push([word,x,y]) }
  }
  paint(ctx, options)
  return {fills, text}
}

const words='And you can keep asking it to'.split(' ').map((word,start)=>({word,start,end:start+1}))
test('only the active word gets a fill and the handle stays plain',()=>{
  const {fills,text}=capture({lines:[words], time:4.5})
  assert.deepEqual(text[0],['rahul_mirji.ai',1855,61])
  assert.equal(fills.length,1)
  const [,x,y]=text.find(([word])=>word==='asking')
  assert.deepEqual(fills[0],['#195cd8',x-8,y-30,6*24+16,60])
  assert.equal(y,952)
  assert.equal(capture({lines:[words],time:8}).fills.length,0)
  assert.equal(capture({time:3}).fills.length,0)
})
test('two lines wrap upward and Subscribe can hide the handle',()=>{
  const {text,fills}=capture({lines:[words.slice(0,4),words.slice(4)],time:4,hideHandle:true,light:true})
  assert.equal(text[0][0],'And')
  assert.deepEqual(text.map(w=>w[2]),[880,880,880,880,952,952,952])
  assert.equal(fills.length,1)
  assert.throws(()=>capture({lines:[words,words,words],time:0}), /two caption lines/)
})
