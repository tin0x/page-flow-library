export type Status = 'all' | 'reading' | 'finished' | 'favorites';

export type BookShelfDTO = {
  status: Status;
  created_at: string;
  books: {
    id: string;
    title: string;
    description: string;
    author_id: string;
    author: string;
    cover: string;
    subject: string;
  };
};

export type CurrentBookInShelf = {
  id: string;
  title: string;
  authorId: string;
  author: string;
  description: string;
  cover: string;
  subject: string;
};

export type BookShelf = {
  status: Status;
  createdAt: string;
  book: CurrentBookInShelf;
};

export type GetBookShelfArgs = {
  status?: Status;
};

export type GetBookShelfByIdsArgs = {
  bookIds: string[];
};

export type ShelfItemProps = {
  book: {
    id: string;
    cover: string;
    title: string;
    authorId: string;
    author: string;
    rating?: string;
  };
  shelfInfo: {
    status: Status;
    whenAdded: string;
  };
  renderStatusAction: ({ status, bookId }: { status: Status; bookId: string }) => React.ReactNode;
  actionSlots?: React.ReactNode;
};
