import express from "express";
import type { Express } from "express";
import authRouter from './routes/auth.js';
import type { Request,Response } from "express";
const app:Express = express();

app.use(express.json());


app.use('/auth',authRouter);

app.get("/health",(req:Request,res:Response)=>{
    res.status(200).json({
        "message":"Server is up"
    })
})





export default app;

