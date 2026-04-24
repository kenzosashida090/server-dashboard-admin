import { BadRequestError } from "@/errors/badRequestError"
import { DatabaseConnectionError } from "@/errors/databaseConnectionError"
import Product from "@/models/Product"
import ProductStat from "@/models/ProductStat"
import User from "@/models/Users"


export const getProducts = async(req:Req, res:Res, next:Next) =>{
    try{
        const products = await Product.find({})
       const productsWStats = await Promise.all(
            products.map(async(product)=>{
                console.log(product._id)
                const productStat = await getProductStatsById(product._id)
                return {
                    ...product._doc,
                    productStat
                }
            })
        )
        if(!products) {
            next(new BadRequestError("No products found") )
        }
        res.status(202).json(productsWStats)
    }catch(error){
        next(new BadRequestError("Something went wrong."))
    }
}

export const getProductStatsById = async(id:string) =>{
    try{
        return await ProductStat.find({
            productId: id
        }).exec()
    }catch(error){
       throw new DatabaseConnectionError()
    }
}


export const getCustomers = async(req:Req, res:Res, next:Next)=>{
    try{
        const customers= await User.find({role:"user"})
        res.status(200).json(customers)
    }catch(error){
        next(new DatabaseConnectionError())
    }
}
export const getTransactions = async(req:Req, res:Res, next:Next)=>{
    try{
        const {page= 1, pageSize=20, sort=null, search=""} = req.query // To sort and pagination
        
    }catch(error){

    }
}