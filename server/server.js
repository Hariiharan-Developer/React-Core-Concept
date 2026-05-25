const express = require('express')
const app = express()
const colors = require('colors')
const dotenv = require('dotenv').config()


const port = process.env.PORT || 4000
app.listen(port,()=>{
    console.log(`server listening on the port http://localhost:${port}`.green)
})

// CRUD 
app.get('/',async(req,res)=>{
    res.json({message:'get method'})
})

app.post('/',async(req,res)=>{
    res.json({message:'post method'})
})

app.put('/',async(req,res)=>{
    res.json({message:'put method'})
})

app.delete('/',async(req,res)=>{
    res.json({message:'delete method'})
})