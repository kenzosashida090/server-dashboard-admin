import mongoose from "mongoose"
import { app } from "@/app"
import Product from "@/models/Product"
import { dataProduct, dataProductStat, dataTransaction } from "./data/data"
import ProductStat from "@/models/ProductStat"
import Transaction from "@/models/Transaction"


const start = async ()=>{
    try{
        
        await mongoose.connect(process.env.MONGO_URL!)
        console.log(' connected to mongodb')
        // User.insertMany(dataUser)
        // ProductStat.insertMany(dataProductStat)
        const port = process.env.PORT || 3008
        app.listen(port, ()=>{
            console.log("Listening on ort", port)
        })

    }catch(error){  
        console.log(error, "Connet")
    }
}

start()