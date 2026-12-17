// The Queen of Clubs, episode 52. Both renderers use the same two passes.
// Load this classic script once before core.js or a custom Canvas renderer.
const rahulVignette = (() => {
  const presets = {
    footage: [.23, .87],
    reveal: [.35, .78],
    stage: [.77, .57],
    table: [.67, .84],
    prediction: [.88, .87],
    waveform: [.57, .79],
    callback: [.75, .70],
    ui: [.16, .50]
  };
  const wash = [[0, '#090d19ce'], [.5, '#0c101bbb'], [1, '#090c1900']];
  function edges(preset = 'footage') {
    const pair = Array.isArray(preset) ? preset : Object.hasOwn(presets, preset) && presets[preset];
    if (!pair || pair.length !== 2 || !pair.every(v => Number.isFinite(v) && v >= 0 && v <= 1)) {
      throw Error('Use a vignette preset or [top, bottom] opacities between 0 and 1.');
    }
    const [top, bottom] = pair;
    return [[0, top], [.15, .81 * top], [.315, 0], [.75, 0], [1, bottom]]
      .map(([y, a]) => [y, 'rgba(3,9,22,' + a + ')']);
  }
  const gradient = stops => 'linear-gradient(to bottom,' +
    stops.map(([y, color]) => color + ' ' + (100 * y) + '%').join(',') + ')';
  function html(preset) {
    if (preset === false) return '';
    const background = gradient(wash) + ' top / 100% 535px no-repeat,' + gradient(edges(preset));
    return '<div aria-hidden="true" class="reel-vignette" style="background:' + background + '"></div>';
  }
  // Call after the scene, before text, credits and the invitation.
  function paint(ctx, preset = 'footage') {
    if (preset === false) return;
    const stops = edges(preset);
    const {width, height} = ctx.canvas;
    ctx.save();
    ctx.setTransform(width / 1080, 0, 0, height / 1920, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.filter = 'none';
    ctx.shadowColor = 'transparent';
    for (const [h, ramp] of [[1920, stops], [535, wash]]) {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      for (const [y, color] of ramp) g.addColorStop(y, color);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1080, h);
    }
    ctx.restore();
  }
  return {html, paint};
})();
