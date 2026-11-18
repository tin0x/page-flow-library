import z from 'zod';

export const AuthorByBookSchema = z.object({
  key: z.string(),
  name: z.string(),
  birth_date: z.string().nullish(),
  death_date: z.string().nullish(),
  photos: z.array(z.number()).nullish(),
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

export type CurrentAuthorDTO = z.infer<typeof AuthorByBookSchema>;
