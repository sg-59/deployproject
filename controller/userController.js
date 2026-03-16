const user =require('../model/userSchema')
const argon=require('argon2')
async function uploadDataInDatabase(req,res){
       try{
           req.body.password= await argon.hash(req.body.password)     
    await user.create(req.body)
    res.status(200).json({message:true})
        }catch(err){
    res.status(500).json(err)
        }
}
async function getDataInDatabase(req,res){
       try{
let dataBaseData=await user.find()
res.status(200).json({hello:dataBaseData})
   }catch(err){
res.status(500).json(err)
   }
}

async function loginIfo(req,res) {
         try{
let dataBaseData=await user.findOne({email:req.body.email})
if(!dataBaseData){
    return res.status(401).json("email not found !")
}

  if (await argon.verify(dataBaseData.password, req.body.password)) {
   return res.status(200).json("login success")
  } else {
     return res.status(401).json("Incrrect password")
  } 
   }catch(err){
res.status(500).json(err)
   }  
}



module.exports={uploadDataInDatabase,getDataInDatabase,loginIfo}