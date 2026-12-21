// Puppeteer serializes this function into the page, after the renderer is ready.
module.exports = function installVignetteGuard() {
  if (window.vignetteGuard) return;
  if (typeof rahulVignette === 'undefined' || typeof window.seekFrame !== 'function') {
    throw Error('Load vignette.js and the Reel renderer before installing the vignette check.');
  }
  const summary = {frames: 0, presets: {}};
  let active = null;
  function record(preset, method) {
    if (!active || preset === false) return;
    if (Array.isArray(preset) && (preset[0] < .16 || preset[1] < .50)) {
      throw Error('Frame '+active.frame+' has a weaker vignette than the UI preset.');
    }
    active.passes.push({preset: String(preset ?? 'footage'), method});
  }
  const paint = rahulVignette.paint, html = rahulVignette.html;
  rahulVignette.paint = function(ctx, preset) {
    const result = paint(ctx, preset);
    if (ctx.canvas.width === 1080 && ctx.canvas.height === 1920) record(preset, 'canvas');
    return result;
  };
  rahulVignette.html = function(preset) {
    const result = html(preset);
    if (result) record(preset, 'html');
    return result;
  };
  const seek = window.seekFrame;
  window.seekFrame = async function(frame) {
    active = {frame, passes: []};
    try {
      const result = await seek.call(this, frame);
      const passes = active.passes;
      if (passes.length !== 1) throw Error('Frame '+frame+': expected one top and bottom vignette, found '+passes.length);
      const {preset, method} = passes[0];
      if (method === 'html') {
        const overlays = document.querySelectorAll('.reel-vignette');
        if (overlays.length !== 1) throw Error('Frame '+frame+': expected one visible vignette element');
        const style = getComputedStyle(overlays[0]), rect = overlays[0].getBoundingClientRect();
        if (style.visibility !== 'visible' || +style.opacity !== 1 || rect.width < 1080 || rect.height < 1920 ||
            (style.backgroundImage.match(/linear-gradient/g)||[]).length < 2)
          throw Error('Frame '+frame+': incomplete vignette overlay');
      }
      summary.frames++;
      summary.presets[preset] = (summary.presets[preset] || 0) + 1;
      return result;
    } finally { active = null; }
  };
  window.vignetteGuard = summary;
};
