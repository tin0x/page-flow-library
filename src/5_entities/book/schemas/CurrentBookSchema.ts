import z from 'zod';

export const CurrentBookSchema = z.object({
  key: z.string(),
  title: z.string(),
  description: z
    .union([
      z.string(),
      z.object({
        value: z.string().nullable(),
      }),
    ])
    .nullish(),

  covers: z.array(z.number()).nullish(),
  subjects: z.array(z.string()).nullish(),
});

export type CurrentBookDTO = z.infer<typeof CurrentBookSchema>;
