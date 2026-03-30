import mongoose = require("mongoose")
import { app } from "./app"


const start = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL!)
        console.log(' connected to mongodb')
    }catch(error){  
        console.log(error, "Connect")
    }
    const port = process.env.PORT || 3008
    app.listen(port, ()=>{
        console.log("Listening on port", port)
    })
}

start()