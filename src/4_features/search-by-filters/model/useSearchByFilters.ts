import type { SearchFilters } from '@features/search-by-filters/types';
import { useState, type ChangeEvent } from 'react';
import { useSearchParams } from 'react-router-dom';

const useSearchByFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState<SearchFilters>({
    search: searchParams.get('q') || '',
    sort: searchParams.get('sort') || undefined,
    filters: searchParams.getAll('subject'),
  });

  const isValid = Boolean(filters.filters.length > 0 && filters.sort && filters.search.length >= 3);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    if (!isValid) return;

    e.preventDefault();

    setSearchParams(() => {
      const params = new URLSearchParams();
      params.set('q', filters.search);
      if (filters.sort) params.set('sort', filters.sort);
      filters.filters.forEach((filter) => {
        params.append('subject', filter);
      });
      params.set('page', '1');

      return params;
    });
  };

  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.currentTarget.value;
    const formattedValue = value
      .trimStart()
      .replace(/[^A-Z0-9-\s]/gi, '')
      .replace(/\s{2,}/g, ' ');

    setFilters((prev) => {
      return { ...prev, search: formattedValue };
    });
  };

  const handleSelect = (option: SearchFilters['sort']) => {
    setFilters((prev) => {
      return { ...prev, sort: option };
    });
  };

  const handleFilter = (option: SearchFilters['filters'][number]) => {
    setFilters((prev) => ({
      ...prev,
      filters: prev.filters.includes(option)
        ? prev.filters.filter((filter) => filter !== option)
        : [...prev.filters, option],
    }));
  };

  return { filters, handleInput, handleSelect, handleFilter, handleSubmit, isValid };
};

export default useSearchByFilters;
