import jwt from 'jsonwebtoken';
import type { JwtPayload ,SignOptions} from 'jsonwebtoken';

const SECRET_KEY = process.env.JWT_SECRET!;


export interface TokenPayload extends JwtPayload{
    userId:number,
    email:string
};


export function generateToken(
    payload:{
        userId:number,
        email:string,
    },
    expiresIn:SignOptions = {
        expiresIn:"3days"
    }
):string{
    return jwt.sign(payload,SECRET_KEY,expiresIn);
}


export function verifyToken(token:string):TokenPayload{
    const decoded = jwt.verify(token,SECRET_KEY);

    if(typeof decoded === "string"){
        throw new Error("Invalid Token");
    }

    return decoded as TokenPayload;

}


