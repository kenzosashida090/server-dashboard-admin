import { NotAuthorizedError } from "@/errors/notAuthorizedError"


export const requireAuth = (req:Req,res:Res,next:Next) =>{
    if(!req.currentUser){
        console.log("nooooooo")
        next(new NotAuthorizedError())
    }
    next()
}