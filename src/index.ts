import express from "express";
import cors from "cors";
import authrouter from "./routes/authRouter";
import orderRouter from "./routes/orderRouter";

const app = express();

app.use(cors);
app.use(express.json());

app.use("/cex/v1/auth", authrouter);
app.use("/cex/v1/order", orderRouter);
