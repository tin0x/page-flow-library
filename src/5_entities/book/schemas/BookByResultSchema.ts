import { z } from 'zod';

const BookByResultItemSchema = z.object({
  author_name: z.array(z.string()),
  key: z.string(),
  title: z.string(),
  subject: z.array(z.string()),
  first_publish_year: z.number(),
  cover_i: z.number(),
  ratings_average: z.number(),
});

export const BookByResultSchema = z.object({
  num_found: z.number(),
  docs: z.array(BookByResultItemSchema),
});

export type BookByResultDTO = z.infer<typeof BookByResultItemSchema>;
