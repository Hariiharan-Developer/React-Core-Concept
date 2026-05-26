const mongoose = require('mongoose')

const crudSchema = new mongoose.Schema({
    title:{
        type:String,
        required:[true,'title is required']
    },
    description:{
        type:String,
        required:[true,'description is required']
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        required:[true,'user is required']
    }
},{timestamps:true})

module.exports = mongoose.model('Task', crudSchema)