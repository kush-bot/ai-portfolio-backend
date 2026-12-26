
export async function connectUpstoxRealtimeFeed(instrumentKeys:string[] = ["NSE_INDEX|Nifty 50"]):Promise<WebSocket>{
    
    const res = await fetch(process.env.UPSTOX_MARKET_REALTIME_FEED_URL!,{
        headers:{
            Accept:"application/json",
            Authorization:`Bearer ${process.env.upstox_api}`
        }
    });

    const webSocketUrl = (await res.json()).data.authorized_redirect_uri;
    


    const ws = new WebSocket(webSocketUrl);
    ws.binaryType = 'arraybuffer';
    
    ws.onopen=()=>{
        const subpayload={
            guid:crypto.randomUUID(),
            method:"sub",
            data:{
                mode:'ltpc',
                instrumentKeys
            }
        };

        ws.send(new TextEncoder().encode(JSON.stringify(subpayload)));
        console.log("Subscribed to:", instrumentKeys);
    };
    ws.onerror = (err) => {
    console.error("Upstox WebSocket error:", err);
  }

  ws.onclose = (event) => {
    console.log("Upstox WebSocket closed:", event.code, event.reason);
  };

    return ws;
}


