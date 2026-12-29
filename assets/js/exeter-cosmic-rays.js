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
})();
