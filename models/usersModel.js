const mongoose =require("mongoose")

const userSchema =new mongoose.Schema({
    email:{
        type:String,
        required:[true,"Email is required"],
        trim:true,
        unique:[true,"Email Must be unique"],
        minLength:[5,"Email Must have 5 characters"],
        lowercase:true,
    },
    password:{
        type:String,
        require:[true, "Password is required"],
        trim:true,
        select:false,
    },
    verified:{
        type:Boolean,
        default:false,
    },
    verificaiton:{
        type:string,
        select:false,
    },
    verificationCodeValidation:{
        type:String,
        select:false,
    },
    forgotPasswordCode:{
        type:Number,
        select:false,
    },
    forgotPasswordCodeValidation:{
        type:Number,
        select:false,
    }

},{timestamps:true});


module.exports=mongoose.model("User",userSchema)