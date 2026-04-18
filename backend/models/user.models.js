import mongoose from "mongoose";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const userschema = new mongoose.Schema({
    username: {type:String,
         required:true,
        unique:true},

    email:{type:String, 
        required:true,
        unique:true},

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



userschema.pre("save", async function(){
    if(!this.isModified("password")){
        return ;
    }   
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    return ;
})

userschema.methods.matchPassword = async function(enteredpassword){
    return await bcrypt.compare(enteredpassword, this.password)
}

userschema.methods.generateAccessToken = function(){
    return jwt.sign({
        id : this._id,
        username : this.username,
        email : this.email
    },
     process.env.ACCESS_TOKEN_SECRET, {expiresIn : "15m"})     
    }
   

userschema.methods.generateRefreshToken = function(){
    return jwt.sign({
        id : this._id,
        username : this.username,
        email : this.email
    },
     process.env.REFRESH_TOKEN_SECRET, {expiresIn : "7d"})     
    }

userschema.methods.generateResetPasswordToken=function(){
        const resetToken = jwt.sign({   
            id : this._id,
            username : this.username,
            email : this.email  
        },
        process.env.RESET_PASSWORD_SECRET, {expiresIn : "15m"})
        return resetToken;
        
}
   

export const User = mongoose.model("User", userschema)