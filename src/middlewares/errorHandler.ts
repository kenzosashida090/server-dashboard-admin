import { CustomError } from "@/errors/customError"



export const errorHandler = (error:Error[], req:Req,res:Res, next:Next) =>{
    if(error instanceof CustomError){
        return res.status(error.statusCode).send({error:error.serializeErrors()})
    }
    res.status(400).send({
        message:"Something went wrong"
    })
}
