const mongoose=require("mongoose")


const ConnectedDB=async()=>{
    try{
    await mongoose.connect(process.env.MONGO_URI)
    console.log("Atlas is connected ✅")
    }catch(err){
        console.log("something is wrong")
        process.exit(1);
    }
};

module.exports=ConnectedDB

