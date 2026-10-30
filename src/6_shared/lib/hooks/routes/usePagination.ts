import { useSearchParams } from 'react-router-dom';

type UsePaginationProps = {
  totalCount: number;
  limit?: number;
  siblingsCount?: number;
  maxPages?: number;
};

const usePagination = ({ totalCount, limit = 10, siblingsCount = 2, maxPages = 100 }: UsePaginationProps) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const currentPage = searchParams.get('page') ?? '1';
  const totalPages = Math.min(maxPages, Math.ceil(totalCount / limit));

  const isFirstPage = Number(currentPage) === 1;
  const isLastPage = Number(currentPage) === totalPages;

  const startPage = Math.max(1, Number(currentPage) - siblingsCount);
  const endPage = Math.min(totalPages, Number(currentPage) + siblingsCount);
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
