import ArrowIcon from '@shared/assets/icons/modern-arrow.svg?react';
import cn from '@shared/lib/utils/cn';
import type { PaginationProps } from '@shared/ui/pagination/types';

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
  return (
    <div className="flex justify-center font-bold">
      <button
        className="group hover:bg-accent bg-bg-primary rounded-l-lg border-2 border-black px-2 hover:text-white disabled:cursor-not-allowed"
        onClick={handlePrevPage}
        disabled={isFirstPage}
      >
        <ArrowIcon className="h-10 w-10 rotate-180 group-disabled:opacity-40" />
      </button>

      <ul className="flex">
        <li className="flex">
          {pages[0] > 1 && (
            <>
              <button
                className={cn(
                  'hover:bg-accent bg-bg-primary border-2 border-l-0 border-black px-6 py-5 text-xl hover:text-white',
                  {
                    'bg-accent text-white': currentPage === '1',
                  },
                )}
                onClick={() => handleTargetPage(1)}
              >
                1
              </button>

              {pages[0] > 2 && (
                <div className="bg-bg-primary flex items-center border-2 border-l-0 border-black px-5.5">...</div>
              )}
            </>
          )}
        </li>

        {pages.map((page) => (
          <li className="border-r-2 last:border-r-0" key={page}>
            <button
              className={cn(
                'hover:bg-accent bg-bg-primary border-y-2 border-black px-6 py-5 text-xl hover:text-white',
                {
                  'bg-accent text-white': currentPage === String(page),
                },
              )}
              onClick={() => handleTargetPage(page)}
            >
              {page}
            </button>
          </li>
        ))}

        {endPage < totalPages && (
          <li className="flex">
            {endPage < totalPages - 1 && (
              <div className="bg-bg-primary flex items-center border-2 border-l-0 border-black px-5.5">...</div>
            )}

            <button
              className={cn(
                'hover:bg-accent bg-bg-primary border-y-2 border-black px-6 py-5 text-xl hover:text-white',
                {
                  'bg-accent text-white': currentPage === String(totalPages),
                },
              )}
              onClick={() => handleTargetPage(totalPages)}
            >
              {totalPages}
            </button>
          </li>
        )}
      </ul>

      <button
        className="group hover:bg-accent bg-bg-primary rounded-r-lg border-2 border-black px-2 hover:text-white disabled:cursor-not-allowed"
        onClick={handleNextPage}
        disabled={isLastPage}
      >
        <ArrowIcon className="h-10 w-10 group-disabled:opacity-40" />
      </button>
    </div>
  );
};

export default Pagination;
