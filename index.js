const express=require("express");
const helmet = require("helmet");
const cors = require("cors");
const cookieParser =require("cookie-parser");
const mongoose =require("mongoose");

const app =express();
app.use(cors())
app.use(helmet())
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}))

// connecting the mongoose database
mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("DB is Connected")
}).catch((err)=>{
    console.log("Db is not connected",err)
})

const PORT=process.env.PORT || 2200

app.get("/",(req,res)=>{
    res.json({message:"Hello from server"})
})

app.listen(PORT,()=>{
    console.log("server connected To the PORT",PORT)
})