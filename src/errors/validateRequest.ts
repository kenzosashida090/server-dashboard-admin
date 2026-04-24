import { RequestValidationError } from "./requestValidationError"
import z from "zod"
z
export const signInUserZodSchema = z.object({
    email:z.email({error:'Please verifye your credentials'}),
    password:z.string({error:"Please verifye your credentials"}).min(8)
})
export const validateRequest = (req:Req, res:Res, next:Next) =>{
    const {email, password} = req.body
    const result = signInUserZodSchema.safeParse({email,password: password.trim()})
    if(!result.success){
        throw new RequestValidationError(result.error.issues)
    }
    next()
}