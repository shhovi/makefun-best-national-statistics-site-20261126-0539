// Page router and views. Hash routes keep every section reachable by a link
// from a single static page: #/ overview, #/indicators explorer,
// #/indicator/<id> detail, #/regions and #/methods.

import {
  CATEGORIES,
  COUNTRY_FACTS,
  INDICATORS,
  ISLAND_SHARES,
  SOURCES,
  changeText,
  formatValue,
  indicatorById,
  latestPoint,
} from './data.js';
import { barChart, lineChart, shareBars, sparkline } from './charts.js';

const app = document.getElementById('app');

const explorerState = { category: 'all', query: '', sort: 'name' };
const chartState = { mode: 'line' };

function categoryLabel(id) {
  const found = CATEGORIES.find((cat) => cat.id === id);
  return found ? found.label : id;
}

function indicatorCard(indicator) {
  const [year, value] = latestPoint(indicator);
  return `<article class="card">
    <p class="card-category">${categoryLabel(indicator.category)}</p>
    <h3><a href="#/indicator/${indicator.id}">${indicator.name}</a></h3>
    <p class="card-value">${formatValue(indicator, value)} <span class="card-unit">${indicator.unit}</span></p>
    ${sparkline(indicator.series)}
    <p class="card-change">${changeText(indicator)}</p>
    <p class="card-source">${indicator.source}, ${year}</p>
    <a class="card-link" href="#/indicator/${indicator.id}">View indicator →</a>
  </article>`;
}

function heroStats() {
  const picks = ['population', 'gdp-growth', 'poverty', 'life-expectancy'];
  return picks
    .map((id) => {
      const indicator = indicatorById(id);
      const [year, value] = latestPoint(indicator);
      return `<a class="hero-stat" href="#/indicator/${indicator.id}">
        <span class="hero-stat-value">${formatValue(indicator, value)}</span>
        <span class="hero-stat-unit">${indicator.unit}</span>
        <span class="hero-stat-name">${indicator.name}, ${year}</span>
      </a>`;
    })
    .join('');
}

function renderOverview() {
  const growth = indicatorById('gdp-growth');
  const featured = ['population', 'unemployment', 'internet-users']
    .map((id) => indicatorCard(indicatorById(id)))
    .join('');
  app.innerHTML = `
    <section class="hero">
      <h1>Indonesia, measured.</h1>
      <p class="hero-lede">The national statistics a visitor actually comes for — people, economy, health, education and digital life — each figure with its source and year, each chart one click from its definition.</p>
      <form class="hero-search" id="hero-search" role="search">
        <label class="visually-hidden" for="hero-query">Search indicators</label>
        <input id="hero-query" type="search" placeholder="Search indicators — try “poverty” or “internet”" autocomplete="off">
        <button type="submit">Search</button>
      </form>
      <div class="hero-stats">${heroStats()}</div>
    </section>
    <section class="panel">
      <div class="panel-head">
        <div>
          <h2>Economic growth, 2020–2024</h2>
          <p class="panel-note">Real GDP growth (% per year). The 2020 contraction is the COVID-19 shock; growth has held near 5% since 2022. Source: BPS — Statistics Indonesia.</p>
        </div>
        <div class="toggle" role="group" aria-label="Chart type">
          <button type="button" data-chart-mode="line" class="${chartState.mode === 'line' ? 'is-on' : ''}">Line</button>
          <button type="button" data-chart-mode="bar" class="${chartState.mode === 'bar' ? 'is-on' : ''}">Bars</button>
        </div>
      </div>
      <div id="growth-chart">${chartState.mode === 'line' ? lineChart(growth.series, (v) => formatValue(growth, v)) : barChart(growth.series, (v) => formatValue(growth, v))}</div>
      <p class="panel-link"><a href="#/indicator/gdp-growth">Open the full GDP indicator →</a></p>
    </section>
    <section>
      <h2 class="section-title">Start with these indicators</h2>
      <div class="card-grid">${featured}</div>
      <p class="panel-link"><a href="#/indicators">Browse all ${INDICATORS.length} indicators →</a></p>
    </section>
    <section class="panel panel-split">
      <div>
        <h2>Where 283 million people live</h2>
        <p>More than half of Indonesia lives on Java. The regional view breaks the population down by island group and explains what each share means.</p>
        <p class="panel-link"><a href="#/regions">Explore the regions →</a></p>
      </div>
      <div>${shareBars(ISLAND_SHARES.map((row) => [row.name, row.share]), (v) => `${v.toFixed(1)}%`)}</div>
    </section>`;
  document.getElementById('hero-search').addEventListener('submit', (event) => {
    event.preventDefault();
    explorerState.query = document.getElementById('hero-query').value.trim();
    explorerState.category = 'all';
    location.hash = '#/indicators';
  });
  wireChartToggle('growth-chart', growth);
}

function filteredIndicators() {
  const query = explorerState.query.toLowerCase();
  const list = INDICATORS.filter((indicator) => {
    const inCategory = explorerState.category === 'all' || indicator.category === explorerState.category;
    const inQuery = query === '' || `${indicator.name} ${indicator.definition}`.toLowerCase().includes(query);
    return inCategory && inQuery;
  });
  if (explorerState.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  if (explorerState.sort === 'year') list.sort((a, b) => latestPoint(b)[0] - latestPoint(a)[0]);
  if (explorerState.sort === 'category') list.sort((a, b) => categoryLabel(a.category).localeCompare(categoryLabel(b.category)));
  return list;
}

function renderExplorer() {
  const chips = [{ id: 'all', label: 'All indicators' }, ...CATEGORIES]
    .map((cat) => `<button type="button" class="chip ${explorerState.category === cat.id ? 'is-on' : ''}" data-category="${cat.id}">${cat.label}</button>`)
    .join('');
  const results = filteredIndicators();
  const cards = results.length
    ? results.map(indicatorCard).join('')
    : `<p class="empty-note">No indicator matches “${explorerState.query}”. Clear the search or pick another category.</p>`;
  app.innerHTML = `
    <section class="page-head">
      <h1>Indicator explorer</h1>
      <p>Every indicator on the site, searchable and filterable. Open one for its chart, data table, definition and source.</p>
    </section>
    <div class="controls">
      <label class="control-search">
        <span class="visually-hidden">Search indicators</span>
        <input id="explorer-query" type="search" placeholder="Search by name or topic" value="${explorerState.query.replace(/"/g, '&quot;')}" autocomplete="off">
      </label>
      <label class="control-sort">Sort
        <select id="explorer-sort">
          <option value="name" ${explorerState.sort === 'name' ? 'selected' : ''}>Name A–Z</option>
          <option value="year" ${explorerState.sort === 'year' ? 'selected' : ''}>Latest year first</option>
          <option value="category" ${explorerState.sort === 'category' ? 'selected' : ''}>Category</option>
        </select>
      </label>
    </div>
    <div class="chips" role="group" aria-label="Filter by category">${chips}</div>
    <p class="result-count" id="result-count">${results.length} of ${INDICATORS.length} indicators shown</p>
    <div class="card-grid" id="explorer-grid">${cards}</div>`;
  document.getElementById('explorer-query').addEventListener('input', (event) => {
    explorerState.query = event.target.value.trim();
    refreshExplorerGrid();
  });
  document.getElementById('explorer-sort').addEventListener('change', (event) => {
    explorerState.sort = event.target.value;
    refreshExplorerGrid();
  });
  app.querySelectorAll('[data-category]').forEach((button) => {
    button.addEventListener('click', () => {
      explorerState.category = button.dataset.category;
      renderExplorer();
    });
  });
}

function refreshExplorerGrid() {
  const results = filteredIndicators();
  const grid = document.getElementById('explorer-grid');
  grid.innerHTML = results.length
    ? results.map(indicatorCard).join('')
    : `<p class="empty-note">No indicator matches “${explorerState.query}”. Clear the search or pick another category.</p>`;
  document.getElementById('result-count').textContent = `${results.length} of ${INDICATORS.length} indicators shown`;
}

function wireChartToggle(containerId, indicator) {
  app.querySelectorAll('[data-chart-mode]').forEach((button) => {
    button.addEventListener('click', () => {
      chartState.mode = button.dataset.chartMode;
      app.querySelectorAll('[data-chart-mode]').forEach((other) => other.classList.toggle('is-on', other === button));
      const target = document.getElementById(containerId);
      target.innerHTML = chartState.mode === 'line'
        ? lineChart(indicator.series, (v) => formatValue(indicator, v))
        : barChart(indicator.series, (v) => formatValue(indicator, v));
    });
  });
}

function downloadCsv(indicator) {
  const lines = ['year,value,unit,source'];
  indicator.series.forEach(([year, value]) => {
    lines.push(`${year},${value},"${indicator.unit}","${indicator.source}"`);
  });
  const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${indicator.id}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
}

function renderIndicator(id) {
  const indicator = indicatorById(id);
  if (!indicator) {
    app.innerHTML = `<section class="page-head"><h1>Indicator not found</h1><p>That indicator does not exist. <a href="#/indicators">Browse all indicators →</a></p></section>`;
    return;
  }
  const [year, value] = latestPoint(indicator);
  const rows = indicator.series
    .map(([pointYear, pointValue]) => `<tr><td>${pointYear}</td><td>${formatValue(indicator, pointValue)}</td><td>${indicator.unit}</td></tr>`)
    .join('');
  const breakdown = indicator.breakdown
    ? `<section class="panel"><h2>Breakdown</h2><p class="panel-note">${indicator.breakdownNote}</p>${shareBars(indicator.breakdown, (v) => formatValue(indicator, v))}</section>`
    : '';
  const related = INDICATORS.filter((other) => other.category === indicator.category && other.id !== indicator.id)
    .map((other) => `<li><a href="#/indicator/${other.id}">${other.name}</a> — ${formatValue(other, latestPoint(other)[1])} ${other.unit} (${latestPoint(other)[0]})</li>`)
    .join('');
  const chart = indicator.series.length > 1
    ? `<div class="toggle" role="group" aria-label="Chart type">
        <button type="button" data-chart-mode="line" class="${chartState.mode === 'line' ? 'is-on' : ''}">Line</button>
        <button type="button" data-chart-mode="bar" class="${chartState.mode === 'bar' ? 'is-on' : ''}">Bars</button>
      </div>
      <div id="detail-chart">${chartState.mode === 'line' ? lineChart(indicator.series, (v) => formatValue(indicator, v)) : barChart(indicator.series, (v) => formatValue(indicator, v))}</div>`
    : `<div id="detail-chart">${barChart(indicator.series, (v) => formatValue(indicator, v))}</div>`;
  app.innerHTML = `
    <p class="crumbs"><a href="#/indicators">← All indicators</a> · ${categoryLabel(indicator.category)}</p>
    <section class="page-head">
      <h1>${indicator.name}</h1>
      <p class="detail-value">${formatValue(indicator, value)} <span class="card-unit">${indicator.unit}</span> <span class="detail-year">in ${year}</span></p>
      <p class="card-change">${changeText(indicator)}</p>
    </section>
    <section class="panel">
      <div class="panel-head"><h2>${indicator.name} over time</h2></div>
      ${chart}
      <p class="panel-note">Source: ${indicator.source}. Values are labelled on the chart; the table below holds the same figures for citation.</p>
      <button type="button" class="action" id="download-csv">Download this data (CSV)</button>
    </section>
    ${breakdown}
    <section class="panel">
      <h2>Data table</h2>
      <table class="data-table">
        <thead><tr><th>Year</th><th>Value</th><th>Unit</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </section>
    <section class="panel">
      <h2>What this number counts</h2>
      <p>${indicator.definition}</p>
      <h2>Using this figure</h2>
      <p>${indicator.use}</p>
      <p class="panel-note">Cite as: ${indicator.name}, ${year}, ${indicator.source}.</p>
    </section>
    <section class="panel">
      <h2>Related indicators</h2>
      <ul class="related-list">${related}</ul>
    </section>`;
  document.getElementById('download-csv').addEventListener('click', () => downloadCsv(indicator));
  if (indicator.series.length > 1) wireChartToggle('detail-chart', indicator);
}

function renderRegions() {
  const rows = ISLAND_SHARES.map((row) => [row.name, row.share]);
  const cards = ISLAND_SHARES.map((row) => `<article class="card">
      <h3>${row.name}</h3>
      <p class="card-value">${row.share.toFixed(1)}<span class="card-unit">% of population</span></p>
      <p>${row.note}</p>
    </article>`)
    .join('');
  const facts = COUNTRY_FACTS.map((fact) => `<article class="card">
      <p class="card-category">${fact.label}</p>
      <p class="card-value">${fact.value}</p>
      <p>${fact.note}</p>
    </article>`)
    .join('');
  app.innerHTML = `
    <section class="page-head">
      <h1>Regions: where Indonesia lives</h1>
      <p>Indonesia spans more than 17,000 islands. The 2020 census counted 270.2 million people; this is how they were spread across the island groups.</p>
    </section>
    <section class="panel">
      <h2>Population share by island group, 2020 census</h2>
      ${shareBars(rows, (v) => `${v.toFixed(1)}%`)}
      <p class="panel-note">Source: BPS — Statistics Indonesia, 2020 Population Census. Shares sum to 100% with rounding. Java’s 56.1% is about 152 million people on one island.</p>
    </section>
    <div class="card-grid">${cards}</div>
    <section>
      <h2 class="section-title">Country facts</h2>
      <div class="card-grid">${facts}</div>
    </section>
    <section class="panel">
      <h2>Reading the map in numbers</h2>
      <p>Population density averages 156 people per square kilometre, but that average hides the split: Java’s cities are among the densest in Asia, while Maluku and Papua hold only about 3% of the population across a vast area. Services, infrastructure and markets therefore concentrate in the west, and the urban share — 59.4% in 2025 — keeps rising.</p>
      <p class="panel-link"><a href="#/indicator/urban-share">See the urban share indicator →</a></p>
    </section>`;
}

function renderMethods() {
  const sources = SOURCES.map((source) => `<article class="card">
      <h3>${source.name}</h3>
      <p>${source.detail}</p>
    </article>`)
    .join('');
  app.innerHTML = `
    <section class="page-head">
      <h1>Methods &amp; sources</h1>
      <p>How the figures on this site were chosen, rounded and labelled — so any number here can be checked and cited.</p>
    </section>
    <div class="card-grid">${sources}</div>
    <section class="panel">
      <h2>How to read this site</h2>
      <ul class="method-list">
        <li><strong>Every figure carries its year.</strong> Statistics are published on different schedules, so the latest year differs by indicator; the year shown is always the figure’s own.</li>
        <li><strong>Rounding is display-only.</strong> Percentages show one or two decimals as published; population is shown in millions to two decimals.</li>
        <li><strong>Derived shares say so.</strong> Where a share is the remainder of published shares — the rural share, the 15–64 age share — the breakdown note states it.</li>
        <li><strong>Charts label every point.</strong> Hovering a point repeats its value, and each indicator page carries the same numbers in a table with a CSV download.</li>
        <li><strong>Definitions travel with the data.</strong> Each indicator page states what the number counts and suggests how to use it, so a citation keeps its meaning.</li>
      </ul>
    </section>
    <section class="panel">
      <h2>Coverage and limits</h2>
      <p>This site covers ${INDICATORS.length} headline indicators across ${CATEGORIES.length} themes, chosen because visitors ask for them most: how many people, how fast the economy grows, whether work and poverty improve, how long people live, and how connected they are. It is a reading layer over official publications, not a replacement for them: for microdata, revisions and provincial detail, the publishers above remain the authority.</p>
      <p class="panel-link"><a href="#/indicators">Browse the indicators →</a></p>
    </section>`;
}

function setActiveNav(route) {
  document.querySelectorAll('[data-nav]').forEach((link) => {
    link.classList.toggle('is-on', link.dataset.nav === route);
  });
}

function route() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\//, '').split('/');
  window.scrollTo(0, 0);
  if (parts[0] === '' || parts[0] === undefined) {
    setActiveNav('overview');
    renderOverview();
  } else if (parts[0] === 'indicators') {
    setActiveNav('indicators');
    renderExplorer();
  } else if (parts[0] === 'indicator') {
    setActiveNav('indicators');
    renderIndicator(parts[1]);
  } else if (parts[0] === 'regions') {
    setActiveNav('regions');
    renderRegions();
  } else if (parts[0] === 'methods') {
    setActiveNav('methods');
    renderMethods();
  } else {
    setActiveNav('overview');
    renderOverview();
  }
  app.focus({ preventScroll: true });
}

window.addEventListener('hashchange', route);
route();
