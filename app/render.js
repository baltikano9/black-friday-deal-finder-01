// HTML builders for Lowball's views: deal cards, the deal detail page and the empty state.
// Every value from the data is escaped before it goes into the page.

import { SIGNALS } from './data.js';
import { dollarsSaved } from './filters.js';

const esc = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const usd = (n) =>
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function shortDate(iso, withYear = true) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]}${withYear ? ` ${y}` : ''}`;
}

const sigClass = (signal) => 'sig-' + signal.toLowerCase().replace(/\s+/g, '-');

export const verdictBadge = (signal) => `<span class="badge ${sigClass(signal)}">${esc(signal)}</span>`;

const storeButton = (d, label = `Go to ${d.store}`) =>
  `<a class="cta" href="${esc(d.url)}" target="_blank" rel="noopener noreferrer">${esc(label)} <span aria-hidden="true">↗</span></a>`;

const checkedLine = (d) =>
  `<p class="checked"><span class="dot" aria-hidden="true"></span>Checked ${esc(shortDate(d.checkedAt))} · ${esc(d.checkedTime)} <span class="via">via ${esc(d.sourceName.replace(/ \(.*\)$/, ''))}</span></p>`;

export function dealCard(d) {
  return `<li class="card ${sigClass(d.signal)}">
  <div class="card-top">${verdictBadge(d.signal)}<span class="cat">${esc(d.category)}</span></div>
  <h3 class="card-title"><a href="#/deal/${encodeURIComponent(d.id)}">${esc(d.product)}</a></h3>
  <p class="store">at <strong>${esc(d.store)}</strong></p>
  <div class="prices">
    <span class="now">${usd(d.salePrice)}</span>
    <span class="was"><span class="sr-only">usually </span><s>${usd(d.usualPrice)}</s></span>
    <span class="off">−${d.discountPct}%</span>
  </div>
  <p class="note">${esc(d.signalNote)}</p>
  ${checkedLine(d)}
  <div class="card-actions">${storeButton(d)}<a class="more" href="#/deal/${encodeURIComponent(d.id)}">Evidence</a></div>
</li>`;
}

export function emptyResults() {
  return `<li class="empty"><p><strong>No deal matches all of these filters.</strong></p><p>Try a lower minimum discount, or clear the filters to see all deals.</p></li>`;
}

// A bar per known price, scaled to the usual price, so the shopper can see where today's price sits.
function priceTrail(d) {
  const rows = [
    ...d.trail.map((t) => ({ ...t, today: false })),
    { date: d.checkedAt, price: d.salePrice, where: `${d.store}, this deal`, today: true },
  ].sort((a, b) => a.date.localeCompare(b.date) || Number(a.today) - Number(b.today));
  const top = Math.max(d.usualPrice, ...rows.map((r) => r.price));
  const bar = (price) => Math.max(4, Math.round((price / top) * 100));
  const lowest = Math.min(...rows.map((r) => r.price));
  return `<ol class="trail">
  <li class="trail-row usual"><span class="t-date">Usual</span><span class="t-bar"><i style="width:${bar(d.usualPrice)}%"></i></span><span class="t-price">${usd(d.usualPrice)}</span><span class="t-where">Usual price shown by the source</span></li>
  ${rows
    .map(
      (r) => `<li class="trail-row${r.today ? ' today' : ''}${r.price === lowest ? ' lowest' : ''}"><span class="t-date">${esc(shortDate(r.date, !r.date.startsWith('2026')))}</span><span class="t-bar"><i style="width:${bar(r.price)}%"></i></span><span class="t-price">${usd(r.price)}</span><span class="t-where">${esc(r.where)}${r.price === lowest ? ' · lowest seen' : ''}</span></li>`,
    )
    .join('')}
</ol>`;
}

export function detailView(d, related) {
  const sig = SIGNALS[d.signal];
  return `<p class="crumbs"><a href="#/">← All deals</a> <span aria-hidden="true">/</span> ${esc(d.category)}</p>
<article class="deal ${sigClass(d.signal)}">
  <header class="deal-head">
    <div class="card-top">${verdictBadge(d.signal)}<span class="cat">${esc(d.category)}</span></div>
    <h1>${esc(d.product)}</h1>
    <p class="store">Sold by <strong>${esc(d.store)}</strong></p>
  </header>
  <div class="deal-body">
    <section class="pricebox" aria-label="Price">
      <div class="prices big">
        <span class="now">${usd(d.salePrice)}</span>
        <span class="off">−${d.discountPct}%</span>
      </div>
      <p class="was-line">Usually <s>${usd(d.usualPrice)}</s>, so you save <strong>${usd(dollarsSaved(d))}</strong></p>
      ${d.condition ? `<p class="condition"><strong>Good to know:</strong> ${esc(d.condition)}</p>` : ''}
      ${storeButton(d, `Buy at ${d.store}`)}
      <dl class="facts">
        <dt>Price checked</dt><dd>${esc(shortDate(d.checkedAt))}, ${esc(d.checkedTime)}</dd>
        <dt>Price read at</dt><dd>${esc(d.sourceName)}<br><span class="mono">${esc(d.sourceUrl)}</span></dd>
        <dt>Store page</dt><dd class="mono">${esc(d.url.replace(/^https:\/\/(www\.)?/, ''))}</dd>
      </dl>
    </section>
    <section class="verdict" aria-label="Is it really a deal?">
      <h2>Is it really a deal?</h2>
      <p class="verdict-line">${verdictBadge(d.signal)} <span>${esc(sig.blurb)}</span></p>
      <p class="evidence">${esc(d.signalNote)}</p>
      <h3>Price trail</h3>
      ${priceTrail(d)}
      <p class="small">Earlier prices come from dated Slickdeals posts found on 28 Nov 2026. Some are from other stores, and each row names its store.</p>
    </section>
  </div>
</article>
${
  related.length
    ? `<section class="related"><h2>More in ${esc(d.category)}</h2><ol class="grid">${related.map(dealCard).join('')}</ol></section>`
    : ''
}`;
}

export function notFoundView() {
  return `<p class="crumbs"><a href="#/">← All deals</a></p><div class="empty"><h1>That deal isn’t here</h1><p>The link may be old. <a href="#/">See all deals</a>.</p></div>`;
}
