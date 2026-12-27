import Router from 'express';
import type { Request,Response } from 'express';
import type { User } from '../types/user.js';
import { getUSer } from '../db/schema/user.js';

const router = Router();

router.get("/getUserInfo",async(req:Request,res:Response)=>{
    const user:User = await getUSer(req.user?.email!);

    if(!user){
        return res
        .status(400)
        .json({
            "message":"no user found"
        })
    }

    return res.status(200).json(user);
})


export default router;