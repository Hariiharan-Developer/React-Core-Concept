const express = require('express')
const mongoose = require('mongoose')
const app = express()
require('colors')
require('dotenv').config()
const Task = require('./model/crud.model')
const cors = require('cors')
const User = require('./model/user.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const protect = require('./middleware/protect')
const sendMail = require('./utils/mailer')

app.use(express.json())
app.use(express.urlencoded({extended:false}))

app.use(cors())
// Database :-----------------------------------------------------------
const Db = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log(`Db connected ${mongoose.connection.name}`)
    }catch(err){
        console.log(`${err.message}`.red.bold)
    }
}
Db()
const port = process.env.PORT || 4000
app.listen(port,()=>{
    console.log(`server listening on the port http://localhost:${port}`.green)
})
//JWT :
const genToken = (id)=>{
    return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:'30d'})
}
//AUTH : Register--------------------------------------------------------------
app.post('/register',async(req,res)=>{
    try{
        const {name,email,password} = req.body
        if(!name || !email || !password){
           return res.status(400).json({message:'required fields are missing'})
        }
        const existUser = await User.findOne({email})
        if(existUser){
           return res.status(400).json({message:'user already exist please log in'})
        }
        // BCRYPT :
        const salt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(password,salt)
        const user =await User.create({
            name,
            email,
            password:hashPassword})
        res.status(200).json({
            message:'User Registered Successfully',
            name:user.name,
            email:user.email,
            token:genToken(user._id)
        })

    }catch(err){
        res.status(400).json({message:err.message})
    }
})

// Auth GET USER :--------------------------------------------
app.get('/getUser',protect,async(req,res)=>{
    try{
       if(!req.user){
        return res.status(400).json({message:'user not found'})
       }
        res.status(200).json(req.user)
    }catch(err){
        res.status(400).json({message:err.message})
    }
})

//AUTH LOGIN :----------------------------------------------------
app.post('/login',async(req,res)=>{
    try{
        const{email,password} = req.body
        if(!email || !password){
            return res.status(400).json({message:'required fiels are missing'})
        }
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({message:'user not found please check email'})
        }
        const compare = await bcrypt.compare(password,user.password)
        if(!compare){
            return res.status(400).json({message:'please check the password'})
        }
        
        res.status(200).json({
            message:'User LogedIn Successfully',
            name:user.name,
            email:user.email,
            token:genToken(user._id)
        })
    }catch(err){
        res.status(400).json({message:err.message})
    }
})

//UPDATE USER :
// app.put('/updateUser',protect,async(req,res)=>{
//     try{
//         const {name,email,password} = req.body

        
//         const user = await User.findById(req.user._id)
//         if(!user){
//            return res.status(400).json({message:'user not found'})
//         }
//         console.log(user)

//         if(name) user.name = name
//        if(email){
//         const existingUser = await User.findOne({email})
//          if (existingUser && existingUser._id.toString() !== user._id.toString()) {
//                 return res.status(400).json({ message: 'email already in use' });
//             }
//             user.email = email
//        }
//         if(password){  
//                 const hashPassword = await bcrypt.hash(password,10)
//                 user.password = hashPassword 
//         }
//         await user.save()
//         res.status(200).json({message:'user updated',user})
//     }catch(err){
//        return res.status(400).json({message:err.message})
//     }
// })


app.use('/updateUser',protect,async(req,res)=>{
    try {
        const {name,email,password} = req.body
        const user = await User.findById(req.user._id)
        if(!user){
            return res.status(400).json({message:'user not found'})
        }
        
        if(name) user.name = name
        if(email){
             const existingUser = await User.findOne({email})
             if(existingUser && existingUser._id.toString() !== user._id.toString()){
                return res.status(400).json({message:'email id already in use'})
             }
        } user.email = email
        if(password){
            const hashPassword = await bcrypt.hash(password,10)
            user.password = hashPassword
        }
        await user.save()
        res.status(200).json({message:'updated successfully',user})
    } catch (error) {
        return res.status(400).json({messae:error.message})
    }
})
//Delete User :
app.delete('/deleteUser',protect,async(req,res)=>{
    try{
            const user = await User.findById(req.user._id)
            if(!user){
                return res.status(400).json({message:'user not found'})
            }
            await User.findByIdAndDelete(req.user._id)
            res.status(200).json({message:'user deleted successfully'})
    }catch(err){
        return res.status(400).json({message:err.message})
    }
})
//OTP 
app.post('/forgot-password',protect,async(req,res)=>{
    try{
        const{email} = req.body
        if(!email){
            return res.status(400).json({message:'email is mandatory'})
        }
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({message:'user not found'})
        }
        if(req.user._id.toString() !== user._id.toString()){
            return res.status(400).json({message:'unauthorized user'})
        }
        const GenOTP = Math.floor(100000+Math.random()*900000).toString()
        user.otp = GenOTP
        user.Expires = Date.now()+5*60*1000

        await user.save()

        await sendMail(
            email,
            'Password Reset OTP',
            `Your OTP is: ${GenOTP}. It will expire in 5 minutes.`
        )
        res.status(200).json({message:'otp sent to email please check'})

    }catch(err){
        res.status(400).json({message:err.message})
    }
})

//Verify OTP :
app.post('/verify-otp',protect,async(req,res)=>{
    try{
        const {email,otp} = req.body
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({message:'invallid email'})
        }
        if(user.otp !==otp){
            return res.status(400).json({message:'Invalid OTP'})
        }
        if(user.Expires < Date.now()){
            return res.status(400).json({message:'OTP Expired'})
        }
        res.status(200).json({message:'OTP Verified successfully'})
        user.otp = null
        user.Expires =null
    }catch(err){
        return res.status(400).json({message:err.message})
    }
})
// -------------------------------------------------------------
// CRUD 

//GET SINGLE
app.get('/getsingle/:id',protect,async(req,res)=>{
    try{
            const{id} = req.params
    if(!id){
        return res.status(400).json({message:'Id not provided'})
    }
    const task = await Task.findById(id)
    if(!task){
        return res.status(400).json({message:'Invalid task'})
    }
    if(task.user.toString() !==req.user._id.toString()){
       return res.status(400).json({message:'unathorized user'})
    }
    res.status(200).json(task)
    }catch(err){
       return res.status(400).json({message:err.message})
    }

})

//GET -----------------------------------------------------
app.get('/',protect,async(req,res)=>{
    try{
        const getTask = await Task.find({user:req.user._id})
        console.log(req.user._id)
        if(getTask.length <=0){
          return res.status(200).json({message:'Task is empty'})
        }
        res.json(getTask)
    }catch(err){
        res.status(400).json({message:err.message})
    }
})


//POST --------------------------------------------------------------------
app.post('/',protect,async(req,res)=>{
    try{
        const {title,description} = req.body
        if(!title || !description){
          return  res.status(400).json({messge:'required fields are empty'})
        }
        if(!req.user){
            return res.status(400).json({message:'unauthorized user '})
        }
        const createTask = await Task.create({
            message:'Task Created Successfully',
            title,
            description,
            user:req.user._id
        })
        res.json({createTask,message:'Task created succesfully'})
    }catch(err){
        res.status(400).json({message:err.message})
    }
})


//PUT----------------------------------------------------------------------------
app.put('/:id',protect,async(req,res)=>{
    try{
    const {id} = req.params
    const {title,description} = req.body
    const user = await Task.findById(id)
    if(!user){
       return res.status(400).json({message:'Task not found'})
    }
    if(user.user.toString() !== req.user._id.toString()){
        return res.status(400).json({message:'unauthorized user'})
    }
    const updatetask = await Task.findByIdAndUpdate(id,{title,description},{new:true})
    res.json({message:'Task Updated Successfully',updatetask})
    }catch(err){
        res.status(400).json({message:err.message})
    }
   
})


//DELETE----------------------------------------------------------------------------
app.delete('/:id',protect,async(req,res)=>{
    try{
    const {id} = req.params
      const user = await Task.findById(id)
    if(!user){
       return res.status(400).json({message:'Task not found'})
    }
    if(user.user.toString() !== req.user._id.toString()){
        return res.status(400).json({message:'unauthorized user'})
    }
    await Task.findByIdAndDelete(id)
    res.status(200).json({message:'Task deleted'})

    }catch(err){
    res.status(400).json({message:err.message})
    }
})