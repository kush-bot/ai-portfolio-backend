import express from "express";
import type { Express } from "express";
import authRouter from './routes/auth.js';
import type { Request,Response } from "express";
import { verifyToken } from "./routes/jwt.js";
import { authenticate } from "./middleware/authenticate.js";
import upstoxRouter from './routes/upstox/upstoxRouter.js';
import userRouter  from './routes/user.js';
import cookieParser from "cookie-parser";
import cors from 'cors';

const app:Express = express();

app.use(express.json());

app.use(cors({
  origin:(origin,callback)=>{
    callback(null,origin)
  },
  credentials:true
}));
app.use(cookieParser());


app.use('/auth',authRouter);
app.use(authenticate);
app.use('/market/upstox',upstoxRouter);
app.use("/user",userRouter);


app.get("/health",(req:Request,res:Response)=>{
    res.status(200).json({
        "message":"Server is up"
    })
})





export default app;

