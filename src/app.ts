
import express from 'express'
import morgan from 'morgan'
import dotenv from "dotenv"
import cors from "cors"
import 'dotenv/config'; 
import helmet from 'helmet';
// import clientRoutes  from "./router/clientsRouter"
import clientsRoutes from "./router/clientsRouter"
import generalRoutes  from "./router/generalsRouter"
import managementRoutes  from "./router/managementRouter"
import salesRoutes  from "./router/salesRouter"
dotenv.config()

export const app = express()
app.use(express.json())
app.use(morgan("common"))
app.use(helmet)
app.use(helmet.crossOriginResourcePolicy({policy: "cross-origin"}))
app.use(express.urlencoded({extended:false}))
app.use(cors())

app.use("/client", clientsRoutes)
app.use("/general", generalRoutes)
app.use("/management", managementRoutes)
app.use("/sales", salesRoutes)