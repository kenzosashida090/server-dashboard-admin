import  jwt  from "jsonwebtoken"



export const currentUser = async(req:Req, res:Res, next:Next) =>{
    if(!req.session.jwt){
        return next()
    }
    try{
        const payload = (jwt.verify(req.session.jwt, process.env.JWT_KEY!)) as UserPayload
        req.currentUser = payload
        console.log('payload')
        next()

    }catch(error){
        next()
    }

}