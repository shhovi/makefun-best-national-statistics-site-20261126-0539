// Small SVG chart builders. Each takes plain data and returns an SVG string;
// the same input always produces the same drawing, and nothing is fetched.

const TEAL = '#0e7c7b';
const AMBER = '#e8a13a';
const INK = '#17323f';
const GRID = '#d8e2e6';

function scale(values, size, pad, forceZero = false) {
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (max === min) max = min + 1;
  const span = max - min;
  // Bars always start at zero. Lines start near the data, with headroom, so
  // a series like 8.6–10.2 still shows its movement; every point is labelled.
  if (forceZero || min < 0) {
    min = Math.min(0, min - span * 0.08);
  } else {
    min -= span * 0.35;
  }
  max += span * 0.18;
  return (value) => pad + (1 - (value - min) / (max - min)) * (size - pad * 2);
}

function axisLabels(points, x, y, height) {
  return points
    .map((point, i) => `<text x="${x(i)}" y="${height - 6}" class="chart-axis" text-anchor="middle">${point[0]}</text>`)
    .join('');
}

export function lineChart(points, format) {
  const width = 640;
  const height = 240;
  const pad = 44;
  const values = points.map((point) => point[1]);
  const y = scale(values, height - 26, 18);
  const x = (i) => pad + (points.length === 1 ? (width - pad * 2) / 2 : (i * (width - pad * 2)) / (points.length - 1));
  const zeroY = Math.min(y(0), height - 26);
  const path = points.map((point, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(point[1]).toFixed(1)}`).join(' ');
  const dots = points
    .map((point, i) => `<circle cx="${x(i)}" cy="${y(point[1])}" r="4.5" fill="${TEAL}"><title>${point[0]}: ${format(point[1])}</title></circle>`)
    .join('');
  const labels = points
    .map((point, i) => `<text x="${x(i)}" y="${y(point[1]) - 10}" class="chart-value" text-anchor="middle">${format(point[1])}</text>`)
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Line chart">
    <line x1="${pad}" y1="${zeroY}" x2="${width - pad}" y2="${zeroY}" stroke="${GRID}" stroke-width="1.5"></line>
    <path d="${path}" fill="none" stroke="${TEAL}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"></path>
    ${dots}${labels}${axisLabels(points, x, y, height)}
  </svg>`;
}

export function barChart(points, format) {
  const width = 640;
  const height = 240;
  const pad = 44;
  const values = points.map((point) => point[1]);
  const y = scale(values, height - 26, 18, true);
  const slot = (width - pad * 2) / points.length;
  const barWidth = Math.min(72, slot * 0.58);
  const zeroY = y(0);
  const bars = points
    .map((point, i) => {
      const cx = pad + slot * i + slot / 2;
      const top = Math.min(y(point[1]), zeroY);
      const barHeight = Math.max(2, Math.abs(zeroY - y(point[1])));
      const fill = point[1] < 0 ? AMBER : TEAL;
      return `<rect x="${cx - barWidth / 2}" y="${top}" width="${barWidth}" height="${barHeight}" rx="4" fill="${fill}"><title>${point[0]}: ${format(point[1])}</title></rect>
      <text x="${cx}" y="${top - 8}" class="chart-value" text-anchor="middle">${format(point[1])}</text>`;
    })
    .join('');
  const x = (i) => pad + slot * i + slot / 2;
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Bar chart">
    <line x1="${pad}" y1="${zeroY}" x2="${width - pad}" y2="${zeroY}" stroke="${GRID}" stroke-width="1.5"></line>
    ${bars}${axisLabels(points, x, y, height)}
  </svg>`;
}

export function sparkline(points) {
  const width = 220;
  const height = 56;
  const values = points.map((point) => point[1]);
  const y = scale(values, height, 8);
  const x = (i) => 6 + (points.length === 1 ? (width - 12) / 2 : (i * (width - 12)) / (points.length - 1));
  if (points.length === 1) {
    return `<svg viewBox="0 0 ${width} ${height}" class="spark" aria-hidden="true"><circle cx="${x(0)}" cy="${y(values[0])}" r="5" fill="${AMBER}"></circle></svg>`;
  }
  const path = points.map((point, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(point[1]).toFixed(1)}`).join(' ');
  const last = points[points.length - 1];
  return `<svg viewBox="0 0 ${width} ${height}" class="spark" aria-hidden="true">
    <path d="${path}" fill="none" stroke="${TEAL}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"></path>
    <circle cx="${x(points.length - 1)}" cy="${y(last[1])}" r="3.5" fill="${AMBER}"></circle>
  </svg>`;
}

export function shareBars(rows, format) {
  const max = Math.max(...rows.map((row) => row[1]));
  return rows
    .map((row) => {
      const pct = Math.max(2, (row[1] / max) * 100);
      return `<div class="share-row">
        <span class="share-label">${row[0]}</span>
        <span class="share-track"><span class="share-fill" style="width:${pct.toFixed(1)}%"></span></span>
        <span class="share-value">${format(row[1])}</span>
      </div>`;
    })
    .join('');
}

export const CHART_COLORS = { teal: TEAL, amber: AMBER, ink: INK };
