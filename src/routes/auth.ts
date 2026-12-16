import {Router} from 'express';
import type { Request,Response } from 'express';
import db from '../db/db.js';
import { createUSer, getUSer, userExists, userTable } from '../db/schema/user.js';
import { toDbUser } from '../types/user.js';
import { generateToken } from './jwt.js';
 
const router = Router();

router.get('/google',(req:Request,res:Response)=>{
    const params = new URLSearchParams({
        client_id:process.env.GOOGLE_CLIENT_ID!,
        redirect_uri:process.env.GOOGLE_REDIRECT_URI!,
        response_type:"code",
        scope: 'openid email profile',
         access_type: 'offline',
        prompt: 'consent',
    })

    console.log("redirecting   ")
    res.redirect(`${process.env.GOOGLE_AUTH_URL!}?${params.toString()}`);

})



router.get('/google/callback',async(req:Request,res:Response)=>{
    const code = req.query.code as string;
    if(!code){
        res.redirect(`${process.env.FRONTEND_URL}/login?error="no_code`);
    }1


    try{
        const tokenRes = await fetch(`${process.env.GOOGLE_TOKEN_EXCHANGE_URL!}`,{
            method:"POST",
            headers:{
                'Content-Type':"application/x-www-form-urlencoded",
            },
            body:new URLSearchParams({
                code,
                client_id:process.env.GOOGLE_CLIENT_ID!,
                client_secret:process.env.GOOGLE_CLIENT_SECRET!,
                redirect_uri:process.env.GOOGLE_REDIRECT_URI!,
                grant_type:"authorization_code",
            }).toString()
        })
        const token_res = await tokenRes.json();

        const userInfo = await fetch(process.env.GOOGLE_USER_INFO!,{
            method:"POST",
            headers:{
                Authorization:`Bearer ${token_res.access_token}`
            }
        });

        const user = await userInfo.json();

        const exists = await userExists(user);

        if(!exists){
            createUSer(toDbUser(user,token_res.access_token));
        }

        const appUser = await getUSer(user.email);

        const token = generateToken({userId:appUser.id,email:appUser.email},{expiresIn:"3days"});

        res.cookie('token',token,{
            httpOnly:true,
            secure:false,
            maxAge:60*60*1000,
            sameSite:"none",
            path:'/'
        });


        return res.status(200).json({
            user:appUser,
        });

        
    }catch(err){
        console.log("error ",err)
    }
})


export default router;