const staff=require("../models/staff.js");

const getStaff=async(req,res)=>{
    try{
    const staffData=await staff.find();
    return res.status(200).json({status:true,message:"data mil gya hai",data:staffData})
    }
    catch(error){
        return res.status(400).json({status:false,messgae:"Dikkat aa gya",error:error.message});
    }
}
module.exports=getStaff