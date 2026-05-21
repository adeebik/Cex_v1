import { Router } from "express";
import {
  loginController,
  signinController,
} from "../controllers/authControllers";

const authrouter: Router = Router();

authrouter.post("/signin", signinController);
authrouter.post("/login", loginController);

export default authrouter;
