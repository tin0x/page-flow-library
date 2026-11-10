import type { CurrentBookInShelf } from '@entities/shelf';

export type AddToShelfArgs = {
  currentBook: CurrentBookInShelf;
};

export type AddToShelfProps = {
  currentBook: CurrentBookInShelf;
};
