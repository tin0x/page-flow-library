import type { SearchFilters } from '@features/search-by-filters/types';
import { useState, type ChangeEvent } from 'react';
import { useSearchParams } from 'react-router-dom';

const useSearchByFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState<SearchFilters>({
    search: searchParams.get('q') || '',
    sort: searchParams.get('sort') || 'relevance',
    filters: searchParams.getAll('subject'),
  });

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSearchParams(() => {
      const params = new URLSearchParams();
      params.set('q', filters.search);
      params.set('sort', filters.sort);
      filters.filters.forEach((filter) => {
        params.append('subject', filter);
      });

      return params;
    });
  };

  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => {
      return { ...prev, search: e.currentTarget.value };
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

  return { filters, handleInput, handleSelect, handleFilter, handleSubmit };
};

export default useSearchByFilters;
