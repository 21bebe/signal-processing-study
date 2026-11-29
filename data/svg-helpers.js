window.SVG = (() => {
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function unitCircle(N) {
    const w = 220, h = 210, cx = 110, cy = 108, r = 64;
    let pts = '';
    for (let j = 0; j < N; j++) {
      const ang = -2 * Math.PI * j / N;
      const px = (cx + r * Math.cos(ang)).toFixed(1);
      const py = (cy - r * Math.sin(ang)).toFixed(1);
      const lr = N === 4 ? r + 24 : r + 24;
      const lx = (cx + lr * Math.cos(ang)).toFixed(1);
      const ly = (cy - lr * Math.sin(ang)).toFixed(1);
      let label = `W${N}^${j}`;
      if (N === 4) {
        const extra = ['=1', '=-i', '=-1', '=i'][j];
        label = `W₄^${j}${extra}`;
      } else if (N === 8) {
        const extra = ['=1', '', '=-i', '', '=-1', '', '=i', ''][j];
        label = `W₈^${j}${extra}`;
      }
      pts += `
        <line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" stroke="#93c5fd" stroke-width="1.2" stroke-dasharray="3,2"/>
        <circle cx="${px}" cy="${py}" r="4" fill="#1e3a8a"/>
        <text x="${lx}" y="${ly}" font-size="10.5" font-weight="700" fill="#1e3a8a" text-anchor="middle" dominant-baseline="central" font-family="JetBrains Mono, monospace">${esc(label)}</text>
      `;
    }
    return `
      <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="N=${N} 回転子の単位円">
        <line x1="16" y1="${cy}" x2="${w - 16}" y2="${cy}" stroke="#475569" stroke-width="1.3"/>
        <line x1="${cx}" y1="16" x2="${cx}" y2="${h - 14}" stroke="#475569" stroke-width="1.3"/>
        <polygon points="${w - 16},${cy} ${w - 22},${cy - 3.5} ${w - 22},${cy + 3.5}" fill="#475569"/>
        <polygon points="${cx},16 ${cx - 3.5},22 ${cx + 3.5},22" fill="#475569"/>
        <text x="${w - 15}" y="${cy - 8}" font-size="10" fill="#475569" text-anchor="end">Re</text>
        <text x="${cx + 7}" y="22" font-size="10" fill="#475569">Im</text>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#64748b" stroke-width="1.5"/>
        <path d="M ${cx + r - 6} ${cy + 14} A ${r - 10} ${r - 10} 0 0 1 ${cx + 14} ${cy + r - 6}" fill="none" stroke="#d97706" stroke-width="1.6"/>
        <polygon points="${cx + 14},${cy + r - 6} ${cx + 21},${cy + r - 9} ${cx + 18},${cy + r - 2}" fill="#d97706"/>
        <text x="${cx + 40}" y="${cy + 40}" font-size="9" font-weight="700" fill="#b45309">時計回り</text>
        ${pts}
      </svg>
    `;
  }

  function plot({
    width = 210,
    height = 120,
    xMin = -1,
    xMax = 3,
    yMin = -0.3,
    yMax = 1.5,
    xLabel = 'τ',
    title = '',
    ticksX = [],
    ticksY = [],
    curves = [],
    overlap = null,
    annotations = []
  }) {
    const padL = 28, padR = 16, padT = title ? 24 : 14, padB = 26;
    const toX = (x) => padL + ((x - xMin) / (xMax - xMin)) * (width - padL - padR);
    const toY = (y) => (height - padB) - ((y - yMin) / (yMax - yMin)) * (height - padT - padB);

    const x0 = toX(0), y0 = toY(0);
    let out = `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`;

    if (title) {
      out += `<text x="${width / 2}" y="14" font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle">${esc(title)}</text>`;
    }

    // Axes
    out += `<line x1="${padL - 6}" y1="${y0.toFixed(1)}" x2="${width - padR + 6}" y2="${y0.toFixed(1)}" stroke="#334155" stroke-width="1.4"/>`;
    out += `<polygon points="${width - padR + 6},${y0.toFixed(1)} ${width - padR + 1},${(y0 - 3).toFixed(1)} ${width - padR + 1},${(y0 + 3).toFixed(1)}" fill="#334155"/>`;
    if (xMin <= 0 && xMax >= 0) {
      out += `<line x1="${x0.toFixed(1)}" y1="${height - padB + 4}" x2="${x0.toFixed(1)}" y2="${padT - 4}" stroke="#334155" stroke-width="1.4"/>`;
      out += `<polygon points="${x0.toFixed(1)},${padT - 4} ${(x0 - 3).toFixed(1)},${padT + 2} ${(x0 + 3).toFixed(1)},${padT + 2}" fill="#334155"/>`;
    }
    out += `<text x="${width - padR + 5}" y="${(y0 + 13).toFixed(1)}" font-size="10.5" font-style="italic" fill="#334155" text-anchor="end">${esc(xLabel)}</text>`;

    // Overlap polygon (shaded)
    if (overlap && overlap.length >= 3) {
      const pstr = overlap.map(([x, y]) => `${toX(x).toFixed(1)},${toY(y).toFixed(1)}`).join(' ');
      out += `<polygon points="${pstr}" fill="rgba(2, 132, 199, 0.32)" stroke="none"/>`;
    }

    // Curves
    for (const c of curves) {
      const pstr = c.pts.map(([x, y]) => `${toX(x).toFixed(1)},${toY(y).toFixed(1)}`).join(' ');
      if (c.fill) {
        out += `<polygon points="${pstr}" fill="${c.fill}" stroke="none"/>`;
      }
      out += `<polyline points="${pstr}" fill="none" stroke="${c.stroke || '#1e3a8a'}" stroke-width="${c.width || 2.1}" ${c.dash ? `stroke-dasharray="${c.dash}"` : ''}/>`;
    }

    // X ticks
    for (const t of ticksX) {
      const val = typeof t === 'object' ? t.v : t;
      const lbl = typeof t === 'object' ? t.l : String(t);
      const tx = toX(val);
      out += `<line x1="${tx.toFixed(1)}" y1="${(y0 - 3).toFixed(1)}" x2="${tx.toFixed(1)}" y2="${(y0 + 3).toFixed(1)}" stroke="#475569" stroke-width="1"/>`;
      out += `<text x="${tx.toFixed(1)}" y="${(y0 + 14).toFixed(1)}" font-size="10" fill="${t.color || '#334155'}" text-anchor="middle" font-family="JetBrains Mono, monospace">${esc(lbl)}</text>`;
    }

    // Y ticks
    if (xMin <= 0 && xMax >= 0) {
      for (const t of ticksY) {
        const val = typeof t === 'object' ? t.v : t;
        const lbl = typeof t === 'object' ? t.l : String(t);
        const ty = toY(val);
        out += `<line x1="${(x0 - 3).toFixed(1)}" y1="${ty.toFixed(1)}" x2="${(x0 + 3).toFixed(1)}" y2="${ty.toFixed(1)}" stroke="#475569" stroke-width="1"/>`;
        out += `<text x="${(x0 - 6).toFixed(1)}" y="${(ty + 3.5).toFixed(1)}" font-size="10" fill="#334155" text-anchor="end" font-family="JetBrains Mono, monospace">${esc(lbl)}</text>`;
      }
    }

    // Annotations
    for (const a of annotations) {
      out += `<text x="${toX(a.x).toFixed(1)}" y="${toY(a.y).toFixed(1)}" font-size="${a.size || 10}" font-weight="700" fill="${a.color || '#1e3a8a'}" text-anchor="${a.anchor || 'middle'}">${esc(a.text)}</text>`;
    }

    out += '</svg>';
    return out;
  }

  return { unitCircle, plot };
})();
