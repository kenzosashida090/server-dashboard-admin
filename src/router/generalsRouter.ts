import { getUser } from "@/controllers/general"
import { currentUser } from "@/middlewares/currentUser"
import { requireAuth } from "@/middlewares/requireAuth"
import express from "express"

const router =  express.Router()

router.get('/user',currentUser,requireAuth, getUser)

export default router 