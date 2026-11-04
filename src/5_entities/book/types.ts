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

export type BookCardProps = {
  title: string;
  description: string;
  cover: string;
  actionSlot: React.ReactNode;
};

export type AboutAuthorCardProps = {
  name: string;
  photo: string;
  birthDate: string;
  bio: string;
};

// API

export type MappedBookByResult = {
  id: string;
  author: string;
  authorKey: string | undefined;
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

export type CurrentBookMapped = {
  title: string;
  description: string;
  cover: string;
  created: string;
};

export type GetCurrentBookArgs = {
  key: string;
};

export type CurrentBookResponse = CurrentBookMapped;

export type AuthorByBookMapped = {
  name: string;
  birthDate: string;
  photo: string;
  bio: string;
};

export type AuthorByBookResponse = AuthorByBookMapped;
export type GetAuthorByBookArgs = {
  key: string;
};

// LIB

export type PathToImageProps = {
  id: number | string;
  type: 'id' | 'olid'
  entity: 'author' | 'book';
  size?: 'medium' | 'large';
};
