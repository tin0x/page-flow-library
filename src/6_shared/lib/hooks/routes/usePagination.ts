import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

type UsePaginationProps = {
  totalCount: number;
  limit?: number;
  siblingsCount?: number;
  maxPages?: number;
};

const usePagination = ({ totalCount, limit = 10, siblingsCount = 2, maxPages = 100 }: UsePaginationProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [siblings, setSiblingsCount] = useState(siblingsCount);

  useEffect(() => {
    const adaptPagination = () => {
      const windowWidth = window.innerWidth;

      if (windowWidth < 640) {
        setSiblingsCount(1);
      } else {
        setSiblingsCount(2);
      }
    };

    adaptPagination();

    window.addEventListener('resize', adaptPagination);
    return () => window.removeEventListener('resize', adaptPagination);
  }, []);

  const currentPage = searchParams.get('page') ?? '1';
  const totalPages = Math.min(maxPages, Math.ceil(totalCount / limit));

  const isFirstPage = Number(currentPage) === 1;
  const isLastPage = Number(currentPage) === totalPages;

  const startPage = Math.max(1, Number(currentPage) - siblings);
  const endPage = Math.min(totalPages, Number(currentPage) + siblings);
  const pages: number[] = [];

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  const handleTargetPage = (targetPage: number) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set('page', String(targetPage));
      return params;
    });
  };

  const handleNextPage = () => {
    if (isLastPage) return;

    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set('page', String(Number(currentPage) + 1));
      return params;
    });
  };

  const handlePrevPage = () => {
    if (isFirstPage) return;

    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set('page', String(Number(currentPage) - 1));
      return params;
    });
  };

  return {
    currentPage,
    pages,
    totalPages,
    endPage,
    isFirstPage,
    isLastPage,
    handleTargetPage,
    handlePrevPage,
    handleNextPage,
  };
};

export default usePagination;
