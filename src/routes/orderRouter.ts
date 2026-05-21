import { Router } from "express";
import { createOrder } from "../controllers/ordersControllers";

const orderRouter: Router = Router();

orderRouter.post("/", createOrder);

export default orderRouter;
