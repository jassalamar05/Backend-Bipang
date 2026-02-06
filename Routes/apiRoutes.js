const express=require("express")
const router=express.Router()

const { createFood, getFood, updateFood, deleteFood } = require("../Controller/FoodController")
router.post("/add",createFood)
router.get("/get",getFood)
router.put("/up/:id",updateFood)
router.delete("/del/:id",deleteFood)


module.exports=router;