/* Charts for /writing/cosmic-rays-over-exeter.html */
(function () {
  const base = '/assets/exeter-cosmic-rays/';
  const css = { events: 'var(--text-secondary)', showers: 'var(--cr-shower)', chance: 'var(--cr-chance)' };
  const box = id => {
    const f = document.getElementById(id), tip = f.querySelector('.cr-tip'), svg = f.querySelector('svg');
    return {
      f, svg,
      start(h) { const w = svg.clientWidth, s = d3.select(svg); s.selectAll('*').remove(); s.attr('viewBox', `0 0 ${w} ${h}`).attr('height', h); return [s, w]; },
      tip(html, x, y) {
        if (html == null) { tip.style.opacity = 0; return; }
        tip.innerHTML = html; tip.style.opacity = 1;
        tip.style.transform = `translate(${Math.max(0, Math.min(svg.clientWidth - tip.offsetWidth, x - tip.offsetWidth / 2))}px,${Math.max(0, y - tip.offsetHeight - 12)}px)`;
      },
      onresize(draw) { let w = 0; new ResizeObserver(() => { const n = svg.clientWidth; if (n && n !== w) { w = n; draw(); } }).observe(svg); },
      buttons(fn) {
        const g = f.querySelector('.cr-btns');
        g.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; g.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', o === b)); fn(b.dataset.k); });
      }
    };
  };
  const axes = (s, x, y, l, r, t, b, xl, yl, yt, xt) => {
    s.append('g').attr('class', 'cr-ax').attr('transform', `translate(${l})`).call(yt(d3.axisLeft(y)).tickSize(-(r - l)).tickPadding(8));
    s.append('g').attr('class', 'cr-ax').attr('transform', `translate(0,${b})`).call(d3.axisBottom(x).ticks(xt || 6).tickSize(0).tickPadding(10));
    s.selectAll('.cr-ax').attr('font-size', null).attr('font-family', null);
    s.append('text').attr('x', 0).attr('y', t - 14).text(yl);
    s.append('text').attr('x', r).attr('y', b + 42).attr('text-anchor', 'end').text(xl);
  };
  const fail = e => { console.error(e); document.querySelectorAll('.cr-plot').forEach(p => { if (!p.querySelector('svg *')) p.textContent = 'This chart could not load. Try reloading the page.'; }); };

  Promise.all([d3.csv(base + 'hourly.csv', d3.autoType), d3.json(base + 'summary.json')]).then(([rows, sum]) => {
    /* pressure */
    {
      const c = box('cr-press'), read = c.f.querySelector('.cr-read'); let k = 'events';
      const col = { events: 'events', showers: 'showers_estimate', chance: 'chance_pairs_estimate' };
      const fit = { events: sum.fit.tot, showers: sum.fit.S, chance: sum.fit.A };
      const say = { events: 'Everything recorded: −0.48% per hPa.', showers: 'Showers, with the chance pairs taken out: −0.58% per hPa.', chance: 'Chance pairs of unrelated particles: −0.28% per hPa.' };
      const draw = () => {
        const [s, w] = c.start(430), l = 48, r = w - 8, t = 30, b = 380;
        const x = d3.scaleLinear([964, 1038], [l, r]), y = d3.scaleLinear([200, 1350], [b, t]);
        axes(s, x, y, l, r, t, b, 'Air pressure (hPa)', 'Events per hour', a => a.ticks(6), w < 480 ? 4 : 7);
        s.select('.cr-ax:nth-of-type(2)').selectAll('text').text(d => d);
        const pts = rows.map(d => ({ d, x: x(d.pressure_hpa), y: y(d[col[k]]) }));
        s.append('g').attr('fill', css[k]).attr('fill-opacity', .42).selectAll('circle').data(pts).join('circle').attr('cx', p => p.x).attr('cy', p => p.y).attr('r', 2.6);
        s.append('path').attr('fill', 'none').attr('stroke', 'var(--text-primary)').attr('stroke-width', 2.2)
          .attr('d', d3.line(p => x(p), p => y(Math.exp(fit[k][1] + fit[k][0] * (p - 1010))))(d3.range(966, 1037)));
        read.textContent = say[k];
        const ring = s.append('circle').attr('r', 6).attr('fill', 'none').attr('stroke', 'var(--text-primary)').attr('stroke-width', 2).attr('display', 'none');
        c.svg.onpointermove = c.svg.onpointerdown = e => {
          const [mx, my] = d3.pointer(e, c.svg), p = d3.least(pts, q => (q.x - mx) ** 2 + (q.y - my) ** 2);
          if ((p.x - mx) ** 2 + (p.y - my) ** 2 > 600) { ring.attr('display', 'none'); return c.tip(null); }
          ring.attr('display', null).attr('cx', p.x).attr('cy', p.y);
          const when = new Date(p.d.hour_utc).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
          c.tip(`${Math.round(p.d[col[k]])} an hour at ${p.d.pressure_hpa} hPa<br>${when}`, p.x, p.y);
        };
        c.svg.onpointerleave = () => { ring.attr('display', 'none'); c.tip(null); };
      };
      c.buttons(v => { k = v; c.tip(null); draw(); }); c.onresize(draw);
    }
    /* gaps */
    {
      const c = box('cr-gaps'), g = sum.gaps, m = sum.meanGap, n = sum.nGaps;
      c.onresize(() => {
        const [s, w] = c.start(340), l = 48, r = w - 8, t = 30, b = 290;
        const x = d3.scaleLinear([0, 30], [l, r]), y = d3.scaleLinear([0, 6000], [b, t]);
        axes(s, x, y, l, r, t, b, 'Gap to the next event (seconds)', 'Number of gaps', a => a.ticks(5));
        s.append('g').attr('fill', 'var(--cr-shower)').selectAll('rect').data(g).join('rect').attr('x', (_, i) => x(i) + 1).attr('width', x(1) - x(0) - 2).attr('y', d => y(d)).attr('height', d => b - y(d));
        s.append('path').attr('fill', 'none').attr('stroke', 'var(--cr-chance)').attr('stroke-width', 2.4).attr('d', d3.line(v => x(v), v => y(n * Math.exp(-(v - .5) / m) * (1 - Math.exp(-1 / m))))(d3.range(.5, 30, .25)));
        c.svg.onpointermove = c.svg.onpointerdown = e => {
          const i = Math.floor(x.invert(d3.pointer(e, c.svg)[0])); if (i < 0 || i > 29) return c.tip(null);
          c.tip(`${i} to ${i + 1} s: ${g[i].toLocaleString('en-GB')} gaps<br>Chance predicts ${Math.round(n * Math.exp(-i / m) * (1 - Math.exp(-1 / m))).toLocaleString('en-GB')}`, x(i + .5), y(g[i]));
        };
        c.svg.onpointerleave = () => c.tip(null);
      });
    }
    /* delays, stored in 2.5 ns steps from -1500 ns */
    {
      const c = box('cr-delay'), D = sum.delays; let k = 'wide';
      const draw = () => {
        const near = k === 'near', step = near ? 1 : 10, [s, w] = c.start(360), l = 74, r = w - 12, t = 30, b = 310;
        const bins = []; for (let i = near ? 560 : 0; i < (near ? 641 : 1200); i += step) bins.push({ a: (i - 600) * 2.5, v: d3.sum(D.slice(i, i + step)) });
        const wd = step * 2.5, off = near ? wd / 2 : 0, lim = near ? 100 : 1500;
        const x = d3.scaleLinear([-lim, lim], [l, r]), y = d3.scaleLog(near ? [100, 200000] : [1000, 1000000], [b, t]).clamp(true);
        axes(s, x, y, l, r, t, b, 'Delay between detectors (ns)', `Events in each ${wd} ns`, a => a.tickValues(near ? [100, 1000, 10000, 100000] : [1000, 10000, 100000, 1000000]).tickFormat(d3.format(',')), w < 480 ? 4 : 6);
        const flat = 317.6 * step, bw = Math.max(1, (x(wd) - x(0)) - (near ? 1 : .5));
        s.append('g').attr('fill', 'var(--cr-shower)').selectAll('rect').data(bins.filter(q => q.v > flat * 1.12)).join('rect').attr('x', q => x(q.a - off)).attr('width', bw).attr('y', q => y(q.v)).attr('height', q => b - y(q.v));
        s.append('g').attr('fill', 'var(--cr-chance)').selectAll('rect').data(bins).join('rect').attr('x', q => x(q.a - off)).attr('width', bw).attr('y', q => y(Math.min(q.v, flat * 1.12))).attr('height', q => b - y(Math.min(q.v, flat * 1.12)));
        const lab = (tx, ty, a, c1) => { const g = s.append('g'); g.append('rect').attr('x', tx).attr('y', ty - 9).attr('width', 10).attr('height', 10).attr('rx', 2).attr('fill', c1); g.append('text').attr('x', tx + 16).attr('y', ty).style('fill', 'var(--text-primary)').text(a); };
        lab(l + 10, t + 24, 'Showers', 'var(--cr-shower)'); lab(l + 10, t + 46, 'Chance pairs', 'var(--cr-chance)');
        c.svg.onpointermove = c.svg.onpointerdown = e => {
          const v = x.invert(d3.pointer(e, c.svg)[0]), q = bins[Math.floor((v + off - bins[0].a) / wd)]; if (!q) return c.tip(null);
          c.tip(`${near ? q.a + ' ns' : q.a + ' to ' + (q.a + wd) + ' ns'}: ${q.v.toLocaleString('en-GB')} events`, x(q.a + wd / 2 - off), y(q.v));
        };
        c.svg.onpointerleave = () => c.tip(null);
      };
      c.buttons(v => { k = v; c.tip(null); draw(); }); c.onresize(draw);
    }
  }).catch(fail);

  /* solar storms and shower sizes */
  d3.json(base + 'storm.json').then(M => {
    {
      const c = box('cr-storm'); let k = '05';
      const start = { '05': new Date('2024-05-10T18:00Z'), '03': new Date('2024-03-24T15:00Z') };
      const draw = () => {
        const [s, w] = c.start(470), l = 48, r = w - 10, R = M.storm[k].map(d => ({ t: new Date(d[1]), S: d[2], A: d[3] }));
        const mid = d => new Date(+d.t + 432e5), x = d3.scaleUtc([R[0].t, new Date(+R.at(-1).t + 864e5)], [l, r]), pts = [];
        [['S', 'Showers', 'var(--cr-shower)', 0, 40, 200], ['A', 'Chance pairs', 'var(--cr-chance)', 1, 250, 410]].forEach(([f, name, col, i, t, b]) => {
          const y = d3.scaleLinear([-12, 8], [b, t]), sd = M.sd[k][i] * 2;
          s.append('rect').attr('x', l).attr('width', r - l).attr('y', y(sd)).attr('height', y(-sd) - y(sd)).attr('fill', col).attr('fill-opacity', .13);
          s.append('g').attr('class', 'cr-ax').attr('transform', `translate(${l})`).call(d3.axisLeft(y).tickValues([-10, -5, 0, 5]).tickFormat(v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + '%').tickSize(-(r - l)).tickPadding(8));
          s.append('text').attr('x', 0).attr('y', t - 12).style('fill', 'var(--text-primary)').text(name);
          s.append('line').attr('x1', x(start[k])).attr('x2', x(start[k])).attr('y1', t).attr('y2', b).attr('stroke', 'var(--text-primary)').attr('stroke-width', 1.5);
          s.append('text').attr('x', x(start[k]) - 6).attr('y', b - 6).attr('text-anchor', 'end').style('fill', 'var(--text-primary)').text('Storm arrives');
          const p = R.map(d => ({ x: x(mid(d)), y: y(d[f]), v: d[f], d, name })); pts.push(...p);
          s.append('path').attr('fill', 'none').attr('stroke', col).attr('stroke-opacity', .5).attr('stroke-width', 1.5).attr('d', d3.line(q => q.x, q => q.y)(p));
          s.append('g').attr('fill', col).selectAll('circle').data(p).join('circle').attr('cx', q => q.x).attr('cy', q => q.y).attr('r', 4);
        });
        s.append('g').attr('class', 'cr-ax').attr('transform', 'translate(0,410)').call(d3.axisBottom(x).ticks(w < 480 ? 4 : 7).tickFormat(d3.utcFormat('%-d %b')).tickSize(0).tickPadding(12));
        s.selectAll('.cr-ax').attr('font-size', null).attr('font-family', null);
        c.svg.onpointermove = c.svg.onpointerdown = e => {
          const [mx, my] = d3.pointer(e, c.svg), p = d3.least(pts, q => (q.x - mx) ** 2 + (q.y - my) ** 2);
          if ((p.x - mx) ** 2 + (p.y - my) ** 2 > 900) return c.tip(null);
          c.tip(`${p.name}: ${p.v > 0 ? '+' : p.v < 0 ? '−' : ''}${Math.abs(p.v).toFixed(1)}%<br>24 hours from ${d3.utcFormat('%-d %b, %H:%M')(p.d.t)}`, p.x, p.y);
        };
        c.svg.onpointerleave = () => c.tip(null);
      };
      c.buttons(v => { k = v; c.tip(null); draw(); }); c.onresize(draw);
    }
    {
      const c = box('cr-spec');
      c.onresize(() => {
        const [s, w] = c.start(420), l = 74, r = w - 12, t = 30, b = 370, P = M.spec;
        const x = d3.scaleLog([.45, 110], [l, r]), y = d3.scaleLog([.3, 400000], [b, t]);
        s.append('g').attr('class', 'cr-ax').attr('transform', `translate(${l})`).call(d3.axisLeft(y).tickValues([1, 10, 100, 1000, 10000, 100000]).tickFormat(d3.format(',')).tickSize(-(r - l)).tickPadding(8));
        s.append('g').attr('class', 'cr-ax').attr('transform', `translate(0,${b})`).call(d3.axisBottom(x).tickValues([1, 3, 10, 30, 100]).tickFormat(d => d).tickSize(0).tickPadding(10));
        s.selectAll('.cr-ax').attr('font-size', null).attr('font-family', null);
        s.append('text').attr('x', 0).attr('y', 14).text('Events per unit range of n');
        s.append('text').attr('x', r).attr('y', b + 42).attr('text-anchor', 'end').text('Average particles in each detector, n');
        const f = n => 10 ** (M.line[0] * Math.log10(n) + M.line[1]) / n;
        const ln = (a, z, dash) => s.append('line').attr('x1', x(a)).attr('y1', y(f(a))).attr('x2', x(z)).attr('y2', y(f(z))).attr('stroke', 'var(--cr-chance)').attr('stroke-width', dash ? 1.5 : 2.6).attr('stroke-dasharray', dash);
        ln(1.3, 60, '5 4');
        const p = P.map(d => ({ x: x(d[0]), y: y(d[1]), d }));
        s.append('g').selectAll('circle').data(p).join('circle').attr('cx', q => q.x).attr('cy', q => q.y).attr('r', 4).attr('fill', q => q.d[3] > .5 ? 'var(--bg)' : 'var(--cr-shower)').attr('stroke', 'var(--cr-shower)').attr('stroke-width', 1.5);
        ln(3.16, 7.94, null);
        s.append('text').attr('x', x(7) + 12).attr('y', y(f(5)) - 4).style('fill', 'var(--text-primary)').text('Gradient about −2.1');
        c.svg.onpointermove = c.svg.onpointerdown = e => {
          const [mx, my] = d3.pointer(e, c.svg), q = d3.least(p, o => (o.x - mx) ** 2 + (o.y - my) ** 2);
          if ((q.x - mx) ** 2 + (q.y - my) ** 2 > 900) return c.tip(null);
          c.tip(`About ${d3.format('.2~r')(q.d[0])} particles<br>${q.d[2].toLocaleString('en-GB')} events, ${Math.round(q.d[3] * 100)}% off the top of the scale`, q.x, q.y);
        };
        c.svg.onpointerleave = () => c.tip(null);
      });
    }
  }).catch(fail);
})();
