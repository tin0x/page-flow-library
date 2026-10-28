import { BookRow } from '@entities/book';
import TableHeader from '@shared/ui/table-header/TableHeader';
import useFetchSearchResult from '@widgets/result-list-widget/model/useFetchSearchResult';

const ResultListWidget = () => {
  const { books, isLoading, isEmpty, isFetching, isError } = useFetchSearchResult();

  if (isLoading || isFetching) {
    return <p>Loading...</p>;
  }

  if (isEmpty) {
    return <p>Empty</p>
  }

  if (isError) {
    return <p>Error</p>;
  }

  return (
    <section>
      <div className="flex flex-col gap-5">
        <TableHeader />
        <ul>
          {books.map((book) => (
            <li key={book.id}>
              <BookRow
                cover={book.cover}
                title={book.title}
                author={book.author}
                year={book.year}
                rating={book.rating}
                category={book.category}
                actionSlot={'stub'}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ResultListWidget;
