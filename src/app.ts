
import express from 'express'
import morgan from 'morgan'
import dotenv from "dotenv"
import cors from "cors"
import 'dotenv/config'; 
import helmet from 'helmet';
// import clientRoutes  from "./router/clientsRouter"
import clientsRoutes from "@/router/clientsRouter"
import generalRoutes  from "@/router/generalsRouter"
import managementRoutes  from "@/router/managementRouter"
import salesRoutes  from "@/router/salesRouter"
import authRoutes from "@/router/authRouter"
import { NotFoundError } from './errors/notFoundError';
import { errorHandler } from './middlewares/errorHandler';
import cookieSession from 'cookie-session'
dotenv.config()
export const app = express()
app.use(cors({origin: 'http://localhost:5173', credentials:true}))
app.use(express.json())
app.use(
    cookieSession({
        signed:false,
        secure:false
    })
)
app.use(morgan("common"))
app.use(helmet())
app.use(helmet.crossOriginResourcePolicy({policy: "cross-origin",}))
app.use(express.urlencoded({extended:false}))

app.use("/client", clientsRoutes)
app.use("/auth", authRoutes)
app.use("/general", generalRoutes)
app.use("/management", managementRoutes)
app.use("/sales", salesRoutes)
app.all('*splat',async()=>{
    throw new NotFoundError()
})
app.use(errorHandler)

