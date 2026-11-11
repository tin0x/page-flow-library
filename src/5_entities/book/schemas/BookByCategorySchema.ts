import { z } from 'zod';

const BookByCategoryItemSchema = z.object({
  author_name: z.array(z.string()).nullish(),
  author_key: z.array(z.string()).nullish(),
  key: z.string(),
  title: z.string(),
  subject: z.array(z.string()).nullish(),
  first_publish_year: z.number().nullish(),
  cover_i: z.number().nullish(),
  ratings_average: z.number().nullish(),
});

export const BooksByCategorySchema = z.object({
  works: z.array(BookByCategoryItemSchema),
});

export type BookByCategoryDTO = z.infer<typeof BookByCategoryItemSchema>;
