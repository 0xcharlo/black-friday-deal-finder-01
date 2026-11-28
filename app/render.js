// HTML for every page of the finder, built from the deal data. Every value
// is escaped before it goes into the page, and links to stores are plain
// <a href> links — the site itself loads nothing from the network.

import { discountOf, savingOf, totals } from './filters.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\.00$/, '')}`;

export const SIGNAL_LABEL = { 'new-low': 'New low', strong: 'Strong price', routine: 'Routine sale' };
export const SIGNAL_BLURB = {
  'new-low': 'The lowest price we could verify for this product.',
  strong: 'A genuinely good price — well under its usual price.',
  routine: 'A real discount, but small or common — check before you buy.',
};

const CATEGORY_ICON = {
  TVs: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8"/></svg>',
  Laptops: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="11" rx="1"/><path d="M2 19h20"/></svg>',
  Headphones: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14a8 8 0 0 1 16 0"/><rect x="2" y="13" width="4" height="7" rx="1"/><rect x="18" y="13" width="4" height="7" rx="1"/></svg>',
  Earbuds: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="14" r="4"/><circle cx="16" cy="14" r="4"/><path d="M8 10V6M16 10V6"/></svg>',
  Watches: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="6" width="8" height="12" rx="3"/><path d="M10 6V3M14 6V3M10 21v-3M14 21v-3"/></svg>',
  Home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/></svg>',
  'Smart Home': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/><circle cx="12" cy="14" r="2"/></svg>',
  Kitchen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v3H4z"/><path d="M6 7v9a4 4 0 0 0 4 4h4a4 4 0 0 0 4-4V7"/></svg>',
  Gaming: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v4M5 13h4"/><circle cx="16" cy="11" r="1"/><circle cx="18.5" cy="14" r="1"/></svg>',
  Fashion: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3 4 6l2 4 3-1v12h6V9l3 1 2-4-5-3a3 3 0 0 1-6 0z"/></svg>',
  Toys: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="8" width="18" height="10" rx="2"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="16.5" cy="18" r="1.8"/><path d="M3 12h18"/></svg>',
  Reading: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>',
  Accessories: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',
};

export function iconFor(category) {
  return CATEGORY_ICON[category] || CATEGORY_ICON.Accessories;
}

export function signalBadge(d) {
  return `<span class="signal signal-${d.signal}" title="${escape(SIGNAL_BLURB[d.signal])}">${SIGNAL_LABEL[d.signal]}</span>`;
}

export function priceBlock(d) {
  return `<p class="price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s>
    <span class="off">${discountOf(d)}% off</span></p>
    <p class="save">You save ${usd(savingOf(d))}</p>`;
}

export function card(d) {
  return `<article class="card" data-id="${escape(d.id)}">
  <div class="card-top"><span class="cat">${iconFor(d.category)}${escape(d.category)}</span>${signalBadge(d)}</div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="store">${escape(d.store)}</p>
  ${priceBlock(d)}
  <p class="evidence">${escape(d.evidence)}</p>
  <p class="meta">Checked ${escape(d.checked)} · Source: ${escape(d.source)}</p>
  <p class="actions"><a class="buy" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a>
  <a class="details" href="#/deal/${encodeURIComponent(d.id)}">Details</a></p>
</article>`;
}

export function toolbar(state, categories, stores) {
  const chip = (group, value, label, current) =>
    `<button type="button" data-group="${group}" data-value="${escape(value)}" class="${current === value ? 'on' : ''}" aria-pressed="${current === value}">${escape(label)}</button>`;
  return `<section class="toolbar" aria-label="Search and filter deals">
  <label class="search">Search deals
    <input id="q" type="search" placeholder="Try “AirPods”, “TV”, “Dyson”…" value="${escape(state.query)}" autocomplete="off">
  </label>
  <div class="groups">
    <div class="group"><span>Category</span><div class="chips" id="cat-chips">
      ${chip('category', 'All', 'All', state.category)}${categories.map((c) => chip('category', c, c, state.category)).join('')}
    </div></div>
    <div class="group"><span>Store</span><div class="chips" id="store-chips">
      ${chip('store', 'All', 'All', state.store)}${stores.map((s) => chip('store', s, s, state.store)).join('')}
    </div></div>
    <div class="group"><span>Discount</span><div class="chips" id="off-chips">
      ${chip('minDiscount', '0', 'Any', String(state.minDiscount))}
      ${chip('minDiscount', '30', '30%+', String(state.minDiscount))}
      ${chip('minDiscount', '50', '50%+', String(state.minDiscount))}
    </div></div>
    <div class="group"><span>Deal signal</span><div class="chips" id="signal-chips">
      ${chip('signal', 'All', 'All', state.signal)}
      ${chip('signal', 'new-low', 'New low', state.signal)}
      ${chip('signal', 'strong', 'Strong price', state.signal)}
      ${chip('signal', 'routine', 'Routine sale', state.signal)}
    </div></div>
    <div class="group"><span>Sort by</span><div class="chips" id="sort-chips">
      ${chip('sort', 'signal', 'Best deals first', state.sort)}
      ${chip('sort', 'discount', 'Biggest % off', state.sort)}
      ${chip('sort', 'saving', 'Biggest $ saving', state.sort)}
      ${chip('sort', 'price', 'Lowest price', state.sort)}
    </div></div>
  </div>
</section>`;
}

export function listPage(deals, shown, state, categories, stores) {
  const t = totals(deals);
  const shownTotal = totals(shown);
  return `<section class="hero">
  <p class="kicker">Black Friday · 27 Nov 2026 · Cyber Monday 30 Nov</p>
  <h1>Real Black Friday deals, checked today.</h1>
  <p class="lede">Every price was read on the store’s own page or in a deals source that
  names the store — on 27 November 2026. Each deal carries an honest verdict:
  a <strong>new low</strong>, a <strong>strong price</strong>, or a <strong>routine sale</strong>, with the evidence for it.</p>
  <ul class="stats">
    <li><strong>${t.count}</strong> deals checked</li>
    <li><strong>${t.lows}</strong> new lows</li>
    <li><strong>${t.avg}%</strong> average discount</li>
    <li><strong>$${t.saved.toLocaleString('en-US')}</strong> total savings if you bought one of each</li>
  </ul>
</section>
${toolbar(state, categories, stores)}
<p class="count" id="count" aria-live="polite">Showing ${shown.length} of ${deals.length} deals${shownTotal.saved ? ` · $${shownTotal.saved.toLocaleString('en-US')} combined saving` : ''}</p>
<div class="grid" id="grid">${shown.map(card).join('') || '<p class="empty">No deal matches those filters. Loosen the filters or try another search.</p>'}</div>
<section class="how">
  <h2>How a deal earns its verdict</h2>
  <ul>
    <li><strong>New low</strong> — the lowest price we could verify for that product, from price-history tracking or the source’s own check.</li>
    <li><strong>Strong price</strong> — a genuinely good cut on a current product, well under its usual price.</li>
    <li><strong>Routine sale</strong> — a real discount, but small, or one this product gets often. The evidence line says so plainly.</li>
  </ul>
  <p>Prices move fast on Black Friday — always confirm the price at the store before you pay. Sale end dates are the ones the stores published.</p>
</section>`;
}

export function dealPage(d, others) {
  return `<p class="back"><a href="#/">← All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="cat">${iconFor(d.category)}${escape(d.category)}</span>${signalBadge(d)}</div>
  <h1>${escape(d.title)}</h1>
  <p class="store">${escape(d.brand)} · ${escape(d.store)}</p>
  ${priceBlock(d)}
  <dl class="facts">
    <dt>Deal verdict</dt><dd><strong>${SIGNAL_LABEL[d.signal]}</strong> — ${escape(SIGNAL_BLURB[d.signal])}</dd>
    <dt>Evidence</dt><dd>${escape(d.evidence)}</dd>
    ${d.note ? `<dt>Worth knowing</dt><dd>${escape(d.note)}</dd>` : ''}
    <dt>Price checked</dt><dd>${escape(d.checked)} (Black Friday, 27 Nov 2026)</dd>
    <dt>Price read in</dt><dd><a href="${escape(d.sourceUrl)}" target="_blank" rel="noopener">${escape(d.source)}</a></dd>
    <dt>Sale ends</dt><dd>${escape(d.ends)}</dd>
  </dl>
  <p class="actions"><a class="buy big" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a></p>
  <p class="fine">Prices can change or sell out. The price on the store’s page is the one that counts.</p>
</article>
${others.length ? `<section class="more"><h2>More ${escape(d.category)} deals</h2><div class="grid">${others.map(card).join('')}</div></section>` : ''}`;
}

export function missingPage() {
  return `<h1>That deal isn’t here</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
