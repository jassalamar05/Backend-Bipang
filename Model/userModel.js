const mongoose=require("mongoose")
const userScehma=new mongoose.Schema({

    name:{
        type:String,
        required:[true,"yes it is req"],
        trim:true,
        minLength:[2,"yeh it is 2"]
    },

    email:{
        type:String,
        required:[true,"yes it is req"],
        trim:true,
        minLength:[2,"yeh it is 2"]
    },
    phone:{
        type:Number,
        required:[true,"yes it is req"],
        minLength:[2,"yeh it is 2"]
    },
    address:{
        type:String,
        required:[true,"yes it is req"],
        trim:true,
        minLength:[2,"yeh it is 2"]
    },
    password:{
        type:String,
        required:[true,"yes it is req"],
        minLength:[2,"yeh it is 2"]
    }
},{
    timestamps:true
}
)

const User=mongoose.model("user",userScehma)
module.exports=User
