import { string } from 'drizzle-orm/cockroach-core';
import path from 'node:path';
import protobuf, { Method } from 'protobufjs';
import { connectUpstoxRealtimeFeed } from './upstox_realtime.js';
import 'dotenv/config'


const filepath  = path.join(import.meta.dirname,'..','..','..','files','MarketDataFeed.proto');
const root = await protobuf.load(filepath);

const feedresponse = root.lookupType('com.upstox.marketdatafeederv3udapi.rpc.proto.FeedResponse');

export function decode(buffer:ArrayBuffer){
    const msg = feedresponse.decode(new Uint8Array(buffer));
    return feedresponse.toObject(msg,{longs:String,defaults:true})
}



type Tick = { key: string; ltp: number; cp: number };

export function toTicks(buffer: ArrayBuffer): Tick[] {
  const { feeds } = decode(buffer);
  const ticks: Tick[] = [];
  for (const [key, feed] of Object.entries<any>(feeds ?? {})) {
    const ltpc =
      feed.ltpc ??
      feed.fullFeed?.marketFF?.ltpc ??
      feed.fullFeed?.indexFF?.ltpc;
    if (ltpc) ticks.push({ key, ltp: ltpc.ltp, cp: ltpc.cp });
  }
  return ticks;
}