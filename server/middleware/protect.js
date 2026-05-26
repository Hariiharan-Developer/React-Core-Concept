const User = require('../model/user.model')
const jwt = require('jsonwebtoken')

const protect =async(req,res,next)=>{
    let token;
    try{
         if(req.headers.authorization && 
            req.headers.authorization.startsWith('Bearer'))
            {
        token = req.headers.authorization.split(' ')[1]
          if(!token){
           return res.status(400).json({message:'token not passed'})
        }
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        req.user = await User.findById(decoded.id).select('-password')

        next()
    }
    else{
        return res.status(400).json({message:'not authorized no token passed'})
    }

    }catch(err){
        res.status(400).json({message:err.message})
        console.log(err.message)
    }
    
   
}

module.exports =protect