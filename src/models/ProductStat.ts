import mongoose, { model, Schema } from "mongoose";
import z from "zod";


export const productStatZodSchema = z.object({
    productId: z.string(),
    yearlySalesTotal: z.number(),
    yearlyTotalSoldUnits: z.number(),
    monthlyData:  [
        {
            month: z.string(),
            totalSales:z.number(),
            totalUnits: z.number()
        },
    ],
    dailyData: [{
        data: z.string(),
        totalSales: z.number(),
        totalUnits: z.number()
    }],
},)
const productStatSchema = new Schema<any, ProductStatModelType>({
    productId : {type: String, required:true},
    yearlySalesTotal : {type: Number, required:false},
    yearlyTotalSoldUnits : {type: Number, required:false},
    monthlyData :[ {
        month:{type: String, required:false},
        totalSales: {type: Number, required:true},
        totalUnits: {type: Number, required:true},
    },],
    dailyData: {
        data:{type: String, required:false},
        totalSales:{type: Number, required:false},
        totalUnits: {type: Number, required:false},
    },
},{timestamps:true})


const ProductStat = model<any, ProductStatModelType>("ProductStat", productStatSchema)


export default ProductStat