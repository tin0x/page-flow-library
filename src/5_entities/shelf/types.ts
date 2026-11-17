export type BookShelfDTO = {
  status: string;
  created_at: string;
  books: {
    id: string;
    title: string;
    description: string;
    author: string;
    cover: string;
    subject: string;
  };
};

export type CurrentBookInShelf = {
  id: string;
  title: string;
  author: string;
  description: string;
  cover: string;
  subject: string;
};

export type BookShelf = {
  status: string;
  createdAt: string;
  book: CurrentBookInShelf;
};

export type GetBookShelfArgs = {
  status?: string;
};

export type GetBookShelfByIdsArgs = {
  bookIds: string[];
};

export type ShelfItemProps = {
  book: {
    id: string;
    cover: string;
    title: string;
    author: string;
    rating?: string;
  };
  shelfInfo: {
    status: string;
    whenAdded: string;
  };
  actionSlots: React.ReactNode;
};
