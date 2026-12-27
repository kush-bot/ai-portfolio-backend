import { Router } from 'express';
import type { Request, Response } from 'express';
import { connectUpstoxRealtimeFeed } from './realtime/upstox_realtime.js';
import { toTicks } from './realtime/decode.js';
import upstoxPortfolioRouter from './portfolio.js';


const router = Router();
const latest = new Map<string, any>();
const clients = new Set<any>();
const ws = await connectUpstoxRealtimeFeed(["NSE_INDEX|Nifty 50"]);

ws.onmessage = () => {
    console.log("message arrived");
}

ws.onmessage = (event) => {


    const ticks = toTicks(event.data as ArrayBuffer);
    if (!ticks.length) {
        console.log("0 ticks decoded (likely status/info frame or decoder mismatch)");
        return;
    }

    for (const t of ticks) latest.set(t.key, t);
    const msg = `data: ${JSON.stringify(ticks)}\n\n`;
    for (const c of clients) c.write(msg);
};

router.use('/portfolio',upstoxPortfolioRouter);

router.get("/ticker/stream", (req: Request, res: Response) => {
    console.log("SSE client connected");

    res.writeHead(200, {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
    });
    res.flushHeaders();
    res.write(": connected\n\n"); // forces initial bytes out immediately

    if (latest.size > 0) {
        res.write(`data: ${JSON.stringify([...latest.values()])}\n\n`);
    }

    clients.add(res);
    req.on("close", () => {
        clients.delete(res);
        console.log("SSE client disconnected");
    });
});



export default router;



