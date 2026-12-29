import type { Request, Response } from "express";
import { signinSchema, signupSchema } from "./schema";
import bcrypt from "bcrypt";
import { prisma } from "./db.ts";
import jwt from "jsonwebtoken";
import { use } from "react";

export const signup = async (req: Request, res: Response) => {
  const { success, data, error } = signupSchema.safeParse(req.body);
  if (!success) {
    return res.status(401).json({
      message: "invalid schema",
      error,
    });
  }
  const { email, username, password } = data;
  console.log(data);

  const existUser = await prisma.user.findFirst({
    where: { email },
  });
  if (existUser)
    return res.status(400).json({
      message: "bad creds",
    });

  const hashedPassword = bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      username,
      email,
      password,
    },
    omit: {
      password: true,
    },
  });

  return res.status(201).json({
    message: "user created",
    user,
  });
};
export const signin = async (req: Request, res: Response) => {
  const { success, data, error } = signinSchema.safeParse(req.body);
  if (!success) {
    return res.status(401).json({
      message: "invalid schema",
      error,
    });
  }
  const { email, password } = data;

  const existUser = await prisma.user.findFirst({
    where: { email },
  });
  if (!existUser)
    return res.status(400).json({
      message: "bad creds",
    });

  const hashedPassword = bcrypt.compare(password, existUser.password);

  const token = jwt.sign(
    {
      userId: existUser.id,
    },
    "secret",
  );

  return res.status(200).json(token);
};
export const me = async (req: Request, res: Response) => {
  const userId = req.userId;
  if (!userId) return res.status(400).json("invalid creds");
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });
  if (!user)
    return res.status(400).json({
      message: "user not found",
    });

  return res.status(200).json(user);
};
