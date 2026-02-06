const jwt=require("jsonwebtoken")

function auth(req,res,next){
    try{
    const authHeader=req.header("authorization")
    console.log(authHeader)

    if(!authHeader){
        res.status(404).json({
            message:"auth header is not there",
        })
      }
    if(!authHeader.startwith("Bearer ")){
        res.status(404).json({
            message:"auth headers is not starting with Bearer"
        })
    }

    // comapre your token

    const token=authHeader.split("")[1]

    const res=jwt.verify(token,"superkey")
    req.amar=res
    next()
}catch(err){
    res.status(500).json({
        message:"something went wrong",
        success:true
    })
}
}

module.exports=auth