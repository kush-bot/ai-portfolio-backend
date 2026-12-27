import type { Request,Response,NextFunction } from "express";
import { verifyToken } from "../routes/jwt.js";


export function authenticate(req:Request,res:Response,next:NextFunction){
        console.log("the request came",req.cookies)
        try{
            const token  = req.cookies.token;
            console.log("requesr came token ",token);

            if(!token){
                return  res.status(400).json({
                    "message":"Missing token"
                })
            }

            const payload = verifyToken(token);
            req.user  = payload;

            next();


        }catch(error){
            return res.status(401).json({
                message:"Invalud or expired token"
            })
        }
}