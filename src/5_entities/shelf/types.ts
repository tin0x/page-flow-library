export type BookShelfDTO = {
  status: string;
  is_favorite: boolean;
  created_at: string;
  books: {
    external_book: string;
    description: string;
    author_name: string;
    cover_id: string;
    first_publish_year: string;
    edition_count: number;
    subjects: string[];
    created_at: string;
  }[];
};

export type BookShelf = {
  status: string;
  isFavorite: boolean;
  createdAt: string;
  book: {
    bookId: string;
    description: string;
    author: string;
    cover: string;
    year: string;
    editionCount: number;
    subject: string;
    createdAt: string;
  };
};
