import { z } from "zod";

export const signupSchema = z.object({
  email: z.email(),
  username: z.string(),
  password: z.string().min(3),
});

export const signinSchema = signupSchema.pick({
  email: true,
  password: true,
});

export const todoSchema = z.object({
  title: z.string().min(1, "title cannot be empty"),
  description: z.string().optional(),
  done: z.boolean(),
});

export const updateTodoSchema = todoSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "at least one feild must be provided",
  });
