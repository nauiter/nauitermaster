import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255).transform((value) => value.toLowerCase()),
  subject: z.string().trim().max(150).default(""),
  message: z.string().trim().min(1).max(2000),
  trap: z.string().trim().max(200).default(""),
  pageUrl: z.string().max(2048).url().refine((value) => {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password;
  }),
});

export type ContactInput = z.infer<typeof contactSchema>;
export const isContactSpam = (input: Pick<ContactInput, "trap">) => input.trap.length > 0;
