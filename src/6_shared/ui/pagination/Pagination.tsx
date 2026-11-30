import ArrowIcon from '@shared/assets/icons/modern-arrow.svg?react';
import cn from '@shared/lib/utils/cn';
import type { PaginationProps } from '@shared/ui/pagination/types';

const pageBtnBase =
  'hover:bg-accent bg-bg-primary flex h-12 w-12 shrink-0 items-center justify-center border-2 border-l-0 border-black text-lg tabular-nums transition-colors hover:text-white disabled:cursor-not-allowed sm:h-14 sm:w-14 sm:text-xl';

const ellipsisBase =
  'bg-bg-primary flex h-12 w-9 shrink-0 items-center justify-center border-2 border-l-0 border-black text-lg sm:h-14 sm:w-11 sm:text-xl';

const Pagination = ({
  currentPage,
  pages,
  totalPages,
  endPage,
  isFirstPage,
  isLastPage,
  handleTargetPage,
  handlePrevPage,
  handleNextPage,
}: PaginationProps) => {
  const hasLeadingPage = pages[0] > 1;

  return (
    <div className="flex max-w-full justify-center font-bold">
      <button
        className="group hover:bg-accent bg-bg-primary hidden shrink-0 items-center justify-center rounded-l-lg border-2 border-black px-2 transition-colors hover:text-white disabled:cursor-not-allowed sm:flex"
        onClick={handlePrevPage}
        disabled={isFirstPage}
      >
        <ArrowIcon className="rotate-180 group-disabled:opacity-40 h-8 w-8" />
      </button>

      <ul className="flex items-center">
        {hasLeadingPage && (
          <li className="flex">
            <button
              className={cn(pageBtnBase, 'border-l-2 sm:border-l-0', {
                'bg-accent text-white': currentPage === '1',
              })}
              onClick={() => handleTargetPage(1)}
            >
              1
            </button>

            {pages[0] > 2 && <div className={ellipsisBase}>...</div>}
          </li>
        )}

        {pages.map((page, index) => {
          const isFirstVisibleItem = !hasLeadingPage && index === 0;

          return (
            <li className="flex" key={page}>
              <button
                className={cn(pageBtnBase, {
                  'border-l-2 sm:border-l-0': isFirstVisibleItem,
                  'bg-accent text-white': currentPage === String(page),
                })}
                onClick={() => handleTargetPage(page)}
              >
                {page}
              </button>
            </li>
          );
        })}

        {endPage < totalPages && (
          <li className="flex">
            {endPage < totalPages - 1 && <div className={ellipsisBase}>...</div>}

            <button
              className={cn(pageBtnBase, {
                'bg-accent text-white': currentPage === String(totalPages),
              })}
              onClick={() => handleTargetPage(totalPages)}
            >
              {totalPages}
            </button>
          </li>
        )}
      </ul>

      <button
        className="group hover:bg-accent bg-bg-primary hidden shrink-0 items-center justify-center rounded-r-lg border-2 border-l-0 border-black px-2 transition-colors hover:text-white disabled:cursor-not-allowed sm:flex"
        onClick={handleNextPage}
        disabled={isLastPage}
      >
        <ArrowIcon className="h-8 w-8 group-disabled:opacity-40" />
      </button>
    </div>
  );
};

export default Pagination;