const mongoose=require("mongoose");

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true

    },
    email:{
        type:String,
        unique:true
    },
     rollno:{
         type:Number,
         unique:true
     }
});

const User=mongoose.model("User",userSchema);
module.exports=User;