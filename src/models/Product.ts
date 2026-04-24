import mongoose, { model, Schema } from "mongoose";
import z from "zod";


export const productZodSchema = z.object({
    name: z.string().min(3).max(60),
    price: z.number().min(0).max(1000000),
    description: z.string().min(10).max(50),
    category: z.string(),
    rating: z.number().min(1).max(5),
    supply: z.number()
})
const productSchema = new Schema<any, ProductModelType>({
    name : {type: String, required:true},
    price : {type: Number, required:true},
    description : {type: String, required:true},
    category : {type: String, required:true},
    rating : {type: Number, required:true},
    supply : {type: Number, required:true},
},{timestamps:true})


const Product = model<any, ProductModelType>("Product", productSchema)


export default Product