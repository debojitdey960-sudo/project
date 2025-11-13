const mongoose= require("mongoose");
const { stringify } = require("querystring");
  const staffschema= new mongoose.Schema({
    name: {
        type:String

    },
    email:{
      type:String

    },
    department:{
        type:String
    },
    phoneno:{
        type:Number
    },
    address:{
        type:String
    }
  })

const staff=mongoose.model("staff",staffschema)
module.exports=staff