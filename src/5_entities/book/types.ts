export type BookItemProps = {
  className?: string;
  imageClass?: string;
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
  onShelf: boolean;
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
  deathDate: string;
  bio: string;
};

// LIB

export type PathToImageProps = {
  id: number | string;
  type: 'id' | 'olid';
  entity: 'author' | 'book';
  size?: 'medium' | 'large';
};

// API

// By Result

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
  subject?: string[];
  sort?: string;
  page: string;
  limit: string;
};

export type BookByResultResponse = {
  totalCount: number;
  books: MappedBookByResult[];
};

// By Category

type TrendingCategory = {
  type: 'trending';
  value: 'weekly' | 'monthly' | 'daily' | 'yearly';
};

type SubjectsCategory = {
  type: 'subjects';
  value: 'fantasy' | 'romance' | 'fiction' | 'mystery';
};

export type Categories = TrendingCategory | SubjectsCategory;

export type MappedBookByCategory = {
  id: string;
  title: string;
  author: string;
  authorKey: string | undefined;
  year: string;
  cover: string;
};

export type GetBooksByCategoryArgs = {
  category: Categories;
  limit: number;
};

export type BooksByCategoryResponse = MappedBookByCategory[];

// Current Book and Author

export type MappedCurrentBook = {
  id: string;
  title: string;
  description: string;
  cover: string;
  subject: string;
};

export type GetCurrentBookArgs = {
  key: string;
};

export type CurrentBookResponse = MappedCurrentBook;

export type MappedCurrentAuthor = {
  id: string;
  name: string;
  birthDate: string;
  deathDate: string;
  photo: string;
  bio: string;
};

export type CurrentAuthorResponse = MappedCurrentAuthor;
export type GetCurrentAuthor = {
  key: string;
};
