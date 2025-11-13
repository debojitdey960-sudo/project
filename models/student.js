const mongoose= require("mongoose");
  const studentsehema= new mongoose.Schema({
    name: {
        type:String

    },
    email:{
      type:String

    },
    rollno:{
        type:Number
    },
    phoneno:{
        type:Number
    },
    address:{
        type:String
    },
    password:{
      type:String
    }
  })

const student=mongoose.model("student",studentsehema)
module.exports=student