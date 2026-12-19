import {Router} from 'express';
import type { Request,Response } from 'express';
import { connectUpstoxRealtimeFeed } from './realtime/upstox_realtime.js';
import { toTicks } from './realtime/decode.js';


const router = Router();
const latest = new Map<string,any>();
const clients = new Set<any>();
const ws = await connectUpstoxRealtimeFeed();



ws.onmessage=(event)=>{
    const ticks = toTicks(event.data as ArrayBuffer);
    if (!ticks.length) return;                        
    for (const t of ticks) latest.set(t.key, t);
    const msg = `data: ${JSON.stringify(ticks)}\n\n`;
    for (const c of clients) c.write(msg);
}


router.get('/ticker/stream',async(req:Request,res:Response)=>{
    res.writeHead(200,{
        'Content-Type':"text/event-stream",
        'Cache-Control':'no-cache',
        'Connection':'Keep-Alive'
    });

    clients.add(res);
    req.on('close',()=>clients.delete(res));
});



export default router;



