import z from 'zod';

export const AuthorByBookSchema = z.object({
  name: z.string(),
  birth_date: z.string().nullable(),
  photos: z.array(z.number()).nullable(),
  bio: z
    .union([
      z.string(),
      z.object({
        type: z.literal('/type/text'),
        value: z.string(),
      }),
    ])
    .nullish(),
});

export type AuthorByBookDTO = z.infer<typeof AuthorByBookSchema>;
