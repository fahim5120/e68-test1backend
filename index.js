const express=require("express")
const connectDB = require("./config/db")
const app=express()
require("dotenv").config()
const authroutes=require("./routes/authroutes")
const cors=require("cors")
const cookieParser = require("cookie-parser")



app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
connectDB()
app.use(express.json())
app.use(cookieParser())
//landing url
app.get("/",(req,res)=>{
    res.send("welcome to student login managemant")
})

app.use("/api/",authroutes)




app.listen(process.env.PORT,()=>{
    console.log(`listening at port${process.env.PORT}  ` );
    
})