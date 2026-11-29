// Resultados de /search?q= y /<término>, con índice diferido y paginación.
import { searchIndex, type SearchOrder } from '../../domain/search/search.ts';
import type { SearchIndexEntry } from '../../domain/search/index.ts';
import { itemHtml } from './item-html.ts';
import { clearDestination, termFromPathname } from './term-route.ts';
import { wirePagination, type Pager } from './search-pagination.ts';
import { statusMessage, writeStatus } from './search-status.ts';
import { INDEX_ERROR_MESSAGE, loadSearchIndex, withSearchIndex, type IndexLoader } from './index-loader.ts';
import { resetQuery } from '../search-bar/search-bar.ts';
export function queryTerm(search: string): string {
  return new URLSearchParams(search).get('q')?.trim() ?? '';
}
export function removeQueryParam(search: string, name: string): string {
  const params = new URLSearchParams(search);
  params.delete(name);
  return params.toString();
}
export function pageLabel(page: number, totalPages: number): string {
  return `Página ${page} de ${totalPages}`;
}
export function initSearchResults(load: IndexLoader = loadSearchIndex): void {
  const root = document.querySelector('.search-results');
  if (root === null) return;
  const { pathname, search } = window.location;
  const q = queryTerm(search);
  const term = q !== '' ? q : termFromPathname(pathname);
  wireClear(root, document.title, q !== '');
  if (term === '') return void toggle('guide', true);
  document.title = `Búsqueda: ${term}`;
  const order: SearchOrder = q !== '' ? 'desc' : 'asc';
  const isCurrent = () => root === document.querySelector('.search-results')
    && window.location.pathname === pathname && window.location.search === search;
  withSearchIndex((index) => {
    if (!isCurrent()) return;
    const pager: Pager = { page: 1, render: (page) => { pager.page = renderSearch(term, index, page, order); } };
    wirePagination(pager);
    pager.render(1);
  }, () => {
    if (isCurrent()) writeStatus(root, INDEX_ERROR_MESSAGE);
  }, load);
}
function renderSearch(
  term: string,
  index: SearchIndexEntry[],
  page: number,
  order: SearchOrder,
): number {
  const data = searchIndex(index, term, page, order);
  toggle('guide', false);
  // REQ-36-06: el estado se anuncia en cada render y cambio de página.
  writeStatus(document.querySelector('.search-results'), statusMessage(data.total, term, data.page, data.totalPages));
  if (data.total === 0) {
    const termNode = document.querySelector('[data-search-term]');
    if (termNode !== null) termNode.textContent = term;
    toggle('empty', true);
    return data.page;
  }
  toggle('empty', false);
  const list = document.querySelector('[data-search-list]');
  if (list !== null) {
    list.innerHTML = data.results.map(itemHtml).join('');
    toggle('list', true);
  }
  const label = document.querySelector('[data-search-page-label]');
  if (label !== null) label.textContent = pageLabel(data.page, data.totalPages);
  toggle('pagination', data.totalPages > 1);
  document.querySelector('[data-search-prev]')?.toggleAttribute('disabled', data.page <= 1);
  document.querySelector('[data-search-next]')?.toggleAttribute('disabled', data.page >= data.totalPages);
  return data.page;
}
function wireClear(root: Element, baseTitle: string, fromQuery: boolean): void {
  const bar = document.querySelector('[data-search-bar]');
  if (fromQuery) {
    bar?.querySelector('[data-search-clear]')?.addEventListener('click', () => clearSearchResults(baseTitle));
  }
  root.querySelector('[data-search-results-clear]')?.addEventListener('click', () => {
    if (!fromQuery) return window.location.assign(clearDestination(window.location.pathname));
    if (bar !== null) resetQuery(bar);
    clearSearchResults(baseTitle);
  });
}

export function clearSearchResults(baseTitle: string): void {
  const { pathname, search, hash } = window.location;
  const rest = removeQueryParam(search, 'q');
  window.history.replaceState(window.history.state, '', `${pathname}${rest ? `?${rest}` : ''}${hash}`);
  document.title = baseTitle;
  for (const name of ['empty', 'list', 'pagination']) toggle(name, false);
  toggle('guide', true);
  writeStatus(document.querySelector('.search-results'), '');
}
function toggle(name: string, visible: boolean): void {
  document.querySelector(`[data-search-${name}]`)?.toggleAttribute('hidden', !visible);
}
