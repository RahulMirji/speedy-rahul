const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const install = require('../scripts/vignette-guard.cjs');
const helper = fs.readFileSync(path.join(__dirname, '../assets/starter/vignette.js'), 'utf8');
global.rahulVignette = vm.runInNewContext(helper + '\nrahulVignette');
const ctx = {
  canvas: {width:1080,height:1920}, save(){}, restore(){}, setTransform(){}, fillRect(){},
  createLinearGradient(){return {addColorStop(){}}}
};
let visible=true;
global.document = {querySelectorAll:()=>visible?[{getBoundingClientRect:()=>ctx.canvas}]:[]};
global.getComputedStyle = ()=>({visibility:'visible',opacity:'1',backgroundImage:'linear-gradient(a,b),linear-gradient(c,d)'});
global.window = {seekFrame:f=>{
  if(f===0)rahulVignette.paint(ctx,'stage');
  if(f===1)rahulVignette.html(false);
  if(f===2){rahulVignette.paint(ctx,'stage');rahulVignette.html('ui')}
  if(f===3)rahulVignette.paint(ctx,[.55,.46]);
  if(f===4)rahulVignette.html('ui');
  if(f===5){rahulVignette.paint(ctx,'table');rahulVignette.html(false)}
}};
(async()=>{
  install(); install();
  await window.seekFrame(0);
  await assert.rejects(window.seekFrame(1),/found 0/);
  await assert.rejects(window.seekFrame(2),/found 2/);
  await assert.rejects(window.seekFrame(3),/weaker/);
  await window.seekFrame(4);
  visible=false;
  await assert.rejects(window.seekFrame(4),/visible vignette/);
  await window.seekFrame(5);
  assert.deepEqual(window.vignetteGuard, {frames:3,presets:{stage:1,ui:1,table:1}});
})().catch(e=>{console.error(e);process.exitCode=1});
