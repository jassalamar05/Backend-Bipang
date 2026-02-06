const Food=require("../Model/FoodModel")

// creating 

const createFood=async(req,res)=>{
    try{
        const{name}=req.body;

        const add=await Food.create({name})
        
        res.status(201).json({
            message:"food item created",
            success:true,
            data:add
        })
    }catch(err){
        res.status(500).json({
            message:"something went wrong",
            success:false
        })
    }
}

// getall

const getFood=async(req,res)=>{
    try{
        const add=await Food.find({ isDeleted: false })
        
        res.status(201).json({
            message:"food item list",
            success:true,
            data:add
        })
    }catch(err){
        res.status(500).json({
            message:"something went wrong",
            success:false
        })
    }
}


// update food
const updateFood=async(req,res)=>{
    try{
        const{name}=req.body;

        const update=await Food.findByIdAndUpdate(
            req.params.id,
            {name},
            {new:true,
            runValidators:true}
        )

        if(!update){
            res.status(404).json({
                message:"food doesnot exists",
                success:false
            })
        }
        
        res.status(201).json({
            message:"food item updated",
            success:true,
            data:update
        })
    }catch(err){
        res.status(500).json({
            message:"something went wrong",
            success:false
        })
    }
}

//delete 
const deleteFood=async(req,res)=>{
    try{
        const{id}=req.params

        const del=await Food.findByIdAndDelete(id,
            {isDeleted:true},
            {new:true}
        )

        if (!del) {
        return res.status(404).json({
            success: false,
            message: "Food not found",
        })
        }

        res.status(200).json({
            success:true,
            message:"Soft del successfully",
            data:del
        })
    }catch(err){
        res.status(500).json({
            success:false,
            message:"something went wrong"
        })
    }
}

module.exports={createFood,getFood,updateFood,deleteFood}