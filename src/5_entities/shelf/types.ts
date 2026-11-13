export type BookShelfDTO = {
  status: string;
  is_favorite: boolean;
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
  isFavorite: boolean;
  createdAt: string;
  book: CurrentBookInShelf;
};

export type GetBookShelfByIdsArgs = {
  bookIds: string[];
};
