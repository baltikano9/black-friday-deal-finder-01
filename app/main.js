// Lowball's entry point: reads the route from the hash, fills the finder's controls and draws the views.
//   #/?q=…&cat=…&store=…&min=…&sig=…&sort=…   the finder, filtered and sorted
//   #/deal/<id>                                one deal, with its evidence
// window.__shotReady is true once a view is on screen, so a screenshot script knows when to capture.

import { DEALS, SIGNALS } from './data.js';
import {
  EMPTY_STATE, MIN_DISCOUNTS, SORTS, countBy, filterDeals, isFiltered, readState, sortDeals, uniqueSorted, writeState,
} from './filters.js';
import { dealCard, detailView, emptyResults, notFoundView } from './render.js';

const $ = (id) => document.getElementById(id);
const CATEGORIES = uniqueSorted(DEALS, 'category');
const STORES = uniqueSorted(DEALS, 'store');
let state = { ...EMPTY_STATE };

function fillTally() {
  const lows = DEALS.filter((d) => d.signal === 'NEW LOW').length;
  const avg = Math.round(DEALS.reduce((s, d) => s + d.discountPct, 0) / DEALS.length);
  const items = [
    [DEALS.length, 'deals checked'],
    [STORES.length, 'stores'],
    [lows, 'new lows'],
    [`${avg}%`, 'avg. off'],
  ];
  $('tally').innerHTML = items.map(([n, label]) => `<div><dt>${label}</dt><dd>${n}</dd></div>`).join('');
}

const option = (value, label, selected) =>
  `<option value="${value}"${selected ? ' selected' : ''}>${label}</option>`;

function fillControls() {
  const stores = countBy(DEALS, state, 'store', STORES);
  $('store').innerHTML =
    option('', `All ${STORES.length} stores`, !state.store) +
    STORES.map((s) => option(s, `${s} (${stores[s]})`, state.store === s)).join('');
  $('min').innerHTML = MIN_DISCOUNTS.map((m) => option(m, m ? `${m}% off or more` : 'Any discount', state.min === m)).join('');
  $('sort').innerHTML = Object.entries(SORTS).map(([k, label]) => option(k, label, state.sort === k)).join('');

  const cats = countBy(DEALS, state, 'cat', CATEGORIES);
  const all = filterDeals(DEALS, { ...state, cat: '' }).length;
  $('cats').innerHTML =
    chip('cat', '', 'All', all, !state.cat) + CATEGORIES.map((c) => chip('cat', c, c, cats[c], state.cat === c)).join('');

  const sigs = countBy(DEALS, state, 'sig', Object.keys(SIGNALS));
  $('sigs').innerHTML =
    `<span class="chips-label">Verdict</span>` +
    Object.keys(SIGNALS).map((s) => chip('sig', s, s, sigs[s], state.sig === s, 'sig-' + s.toLowerCase().replace(/\s+/g, '-'))).join('');
}

function chip(key, value, label, n, on, extra = '') {
  const tip = key === 'sig' ? ` title="${SIGNALS[value].blurb}"` : '';
  return `<button type="button" class="chip ${extra}${on ? ' on' : ''}" data-key="${key}" data-value="${value}" aria-pressed="${on}"${tip}${n || on ? '' : ' disabled'}>${label}<span class="n">${n}</span></button>`;
}

function drawResults() {
  const shown = sortDeals(filterDeals(DEALS, state), state.sort);
  $('grid').innerHTML = shown.length ? shown.map(dealCard).join('') : emptyResults();
  const what = isFiltered(state) ? `${shown.length} of ${DEALS.length} deals match` : `All ${DEALS.length} deals`;
  $('count').innerHTML = `<strong>${what}</strong> · sorted by ${SORTS[state.sort].toLowerCase()}`;
  $('reset').hidden = !isFiltered(state);
}

// Change the state from a control: redraw in place and record it in the hash without a reroute.
function update(patch) {
  state = { ...state, ...patch };
  history.replaceState(null, '', writeState(state));
  fillControls();
  drawResults();
}

function showFinder(query) {
  state = readState(query);
  $('detail').hidden = true;
  $('finder').hidden = false;
  document.title = 'Lowball · Black Friday deals, honestly graded';
  $('q').value = state.q; // only on a route change, never while the shopper is typing
  fillControls();
  drawResults();
}

function showDeal(id) {
  const deal = DEALS.find((d) => d.id === id);
  const related = deal ? sortDeals(DEALS.filter((d) => d.category === deal.category && d.id !== deal.id), 'signal').slice(0, 3) : [];
  $('finder').hidden = true;
  $('detail').hidden = false;
  $('detail').innerHTML = deal ? detailView(deal, related) : notFoundView();
  document.title = deal ? `${deal.product} at ${deal.store} · Lowball` : 'Deal not found · Lowball';
}

function route() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const deal = hash.match(/^#\/deal\/([^/?#]+)/);
  if (deal) {
    showDeal(decodeURIComponent(deal[1]));
    window.scrollTo(0, 0);
  } else {
    showFinder(hash.includes('?') ? hash.slice(hash.indexOf('?') + 1) : '');
  }
  window.__shotReady = true;
}

function wireControls() {
  let typing;
  $('q').addEventListener('input', (e) => {
    clearTimeout(typing);
    typing = setTimeout(() => update({ q: e.target.value }), 120);
  });
  $('store').addEventListener('change', (e) => update({ store: e.target.value }));
  $('min').addEventListener('change', (e) => update({ min: Number(e.target.value) }));
  $('sort').addEventListener('change', (e) => update({ sort: e.target.value }));
  for (const box of [$('cats'), $('sigs')]) {
    box.addEventListener('click', (e) => {
      const b = e.target.closest('button.chip');
      if (!b) return;
      const { key, value } = b.dataset;
      update({ [key]: state[key] === value ? '' : value });
    });
  }
  $('reset').addEventListener('click', () => {
    $('q').value = '';
    update({ ...EMPTY_STATE, sort: state.sort });
  });
}

fillTally();
wireControls();
window.addEventListener('hashchange', route);
route();
