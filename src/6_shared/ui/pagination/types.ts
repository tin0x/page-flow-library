export type PaginationProps = {
  currentPage: string;
  pages: number[];
  totalPages: number;
  endPage: number;
  isFirstPage: boolean;
  isLastPage: boolean;
  handleTargetPage: (page: number) => void;
  handleNextPage: () => void;
  handlePrevPage: () => void;
};
