// register // login // toek genraton // protected rotes
const jwt=require("jsonwebtoken")
const bcrypt=require("bcrypt")
const User=require("../Model/userModel")


// register

const register=async(req ,res)=>{
    try{
        console.log(req.body)
        const {name,email,phone,address,password}=req.body;

        if (!name ||!email  || !phone ||!address || !password ) {
        return res.status(400).json({
            message: "Email  password  phone address  name required",
            success: false,
        })
        }

        const existingUser=await User.findOne({email})
        if(existingUser){
         return res.status(400).json({
                message:"user is alrady registred",
                success:false
            })
        }
        else{
        const hashPass=await bcrypt.hash(password,10)
        await User.create({email,password:hashPass,name,phone,address})

        return     res.status(201).json({
                message:"User resgisterd",
                success:true
             })
        }
    }catch(err){

console.error("🔥 REGISTER ERROR FULL:", err)
  console.error("🔥 NAME:", err.name)
  console.error("🔥 CODE:", err.code)
  console.error("🔥 MESSAGE:", err.message)
      return  res.status(500).json({
            message:"something is done wrong here",
            success:false
        })
    }
}

// login wala kamm // assi login //jwt token banao 

const LoginUser=async(req,res)=>{
    try{
        const{email,password}=req.body;

        const user=await User.findOne({email})
        if(!user){
            res.status(404).json({ 
                message:"user is not authenticateed first register",
                success:false
            })
        }else{
            // password match kro
            const isMatch=await bcrypt.compare(password,user.password)
            if(!isMatch){
                res.status(404).json({
                    success:false,
                    message:"user not found"
             })
            }
            else{
                const token=jwt.sign(
                    {id:user._id},
                    "superkey",
                    {expiresIn:"1h"}
                )
             res.status(200).json({
                message:"login done",
                data:token,
                success:true
            })
        }
    }
}catch(err){
        res.status(500).json({
            message:"something went wrong",
            success:false
        })
    }
}

// proteted routes

const protectedRoute=async(req,res)=>{
    res.status(200).json({
        success:true,
        message:"protected Routes"
    })
}

module.exports={register,LoginUser,protectedRoute}



