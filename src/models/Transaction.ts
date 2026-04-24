import mongoose, { model } from "mongoose";
import z from "zod";
export const transactionZodSchema = z.object({
    userId: z.string(),
    cost: z.string(),
    products: {
        type: [mongoose.Types.ObjectId],
        of: z.number()
    }
})

const transactionSchema = new mongoose.Schema<any, TransactionModelType >(
    {
        userId: String,
        cost: String,
        products: {
            type: [ mongoose.Types.ObjectId]
        }
    },
    {
        timestamps:true
    }

)

const Transaction = model<any, TransactionModelType>("Transaction", transactionSchema)

export default Transaction