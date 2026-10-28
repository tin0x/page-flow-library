export type BookItemProps = {
  className?: string;
  cover: string;
  title: string;
  author: string;
  year: string;
  rating?: string;
};

export type BookRowProps = {
  cover: string;
  title: string;
  author: string;
  year: string;
  rating: string;
  category: string;
  actionSlot: React.ReactNode;
};

// API

export type MappedBookByResult = {
  id: string;
  author: string;
  title: string;
  category: string;
  year: string;
  cover: string;
  rating: string;
};

export type SearchBookByResultArgs = {
  q: string;
  page: string;
  limit: string;
};

export type SearchBookByResultResponse = {
  totalCount: number;
  books: MappedBookByResult[];
};

// LIB

export type PathToImageProps = {
  id: number;
  type: 'author' | 'book';
  size?: 'medium' | 'large';
};
