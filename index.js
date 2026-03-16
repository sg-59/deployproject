const express=require('express')
const app=express()
const mongoose=require('mongoose')
const dotenv=require('dotenv')
const routerpage=require('./Router/userRouter.js')
const cors=require('cors')
app.use(cors())
dotenv.config()
mongoose.connect(process.env.mongoDbUrl).then(()=>{
    console.log("data base connected successfully"); 
}).catch((err)=>{
   console.log(err.message);  
})
app.use(express.json())

app.use('/jebin',routerpage)
 
app.listen(3000,()=>{
   console.log("port is connected");  
})