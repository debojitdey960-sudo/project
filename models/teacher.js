const mongoose= require("mongoose");
const { stringify } = require("querystring");
  const teachersehema= new mongoose.Schema({
    teachername: {
        type:String
    },
    email:{
      type:String
    },
    phoneno:{
        type:Number
    },
    address:{
        type:String
    }
  })

const teacher=mongoose.model("teacher",teachersehema)
module.exports=teacher