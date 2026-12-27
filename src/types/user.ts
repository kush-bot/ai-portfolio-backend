import { userTable } from "../db/schema/user.js";
export type NewUser = typeof userTable.$inferInsert;
export type User = Omit<NewUser,'google_access_token' | "first_name"| "picture_url" > & {
    id:number,
    picture:string|undefined
};


export interface GoogleUser{
    sub:string,
    name:string,
    given_name:string,
    family_name:string,
    picture:string,
    email:string,
}




export const toDbUser = (googleuser:GoogleUser,access_token:string):NewUser=>{
    return{
        name:googleuser.name,
        first_name:googleuser.given_name,
        picture_url:googleuser.picture,
        email:googleuser.email,
        google_access_token:access_token
    }
}