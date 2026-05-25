const express = require('express')
const mongoose = require('mongoose')
const app = express()
require('colors')
require('dotenv').config()
const Task = require('./model/crud.model')
const cors = require('cors')

app.use(express.json())
app.use(express.urlencoded({extended:false}))

app.use(cors())
// Database :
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

// CRUD 
app.get('/getsingle/:id',async(req,res)=>{
    try{
            const{id} = req.params
    if(!id){
        return res.status(400).json({message:'Id nt found'})
    }
    const exist = await Task.findById(id)
    if(!exist){
        return res.status(400).json({message:'task not found'})
    }
    res.status(200).json(exist)
    }catch(err){
        res.status(400).json({message:err.message})
    }

})
app.get('/',async(req,res)=>{
    try{
        const getTask = await Task.find()
        if(getTask.length <=0){
          return res.status(200).json({message:'Task is empty'})
        }
        res.json({getTask})
    }catch(err){
        res.status(400).json({message:err.message})
    }
})

app.post('/',async(req,res)=>{
    try{
        const {title,description} = req.body
        if(!title || !description){
          return  res.status(400).json({messge:'required fields are empty'})
        }
        const createTask = await Task.create({
            title,
            description
        })
        res.json({createTask})
    }catch(err){
        res.status(400).json({message:err.message})
    }
})

app.put('/:id',async(req,res)=>{
    try{
    const {id} = req.params
    const {title,description} = req.body
    const existData = await Task.findById(id)
    if(!existData){
       return res.status(400).json({message:'Task not found'})
    }
    const updatetask = await Task.findByIdAndUpdate(id,{title,description},{new:true})
    res.json(updatetask)
    }catch(err){
        res.status(400).json({message:err.message})
    }
   
})

app.delete('/:id',async(req,res)=>{
    try{
    const {id} = req.params
    const deleteTask = await Task.findById(id)
    if(!deleteTask){
       return res.status(400).json({message:'Task not found'})
    }
    await Task.findByIdAndDelete(id)
    res.status(200).json({message:'Task deleted'})

    }catch(err){
    res.status(400).json({message:err.message})
    }
})