import z from "zod";

export const signinSchema = z.object({
  name: z.string().min(1),
  email: z.email().min(1),
  password: z.string().min(1),
});

export const loginSchema = z.object({
  email: z.string().min(1),
  password: z.string().min(1),
});
