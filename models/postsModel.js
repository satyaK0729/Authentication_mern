const { required } = require("joi")
const mongoose=require("mongoose")
const { applyTimestamps } = require("./usersModel")

const postSchema=mongoose.Schema({
    title:{
        type:String,
        required:[true," The title is required"],
        trim:true,
    },
    description:{
        type:string,
        required:[true,"title is required"],
        trim:true,
    },
    UserId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    }

},{
    timestamps:true,
})

moduel.exports=mongoose.model("Posts",postSchema);