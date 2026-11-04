import { z } from 'zod';

const BookByResultItemSchema = z.object({
  author_name: z.array(z.string()).nullish(),
  author_key: z.array(z.string()).nullish(),
  key: z.string(),
  title: z.string(),
  subject: z.array(z.string()).nullish(),
  first_publish_year: z.number().nullish(),
  cover_i: z.number().nullish(),
  ratings_average: z.number().nullish(),
});

export const BookByResultSchema = z.object({
  num_found: z.number(),
  docs: z.array(BookByResultItemSchema),
});

export type BookByResultDTO = z.infer<typeof BookByResultItemSchema>;
