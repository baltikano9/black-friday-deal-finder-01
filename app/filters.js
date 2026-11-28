// Finder state, and the pure functions that filter and sort deals with it. No DOM in this file.
// The state lives in the hash (#/?q=oled&cat=TVs&store=Best+Buy&min=40&sig=NEW+LOW&sort=discount),
// so every filtered view has a URL you can share or bookmark.

import { SIGNALS } from './data.js';

export const SORTS = {
  signal: 'Best verdict first',
  discount: 'Biggest discount',
  saved: 'Most dollars saved',
  price: 'Lowest price',
};

export const MIN_DISCOUNTS = [0, 20, 30, 40, 50, 60];

export const EMPTY_STATE = { q: '', cat: '', store: '', min: 0, sig: '', sort: 'signal' };

export function readState(query) {
  const p = new URLSearchParams(query);
  const min = Number(p.get('min'));
  const sort = p.get('sort');
  return {
    q: p.get('q') ?? '',
    cat: p.get('cat') ?? '',
    store: p.get('store') ?? '',
    min: MIN_DISCOUNTS.includes(min) ? min : 0,
    sig: SIGNALS[p.get('sig')] ? p.get('sig') : '',
    sort: SORTS[sort] ? sort : 'signal',
  };
}

export function writeState(state) {
  const p = new URLSearchParams();
  for (const [key, value] of Object.entries(state)) {
    if (value && value !== EMPTY_STATE[key]) p.set(key, String(value));
  }
  const query = p.toString();
  return query ? `#/?${query}` : '#/';
}

export const isFiltered = (s) => Boolean(s.q || s.cat || s.store || s.min || s.sig);

export const dollarsSaved = (d) => Math.round((d.usualPrice - d.salePrice) * 100) / 100;

function matchesSearch(deal, q) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const hay = `${deal.product} ${deal.store} ${deal.category} ${deal.signal}`.toLowerCase();
  return words.every((w) => hay.includes(w));
}

export function filterDeals(deals, s) {
  return deals.filter(
    (d) =>
      (!s.cat || d.category === s.cat) &&
      (!s.store || d.store === s.store) &&
      d.discountPct >= s.min &&
      (!s.sig || d.signal === s.sig) &&
      matchesSearch(d, s.q),
  );
}

const BY = {
  signal: (a, b) => SIGNALS[b.signal].rank - SIGNALS[a.signal].rank || b.discountPct - a.discountPct,
  discount: (a, b) => b.discountPct - a.discountPct || a.salePrice - b.salePrice,
  saved: (a, b) => dollarsSaved(b) - dollarsSaved(a),
  price: (a, b) => a.salePrice - b.salePrice,
};

export const sortDeals = (deals, sort) => [...deals].sort(BY[sort] ?? BY.signal);

// How many deals each option would show if picked, with the other filters kept as they are.
export function countBy(deals, s, key, values) {
  const counts = {};
  for (const v of values) counts[v] = filterDeals(deals, { ...s, [key]: v }).length;
  return counts;
}

export const uniqueSorted = (deals, key) => [...new Set(deals.map((d) => d[key]))].sort((a, b) => a.localeCompare(b));
