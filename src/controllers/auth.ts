import { BadRequestError } from "@/errors/badRequestError"
import User from "@/models/Users"
import { Password } from "@/services/password"
import z from "zod"
import jwt from "jsonwebtoken"

export const signupUser = async(req:Req, res:Res)=>{
    try{
        const clientBody = req.body as IUser
        const user = await User.findOne({email:clientBody.email})
        if(!user){
            const newUser = await User.build(clientBody)
            newUser.save()
            res.status(200).json({message:""})
        }
        else {
            res.status(200).json({message:"User already exist"})
        }
    }catch(error){
        throw new BadRequestError("Please verify your data")
    }
}

export const signInUser = async(req:Req, res:Res,)=>{
    const {email,password} = req.body
    console.log("gola")
    const existingUser = await User.findOne({email})
    console.log(existingUser)
    if(!existingUser){
        throw new BadRequestError("User not found!.")
    }
    const isPasswordCorrect = Password.compare(existingUser.password,password)
    if(!isPasswordCorrect){
        throw new BadRequestError("Invalid Request.")
    }
    const userJwt = jwt.sign({
        id: existingUser.id,
        email:existingUser.email
    }, 'asdf')
    req.session = {
        jwt: userJwt
    }

    res.status(202).json(existingUser)
}