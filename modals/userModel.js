// to create a modal first we need a schema 
const mongoose=require('mongoose')

const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
     email:{
        type:String,
        required:true,
        unique:true
    },
     password:{
        type:String,
        required:true
    },
     picture:{
        type:String,
        default:""
    },
     bio:{
        type:String,
        default:""
    },
     role:{
        type:String,
        default:"user"
    },


})
// same name as collection in db model  nu kodukuka
const users=mongoose.model("users",userSchema)
module.exports=users