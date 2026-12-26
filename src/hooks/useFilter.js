import { useState } from 'react';

export const FILTERS = ['all', 'active', 'completed'];

const readFilter = () => {
  const filter = new URLSearchParams(window.location.search).get('filter');
  return FILTERS.includes(filter) ? filter : 'all';
};

/** The filter lives in the URL (?filter=active), so it survives a refresh and can be bookmarked. */
export function useFilter() {
  const [filter, setFilterState] = useState(readFilter);

  const setFilter = (next) => {
    const url = new URL(window.location.href);
    if (next === 'all') url.searchParams.delete('filter');
    else url.searchParams.set('filter', next);
    window.history.replaceState(window.history.state, '', url);
    setFilterState(next);
  };

  return [filter, setFilter];
}
