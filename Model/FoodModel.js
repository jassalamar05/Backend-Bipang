const mongoose=require("mongoose")

const foodSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"name us required"],
        trim:true,
        minLength:[2,"min should be 2"],
        unique:true,

},  
   isDeleted:{
            type:Boolean,
            default:false
        }
    }
,{
    timestamps:true
})

const Food=mongoose.model("food",foodSchema)
module.exports=Food