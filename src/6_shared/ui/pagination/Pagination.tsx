import ArrowIcon from '@shared/assets/icons/modern-arrow.svg?react';
import cn from '@shared/lib/utils/cn';
import type { PaginationProps } from '@shared/ui/pagination/types';

const Pagination = ({
  currentPage,
  pages,
  isFirstPage,
  isLastPage,
  handleTargetPage,
  handlePrevPage,
  handleNextPage,
}: PaginationProps) => {
  return (
    <div className="flex justify-center">
      <button
        className="group hover:bg-accent rounded-l-lg border-2 border-black px-2 hover:text-white disabled:cursor-not-allowed"
        onClick={handlePrevPage}
        disabled={isFirstPage}
      >
        <ArrowIcon className="h-10 w-10 rotate-180 group-disabled:opacity-40" />
      </button>
      <ul className="flex">
        {pages.map((page) => (
          <li className="border-r-2 last:border-r-0" key={page}>
            <button
              className={cn('hover:bg-accent border-y-2 border-black px-6 py-5 text-xl font-bold hover:text-white', {
                'bg-accent text-white': currentPage === String(page),
              })}
              onClick={() => handleTargetPage(page)}
            >
              {page}
            </button>
          </li>
        ))}
      </ul>
      <button
        className="group hover:bg-accent rounded-r-lg border-2 border-black px-2 hover:text-white disabled:cursor-not-allowed"
        onClick={handleNextPage}
        disabled={isLastPage}
      >
        <ArrowIcon className="h-10 w-10 group-disabled:opacity-40" />
      </button>
    </div>
  );
};

export default Pagination;
