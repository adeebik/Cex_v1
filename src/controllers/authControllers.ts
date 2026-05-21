import { Request, Response } from "express";
import { signinSchema } from "../validations/schema";
import { prisma } from "../lib/prisma";

export const signinController = async (req: Request, res: Response) => {
  const parsedData = signinSchema.safeParse(req.body);
  if (!parsedData.success) {
    return res.status(200);
  }

  const { email, name, password } = parsedData.data;

  try {
    const alreadyUser = await prisma.user.findUnique({
        where : {email }
    })
    if(alreadyUser){
        return
    }

    
  } catch (error) {

  }

};

export const loginController = async (req: Request, res: Response) => {};
