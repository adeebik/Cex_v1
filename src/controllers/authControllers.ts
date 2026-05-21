import { Request, Response } from "express";
import { loginSchema, signinSchema } from "../validations/schema";
import { prisma } from "../lib/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import "dotenv/config";

export const signinController = async (req: Request, res: Response) => {
  const parsedData = signinSchema.safeParse(req.body);
  if (!parsedData.success) {
    return res.status(400).json({
      data: null,
      error: "Invalid Inputs",
    });
  }

  const { email, name, password } = parsedData.data;

  try {
    const alreadyUser = await prisma.user.findUnique({
      where: { email },
    });
    if (alreadyUser) {
      return res.status(400).json({
        data: null,
        error: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const data = await prisma.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
      },
    });

    res.status(201).json({
      data: data,
      error: null,
    });
  } catch (error) {}
};

export const loginController = async (req: Request, res: Response) => {
  const parsedData = loginSchema.safeParse(req.body);
  if (!parsedData.success) {
    return res.status(400).json({
      data: null,
      error: "Invalid Inputs",
    });
  }

  const { email, password } = parsedData.data;

  try {
    const User = await prisma.user.findUnique({
      where: { email },
    });

    if (!User) {
      return res.status(401).json({
        data: null,
        error: "Incorrect credentials",
      });
    }

    const checkPassword = await bcrypt.compare(password, User.password);
    if (!checkPassword) {
      return res.status(401).json({
        data: null,
        error: "Incorrect credentials",
      });
    }

    const token = jwt.sign(
      {
        id: User.id,
      },
      process.env.JWT_SECRET as string,
      { expiresIn: "7d" },
    );

    res.status(200).json({
      data: { token: token },
      error: null,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: error,
    });
  }
};
