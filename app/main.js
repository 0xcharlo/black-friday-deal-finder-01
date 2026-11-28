// Entry point: hash routes and the filter controls.
//
//   #/            the deal list, with search and filters
//   #/deal/<id>   one deal, with its evidence and source
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals, categories, stores } from './data.js';
import { applyFilters, emptyState } from './filters.js';
import { listPage, dealPage, missingPage, card } from './render.js';

const app = document.getElementById('app');
const state = emptyState();

function renderList() {
  const shown = applyFilters(deals, state);
  app.innerHTML = listPage(deals, shown, state, categories, stores);
  document.title = 'Black Friday Beacon — real deals, checked 27 Nov 2026';
  wireList();
}

function refreshGrid() {
  const shown = applyFilters(deals, state);
  const grid = document.getElementById('grid');
  const count = document.getElementById('count');
  if (grid) grid.innerHTML = shown.map(card).join('') || '<p class="empty">No deal matches those filters. Loosen the filters or try another search.</p>';
  if (count) {
    const saved = shown.reduce((sum, d) => sum + (d.was - d.price), 0);
    count.textContent = `Showing ${shown.length} of ${deals.length} deals${saved ? ` · $${Math.round(saved).toLocaleString('en-US')} combined saving` : ''}`;
  }
}

function wireList() {
  const search = document.getElementById('q');
  if (search) {
    search.addEventListener('input', () => {
      state.query = search.value;
      refreshGrid();
    });
  }
  app.querySelectorAll('.chips button').forEach((button) => {
    button.addEventListener('click', () => {
      const group = button.dataset.group;
      const value = button.dataset.value;
      if (group === 'minDiscount') state.minDiscount = Number(value);
      else state[group] = value;
      button.parentElement.querySelectorAll('button').forEach((b) => {
        const on = b === button;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      refreshGrid();
    });
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    if (found) {
      const others = deals.filter((d) => d.category === found.category && d.id !== found.id).slice(0, 3);
      document.title = `${found.title} | Black Friday Beacon`;
      app.innerHTML = dealPage(found, others);
    } else {
      document.title = 'Deal not found | Black Friday Beacon';
      app.innerHTML = missingPage();
    }
  } else {
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
