const express=require("express")

const { register, LoginUser, protectedRoute } = require("../Controller/User")

const auth=require("../Middleware/authMiddleware")

const router=express.Router()

router.post("/reg",register)
router.post("/login",LoginUser)
router.get("/pro",protectedRoute)

module.exports=router;
