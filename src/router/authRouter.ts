import { signInUser, signupUser } from "@/controllers/auth"
import { validateRequest } from "@/errors/validateRequest"
import express from "express"


const router = express.Router()

router.post("/signup", signupUser)
router.post("/signin", signInUser)



export default router
