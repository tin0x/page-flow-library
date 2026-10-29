export type PaginationProps = {
  currentPage: string;
  pages: number[];
  isFirstPage: boolean;
  isLastPage: boolean;
  handleTargetPage: (page: number) => void;
  handleNextPage: () => void;
  handlePrevPage: () => void;
};
