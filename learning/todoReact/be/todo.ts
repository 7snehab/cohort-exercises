import type { Request, Response } from "express";
import { todoSchema, updateTodoSchema } from "./schema";
import { prisma } from "./db";

export const addTodos = async (req: Request, res: Response) => {
  const { success, data, error } = todoSchema.safeParse(req.body);
  if (!success) {
    return res.status(400).json({
      message: "invalid creds",
      error: JSON.parse(error.message),
    });
  }
  const { title, description, done } = data;
  const userId = req.userId;
  const existUser = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });
  if (!existUser)
    return res.status(400).json({
      message: "user not found",
    });
  const todo = await prisma.todo.create({
    data: {
      title,
      description: description ?? "",
      done,
      userId: String(userId),
    },
  });
  return res.status(201).json({
    message: "todo created",
    todo,
  });
};
export const getTodos = async (req: Request, res: Response) => {
  const userId = req.userId;
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      todo: true,
    },
  });
  if (!user)
    return res.status(400).json({
      message: "user not found",
    });
  return res.status(200).json(user);
};
export const updateTodos = async (req: Request, res: Response) => {
  const { success, data, error } = updateTodoSchema.safeParse(req.body);
  if (!success) {
    return res.status(400).json("invalid creds");
  }
  const userId = req.userId;

  const todo = await prisma.todo.update({
    where: {
      id: String(req.params.id),
      userId,
    },
    data,
  });
  //update returns a p2025 error and can be handled using try catch not simply !todo
  if (!todo)
    return res.status(400).json({
      message: "todo not found",
    });
  return res.status(200).json({ todo });
};
export const deleteTodos = async (req: Request, res: Response) => {
  const userId = req.userId;

  const todo = await prisma.todo.delete({
    where: {
      id: String(req.params.id),
      userId,
    },
  });
  if (!todo) return res.json("todo not found");

  return res.status(200).json("todo deleted");
};
