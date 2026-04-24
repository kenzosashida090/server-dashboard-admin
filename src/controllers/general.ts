import { BadRequestError } from "@/errors/badRequestError"
import { DatabaseConnectionError } from "@/errors/databaseConnectionError"
import User from "@/models/Users"


export const getUser = async(req:Req,res:Res, next: Next)=>{
    try{
        const {id} = req.currentUser!
        const user = await User.findById(id)
        if(!user) {
            next( new BadRequestError('Not user found'))
        }
        console.log(user,"-=---")
        res.status(200).json(user)
    }catch(error){ 
        next(new DatabaseConnectionError())

    }
}

