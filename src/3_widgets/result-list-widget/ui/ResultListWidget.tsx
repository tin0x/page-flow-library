import { BookRow } from '@entities/book';
import usePagination from '@shared/lib/hooks/routes/usePagination';
import Pagination from '@shared/ui/pagination/Pagination';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder';
import ResultListSkeleton from '@shared/ui/skeletons/result-list-skeleton/ResultListSkeleton';
import TableHeader from '@shared/ui/table-header/TableHeader';
import useFetchSearchResult from '@widgets/result-list-widget/model/useFetchSearchResult';
import { Link } from 'react-router-dom';

const ResultListWidget = () => {
  const { totalCount, books, shelfBooksIds, isIdle, isLoading, isEmpty, isFetching, isError } = useFetchSearchResult();
  const {
    currentPage,
    pages,
    totalPages,
    endPage,
    isFirstPage,
    isLastPage,
    handleTargetPage,
    handlePrevPage,
    handleNextPage,
  } = usePagination({ totalCount });

  if (isIdle) {
    return <QueryPlaceholder type="emptyData" customMessage="Select filters to find the books you need" />;
  }

  if (isLoading || isFetching) {
    return <ResultListSkeleton />;
  }

  if (isEmpty) {
    return <QueryPlaceholder type="emptyData" />;
  }

  if (isError) {
    return <QueryPlaceholder type="serverError" />;
  }

  return (
    <section className="flex flex-col gap-10">
      <h1 className="text-3xl">{`Search Result: ${totalCount}`}</h1>
      <div className="flex flex-col gap-8">
        <TableHeader />
        <ul>
          {books.map((book) => (
            <li key={book.id}>
              <Link to={`/book?bookKey=${book.id}&authorKey=${book.authorKey}`}>
                <BookRow
                  cover={book.cover}
                  title={book.title}
                  author={book.author}
                  year={book.year}
                  rating={book.rating}
                  category={book.category}
                  onShelf={shelfBooksIds.includes(book.id)}
                />
              </Link>
            </li>
          ))}
        </ul>
        <Pagination
          currentPage={currentPage}
          pages={pages}
          isFirstPage={isFirstPage}
          isLastPage={isLastPage}
          totalPages={totalPages}
          endPage={endPage}
          handleTargetPage={handleTargetPage}
          handlePrevPage={handlePrevPage}
          handleNextPage={handleNextPage}
        />
      </div>
    </section>
  );
};

export default ResultListWidget;
