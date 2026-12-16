import { TokenPayload } from "../routes/jwt.ts";


declare global{
    namespace Express{
        interface Request{
            user?:TokenPayload
        }
    }
}