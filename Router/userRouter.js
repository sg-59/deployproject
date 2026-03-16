const router=require('express').Router()
const { uploadDataInDatabase, getDataInDatabase, loginIfo } = require('../controller/userController')
const user =require('../model/userSchema')
router.post('/uploadData',uploadDataInDatabase)
  
router.get('/getData',getDataInDatabase)

router.get('/getSingleData/:id',async(req,res)=>{
   try{
let dataBaseData=await user.findById(req.params.id)
res.status(200).json({hello:dataBaseData})
   }catch(err){
res.status(500).json(err)
   } 
})
router.put('/updateSingleData/:id',async(req,res)=>{
   try{
let dataBaseData=await user.findByIdAndUpdate(req.params.id,{$set:req.body},{new:true})
res.status(200).json({hello:dataBaseData})
   }catch(err){
res.status(500).json(err)
   } 
})

router.delete('/deleteData/:userId',async(req,res)=>{
   try{
await user.findByIdAndDelete(req.params.userId)
res.status(200).json({message:"you are data deleted in Database !"})
   }catch(err){
res.status(500).json(err)
   } 
})

router.post('/loginData',loginIfo)

module.exports=router