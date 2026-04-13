import mongoose from "mongoose";

const userschema = new mongoose.Schema({
    name: {type:String,
         required:true},

    email:{type:String, 
        required:true},

    password:{type:String,
         required:true},

    avatar : {
        type : String   
    },
    lastseen : {
        type : Date
    },
    Isonline : {
        type : Boolean,
        default : false
    }  , 

},{timestamps:true})


export const UserModel = mongoose.model("User", userschema)