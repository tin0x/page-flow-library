import z from 'zod';

export const CurrentBookSchema = z.object({
  title: z.string(),
  description: z
    .union([
      z.string(),
      z.object({
        value: z.string().nullable(),
      }),
    ])
    .nullable(),

  covers: z.array(z.number()),
  created: z.object({
    value: z.string().nullable(),
  }),
});

export type CurrentBookDTO = z.infer<typeof CurrentBookSchema>;
