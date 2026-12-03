import { pathToImage } from '@entities/book/lib/pathToImage'
import { describe, expect, test } from 'vitest'

describe('pathToImage', () => {
  test('returns the URL for the book with size M by default', () => {
    const result = pathToImage({ id: 12345, type: 'id', entity: 'book' });
    expect(result).toBe('https://covers.openlibrary.org/b/id/12345-M.jpg');
  });

  test('returns the URL for the author if entity === "author"', () => {
    const result = pathToImage({ id: 'OL123A', type: 'olid', entity: 'author' });
    expect(result).toBe('https://covers.openlibrary.org/a/olid/OL123A-M.jpg');
  });

  test('sets size to L if size !== "medium" is passed', () => {
    const result = pathToImage({ id: 98765, type: 'id', entity: 'book', size: 'large' });
    expect(result).toBe('https://covers.openlibrary.org/b/id/98765-L.jpg');
  });
});
