/* Live cannonball range model for _writing/underestimations-in-mauritius.md.
   Same model and step size as the Python in the post.
   Drag curve: values for a 148 mm ball from A.R. Collins, arc.id.au/CannonballDrag.html */
(function () {
  var root = document.getElementById('cannon-model');
  if (!root) return;

  var M = 11.7, D = 0.148, G = 9.81, SOUND = 340, DT = 0.01, A = Math.PI * D * D / 4;
  var MACH = [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2, 1.5];
  var CD = [0.10, 0.12, 0.15, 0.21, 0.29, 0.41, 0.57, 0.72, 0.82, 0.89, 0.94, 1.00];

  function cd(v) {
    var m = v / SOUND, n = MACH.length;
    if (m <= MACH[0]) return CD[0];
    if (m >= MACH[n - 1]) return CD[n - 1];
    var i = 0;
    while (MACH[i + 1] <= m) i++;
    return CD[i] + (CD[i + 1] - CD[i]) * (m - MACH[i]) / (MACH[i + 1] - MACH[i]);
  }

  // each point is [x, y, speed, time]
  function withAir(v0, th) {
    var x = 0, y = 0, t = 0, vx = v0 * Math.cos(th), vy = v0 * Math.sin(th), v = v0, pts = [[0, 0, v0, 0]];
    while (y >= 0) {
      v = Math.hypot(vx, vy);
      var k = 1.18 * Math.exp(-y / 9650) * cd(v) * A / (2 * M);
      vx += -k * v * vx * DT;
      vy += (-G - k * v * vy) * DT;
      x += vx * DT; y += vy * DT; t += DT;
      pts.push([x, Math.max(y, 0), Math.hypot(vx, vy), t]);
    }
    return pts;
  }
  function noAir(v0, th) {
    var vx = v0 * Math.cos(th), vy = v0 * Math.sin(th), T = 2 * vy / G, pts = [];
    for (var i = 0; i <= 400; i++) {
      var t = T * i / 400;
      pts.push([vx * t, Math.max(vy * t - G * t * t / 2, 0), Math.hypot(vx, vy - G * t), t]);
    }
    return pts;
  }

  root.innerHTML =
    '<style>' +
    '#cannon-model{border:1px solid var(--border-strong);border-radius:var(--radius);padding:1rem;margin:1.5rem 0;font-family:var(--font-sans);font-size:.9rem;color:var(--text-primary)}' +
    '#cannon-model .cm-controls{display:flex;flex-wrap:wrap;gap:.75rem 1.5rem;align-items:end}' +
    '#cannon-model .cm-slider{flex:1 1 180px;display:block}' +
    '#cannon-model .cm-slider span{display:flex;justify-content:space-between}' +
    '#cannon-model input[type=range]{width:100%;accent-color:var(--sea);margin:.4rem 0 0;height:24px}' +
    '#cannon-model .cm-drag{display:flex;align-items:center;gap:.5rem;min-height:32px;cursor:pointer}' +
    '#cannon-model .cm-drag input{width:20px;height:20px;accent-color:var(--sea);margin:0}' +
    '#cannon-model svg{display:block;width:100%;height:auto;margin:.75rem 0 .25rem;touch-action:pan-y}' +
    '#cannon-model svg text{font-family:var(--font-sans);fill:var(--text-secondary)}' +
    '#cannon-model .cm-out{display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:.5rem;margin:.5rem 0 0}' +
    '#cannon-model .cm-out span{display:block;color:var(--text-secondary);font-size:.8rem}' +
    '#cannon-model .cm-out b{font-size:1.15rem;font-weight:600}' +
    '#cannon-model .cm-note{margin:.6rem 0 0;color:var(--text-secondary);font-size:.8rem;min-height:2.6em}' +
    '</style>' +
    '<div class="cm-controls">' +
    '<label class="cm-slider"><span>Muzzle velocity <b data-o="v"></b></span><input data-i="v" type="range" min="50" max="550" step="10" value="450"></label>' +
    '<label class="cm-slider"><span>Angle <b data-o="a"></b></span><input data-i="a" type="range" min="1" max="85" step="1" value="25"></label>' +
    '<label class="cm-drag"><input data-i="d" type="checkbox" checked> Drag</label>' +
    '</div><div data-o="plot"></div>' +
    '<div class="cm-out" aria-live="polite">' +
    '<div><span>Range</span><b data-o="R"></b></div><div><span>Highest point</span><b data-o="H"></b></div>' +
    '<div><span>Time in flight</span><b data-o="T"></b></div><div><span>Landing speed</span><b data-o="L"></b></div></div>' +
    '<p class="cm-note" data-o="note"></p>';

  function inp(k) { return root.querySelector('[data-i="' + k + '"]'); }
  function out(k) { return root.querySelector('[data-o="' + k + '"]'); }
  function dist(m) { return m >= 1000 ? (m / 1000).toFixed(1) + ' km' : (m < 10 ? m.toFixed(1) : Math.round(m)) + ' m'; }
  function step(max, n) {
    var raw = max / n, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p;
    return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p;
  }

  var pts, sx, sy, hint;

  function draw() {
    var v0 = +inp('v').value, a = +inp('a').value, drag = inp('d').checked, th = a * Math.PI / 180;
    var vac = noAir(v0, th), Rv = vac[vac.length - 1][0], Hv = Math.pow(v0 * Math.sin(th), 2) / (2 * G);
    pts = drag ? withAir(v0, th) : vac;
    out('v').textContent = v0 + ' m/s';
    out('a').textContent = a + '°';

    // same scale on both axes, set by the no-air path so it holds still when drag is switched
    var w = Math.max(300, Math.min(root.clientWidth - 34, 900)), narrow = w < 480;
    var L = 46, right = 24, top = 14, B = 26, plotW = w - L - right, plotH = narrow ? 170 : 250;
    var S = Math.min(plotW / Rv, plotH / Hv), y0 = top + plotH;
    sx = function (x) { return L + x * S; };
    sy = function (y) { return y0 - y * S; };
    function path(p) {
      var n = Math.max(1, Math.floor(p.length / 300)), s = '';
      p.forEach(function (q, i) { if (i % n === 0 || i === p.length - 1) s += (s ? 'L' : 'M') + sx(q[0]).toFixed(1) + ',' + sy(q[1]).toFixed(1); });
      return s;
    }
    var xs = plotW / S, st = step(xs, narrow ? 4 : 7), km = xs >= 2000, g = '';
    function lab(q) { return km ? +(q / 1000).toFixed(1) : +q.toFixed(1); }
    for (var i = 0; i * st <= xs; i++) g += '<text x="' + sx(i * st) + '" y="' + (y0 + 18) + '" font-size="12" text-anchor="middle">' + lab(i * st) + '</text>';
    for (i = 1; i * st <= plotH / S; i++) g += '<line x1="' + L + '" x2="' + (w - right) + '" y1="' + sy(i * st) + '" y2="' + sy(i * st) + '" stroke="var(--border)"/><text x="' + (L - 8) + '" y="' + (sy(i * st) + 4) + '" font-size="12" text-anchor="end">' + lab(i * st) + '</text>';
    g += '<line x1="' + L + '" x2="' + (w - right) + '" y1="' + y0 + '" y2="' + y0 + '" stroke="var(--text-muted)"/>';
    if (drag) g += '<path d="' + path(vac) + '" fill="none" stroke="var(--text-secondary)" stroke-width="1.5" stroke-dasharray="5 5"/>';
    g += '<path d="' + path(pts) + '" fill="none" stroke="var(--sea)" stroke-width="2.5" stroke-linejoin="round"/>';
    g += '<g data-o="dot" style="display:none"><circle r="5" fill="var(--sea)" stroke="var(--bg)" stroke-width="2"/></g>';
    out('plot').innerHTML = '<svg viewBox="0 0 ' + w + ' ' + (y0 + B) + '" role="img" aria-label="Path of the cannonball, to scale">' + g + '</svg>';

    var e = pts[pts.length - 1], hi = 0;
    pts.forEach(function (q) { hi = Math.max(hi, q[1]); });
    out('R').textContent = dist(e[0]);
    out('H').textContent = dist(hi);
    out('T').textContent = e[3].toFixed(1) + ' s';
    out('L').textContent = Math.round(e[2]) + ' m/s';
    hint = 'Distances in ' + (km ? 'km' : 'm') + ', same scale both ways. ' +
      (drag ? 'The dashed line is the same shot with no air, which goes ' + dist(Rv) + '.' : 'No air, so this is just suvat.') +
      ' Point at the plot to follow the ball.';
    out('note').textContent = hint;

    var svg = root.querySelector('svg');
    svg.addEventListener('pointermove', function (ev) {
      var r = svg.getBoundingClientRect(), px = (ev.clientX - r.left) * w / r.width, py = (ev.clientY - r.top) * w / r.width;
      var best = pts[0], bd = Infinity;
      pts.forEach(function (q) { var c = Math.pow(sx(q[0]) - px, 2) + Math.pow(sy(q[1]) - py, 2); if (c < bd) { bd = c; best = q; } });
      var dot = out('dot');
      dot.style.display = '';
      dot.setAttribute('transform', 'translate(' + sx(best[0]) + ',' + sy(best[1]) + ')');
      out('note').textContent = 'After ' + best[3].toFixed(1) + ' s: ' + dist(best[0]) + ' away, ' + dist(best[1]) + ' up, ' + Math.round(best[2]) + ' m/s (Mach ' + (best[2] / SOUND).toFixed(2) + ').';
    });
    svg.addEventListener('pointerleave', function () { out('dot').style.display = 'none'; out('note').textContent = hint; });
  }

  root.addEventListener('input', draw);
  window.addEventListener('resize', draw);
  draw();
})();
