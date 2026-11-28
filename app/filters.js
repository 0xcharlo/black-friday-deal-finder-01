// Filtering and sorting for the deal list. Pure functions over the deals in
// data.js: no DOM here, so the rules are easy to test and to read.

export const discountOf = (d) => Math.round((1 - d.price / d.was) * 100);
export const savingOf = (d) => Math.round((d.was - d.price) * 100) / 100;

const SIGNAL_RANK = { 'new-low': 0, strong: 1, routine: 2 };

export function emptyState() {
  return { query: '', category: 'All', store: 'All', minDiscount: 0, signal: 'All', sort: 'signal' };
}

export function applyFilters(deals, state) {
  const q = state.query.trim().toLowerCase();
  const shown = deals.filter((d) => {
    if (q !== '') {
      const hay = `${d.title} ${d.brand} ${d.store} ${d.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (discountOf(d) < state.minDiscount) return false;
    if (state.signal !== 'All' && d.signal !== state.signal) return false;
    return true;
  });
  return sortDeals(shown, state.sort);
}

export function sortDeals(shown, sort) {
  const list = [...shown];
  if (sort === 'discount') list.sort((a, b) => discountOf(b) - discountOf(a) || savingOf(b) - savingOf(a));
  else if (sort === 'price') list.sort((a, b) => a.price - b.price || discountOf(b) - discountOf(a));
  else if (sort === 'saving') list.sort((a, b) => savingOf(b) - savingOf(a));
  else list.sort((a, b) => SIGNAL_RANK[a.signal] - SIGNAL_RANK[b.signal] || discountOf(b) - discountOf(a));
  return list;
}

export function totals(deals) {
  const saved = deals.reduce((sum, d) => sum + (d.was - d.price), 0);
  const avg = deals.length === 0 ? 0 : Math.round(deals.reduce((sum, d) => sum + discountOf(d), 0) / deals.length);
  const lows = deals.filter((d) => d.signal === 'new-low').length;
  return { count: deals.length, saved: Math.round(saved), avg, lows };
}
