import { getCustomers, getProducts } from "@/controllers/client"
import express from "express"

const router =  express.Router()

router.get("/products", getProducts)
router.get("/customers", getCustomers)
export default router 