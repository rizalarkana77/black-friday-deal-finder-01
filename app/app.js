// Friday Verdict — app logic.
// Renders the deal grid from deals.js and wires up search + filters.
// No network requests: everything below runs from the static files in app/.

import { DEALS } from './deals.js';

const $ = (id) => document.getElementById(id);

const money = (n) =>
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

const discountOf = (d) => Math.round(((d.usualPrice - d.salePrice) / d.usualPrice) * 100);
const savingOf = (d) => Math.round((d.usualPrice - d.salePrice) * 100) / 100;

// The verdict: is this really a deal? Computed only from the depth of the
// cut, the source's record-low flag, and the source's own caveats.
export function verdictOf(d) {
  const pct = discountOf(d);
  if (d.caveat) return { key: 'check', label: 'Check first', cls: 'v-check' };
  if (d.recordLow && pct >= 30) return { key: 'record', label: 'Real deal — record low', cls: 'v-record' };
  if (pct >= 40) return { key: 'real', label: 'Real deal', cls: 'v-real' };
  if (pct >= 25) return { key: 'good', label: 'Good deal', cls: 'v-good' };
  return { key: 'modest', label: 'Modest cut', cls: 'v-modest' };
}

const fmtChecked = (iso) => {
  const d = new Date(iso);
  const opts = { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false };
  const wib = new Intl.DateTimeFormat('en-GB', { ...opts, timeZone: 'Asia/Jakarta' }).format(d);
  const utc = new Intl.DateTimeFormat('en-GB', { ...opts, timeZone: 'UTC' }).format(d);
  return `Checked ${wib} WIB (${utc} UTC)`;
};

function fillSelect(select, values, allLabel) {
  select.innerHTML = '';
  const all = document.createElement('option');
  all.value = '';
  all.textContent = allLabel;
  select.appendChild(all);
  for (const v of values) {
    const o = document.createElement('option');
    o.value = v;
    o.textContent = v;
    select.appendChild(o);
  }
}

function card(d) {
  const v = verdictOf(d);
  const pct = discountOf(d);
  const el = document.createElement('article');
  el.className = 'card';
  el.innerHTML = `
    <div class="card-top">
      <span class="cat"></span>
      <span class="discount">−${pct}%</span>
    </div>
    <h3></h3>
    <p class="store-line">at <strong></strong></p>
    <div class="prices">
      <span class="sale">${money(d.salePrice)}</span>
      <span class="usual">${money(d.usualPrice)}</span>
      <span class="saving">save ${money(savingOf(d))}</span>
    </div>
    <div><span class="badge ${v.cls}">${v.label}</span></div>
    ${d.note ? '<p class="note"></p>' : ''}
    <p class="meta"><time datetime="${d.checkedAt}"></time><br>via <span class="src"></span></p>
    <div class="spacer"></div>
    <a class="deal-link" target="_blank" rel="noopener noreferrer">View deal at <span class="store-name"></span></a>`;
  el.querySelector('.cat').textContent = d.category;
  el.querySelector('h3').textContent = d.product;
  el.querySelector('.store-line strong').textContent = d.store;
  if (d.note) el.querySelector('.note').textContent = d.note;
  el.querySelector('time').textContent = fmtChecked(d.checkedAt);
  el.querySelector('.src').textContent = d.source;
  el.querySelector('.store-name').textContent = d.store;
  const a = el.querySelector('.deal-link');
  a.href = d.link;
  a.setAttribute('aria-label', `View ${d.product} at ${d.store} (opens in a new tab)`);
  return el;
}

function currentFilters() {
  return {
    q: $('q').value.trim().toLowerCase(),
    cat: $('cat').value,
    store: $('store').value,
    min: Number($('min').value || 0),
    verdict: $('verdict').value,
    sort: $('sort').value,
  };
}

function apply() {
  const f = currentFilters();
  let list = DEALS.filter((d) => {
    if (f.cat && d.category !== f.cat) return false;
    if (f.store && d.store !== f.store) return false;
    if (discountOf(d) < f.min) return false;
    if (f.verdict && verdictOf(d).key !== f.verdict) return false;
    if (f.q) {
      const hay = `${d.product} ${d.store} ${d.category}`.toLowerCase();
      if (!hay.includes(f.q)) return false;
    }
    return true;
  });

  const by = {
    discount: (a, b) => discountOf(b) - discountOf(a),
    saving: (a, b) => savingOf(b) - savingOf(a),
    'price-asc': (a, b) => a.salePrice - b.salePrice,
    'price-desc': (a, b) => b.salePrice - a.salePrice,
    name: (a, b) => a.product.localeCompare(b.product),
  };
  list = list.sort(by[f.sort] ?? by.discount);

  const grid = $('grid');
  grid.innerHTML = '';
  for (const d of list) grid.appendChild(card(d));
  $('empty').hidden = list.length !== 0;
  $('result-count').textContent =
    `Showing ${list.length} of ${DEALS.length} checked deals` +
    (f.min ? ` at ${f.min}% off or more` : '') + '.';
}

function renderStats() {
  const stores = new Set(DEALS.map((d) => d.store)).size;
  const avg = Math.round(DEALS.reduce((s, d) => s + discountOf(d), 0) / DEALS.length);
  const totalSaving = DEALS.reduce((s, d) => s + savingOf(d), 0);
  const recordLows = DEALS.filter((d) => verdictOf(d).key === 'record').length;
  $('stats').innerHTML = `
    <div><dt>Deals checked</dt><dd>${DEALS.length}</dd></div>
    <div><dt>Stores</dt><dd>${stores}</dd></div>
    <div><dt>Average cut</dt><dd>${avg}%</dd></div>
    <div><dt>Record lows</dt><dd>${recordLows}</dd></div>
    <div><dt>Total savings listed</dt><dd>${money(Math.round(totalSaving))}</dd></div>`;
}

// Initial state can come from the URL (?q=oled&cat=TVs&store=Amazon&min=40&
// verdict=record&sort=saving) — handy for sharing a filtered view.
function applyUrlParams() {
  const p = new URLSearchParams(location.search);
  if (p.get('q')) $('q').value = p.get('q');
  if (p.get('cat')) $('cat').value = p.get('cat');
  if (p.get('store')) $('store').value = p.get('store');
  if (p.get('min')) $('min').value = p.get('min');
  if (p.get('verdict')) $('verdict').value = p.get('verdict');
  if (p.get('sort')) $('sort').value = p.get('sort');
}

fillSelect($('cat'), [...new Set(DEALS.map((d) => d.category))].sort(), 'All categories');
fillSelect($('store'), [...new Set(DEALS.map((d) => d.store))].sort(), 'All stores');
applyUrlParams();
renderStats();
apply();

for (const id of ['q', 'cat', 'store', 'min', 'verdict', 'sort']) {
  $(id).addEventListener('input', apply);
  $(id).addEventListener('change', apply);
}
