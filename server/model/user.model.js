const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true,'name is required']
    },
    email:{
        type:String,
        required:[true,'email is required']
    },
    password:{
        type:String,
        required:[true,'password is required']
    },
    otp:{
        type:String,
    },
    Expires:{
        type:Date,
        default:Date.now
    }
},{timestamps:true})

module.exports = mongoose.model('User',userSchema)