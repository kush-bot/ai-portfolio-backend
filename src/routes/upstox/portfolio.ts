import Router from 'express';
import type { Request,Response } from 'express';

const router =  Router();

router.get('/long-term-holding',async(req:Request,res:Response)=>{
    const respoonse = await fetch(`${process.env.UPSTOX_API_URL}/portfolio/long-term-holdings`,{
        headers:{
            'Content-Type':'application/json',
            'Accept':'application/json',
            'Authorization':`Bearer ${process.env.upstox_api}`
        }
    })

    console.log(await respoonse.json());
})

export default router;