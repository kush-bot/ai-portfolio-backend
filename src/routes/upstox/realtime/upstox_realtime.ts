export async function connectUpstoxRealtimeFeed():Promise<WebSocket>{
    const res = await fetch(process.env.UPSTOX_MARKET_REALTIME_FEED_URL!,{
        headers:{
            Accept:"application/json",
            Authorization:`Bearer ${process.env.upstox_api}`
        }
    });

    const webSocketUrl = (await res.json()).data.authorized_redirect_uri;


    const ws = new WebSocket(webSocketUrl);
    ws.binaryType = 'arraybuffer';

    return ws;
}


