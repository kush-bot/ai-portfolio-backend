import {integer,varchar,pgTable} from "drizzle-orm/pg-core";
import type { GoogleUser, NewUser, User } from "../../types/user.js";
import db from "../db.js";
import { userPreferences } from "./userPreference.js";
import { count, eq } from "drizzle-orm";


export const userTable = pgTable("user",{
    id:integer().primaryKey().generatedAlwaysAsIdentity(),
    name:varchar({length:256}).notNull(),
    first_name:varchar({length:256}).notNull(),
    picture_url:varchar({length:600}).notNull(),
    email:varchar({length:256}).notNull().unique(),
    google_access_token:varchar({length:256}).notNull().unique()
}) 


export async function registerUser(user:NewUser):Promise<NewUser> {
   return await db.transaction(async (tx)=>{
        const [createduser] =  await tx
        .insert(userTable)
        .values(user)
        .returning();


        await tx
        .insert(userPreferences)
        .values({
            user_id:createduser?.id!
        });

        return createduser as NewUser;
    });
    
}


export async function createUSer(user:NewUser):Promise<boolean>{
    const [res] = await db.insert(userTable).values(user).returning();

    return user ? true:false;
}


export async function userExists(user:GoogleUser):Promise<boolean>{
    const [result] = await db
    .select({count:count()})
    .from(userTable)
    .where(
            eq(userTable.email,user.email),
    );
    return (result?.count ?? 0 )> 0;
}


export async function getUSer(email:string):Promise<User>{
    const [user] = await db.
    select({
        id:userTable.id,
        name:userTable.name,
        picture:userTable.picture_url,
        email:userTable.email
    })
    .from(userTable)
    .where(eq(userTable.email,email))

    return user as User;

}