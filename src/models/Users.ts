import { Password } from "@/services/password";
import { model, Model, Schema } from "mongoose";
import { required } from "zod/mini";
import { roles } from "@/services/constants"
import z from "zod"

export const userZodSchema = z.object({
    name: z.string().min(3).max(60),
    email: z.email(),
    password: z.string().min(8),
    city: z.string().min(1).max(50).optional(),
    state: z.string().min(1).max(50).optional(),
    country: z.string().min(2).max(4),
    occupation: z.string().min(4).max(30).optional(),
    phoneNumber: z.string().regex(/^\+?[\d\s\-\(\)]{7,15}$/).optional(),
    transactions: z.array(z.string()).optional(),
    role: z.enum(roles)
})



const userSchema = new Schema<any, UserModelType>({
    name:{type:String, required:true, },
    email:{type:String, required:true, unique:true},
    password:{type:String, required: true},
    city:{type:String, required: false, default:null},
    state:{type:String, required: false, default:null},
    country:{type:String, required: true},
    occupation:{type:String, required: false, default:null},
    phoneNumber:{type:String, required: false, default:null},
    transactions:{type:Array, required: false, default:null},
    role:{type: String, enum:["user","admin","superadmin"], default:"admin"}
    },
    {
        versionKey:false,
        timestamps:true,
        toJSON:{
            transform(_,ret){
                ret.id = ret._id
                delete ret._id
                delete ret.password  
            }
        }
    },
    
)

userSchema.pre('save', async function(){
    if(this.isModified('password')){
        const hashed = await Password.toHash((this.get('password')) as string)
        this.set('password', hashed)
    }
})

userSchema.static('build', function(attrs:IUser){
    return new User(attrs)
})

const User = model<any, UserModelType>('User', userSchema)


export default User
