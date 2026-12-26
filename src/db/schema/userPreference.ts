import { integer, pgEnum, pgTable, primaryKey, text} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { userTable } from "./user.js";


export const exchangeEnum = pgEnum("exchange",[
    "nse",
    "bse"
]);

export const userPreferences = pgTable("user_refernces",{
    user_id:integer("user_id")
    .primaryKey()
    .references(()=>userTable.id),

    index:exchangeEnum("exchange")
    .notNull()
    .default('nse'),

    quick_look_stocks:text("quick_look_stocks")
    .array()
    .notNull()
    .default([])
});