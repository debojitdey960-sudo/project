const express=require("express");
const mongoose=require("mongoose");
const User=require("./models/user.js");
//const student=require("./models/student.js");
const student = require("./models/student.js");
const teacher = require("./models/teacher.js");
const staffrouter = require("./route/staff.js");
const studentRoutes = require("./route/studentroute.js");
const employeeRoutes = require("./route/employeeroute.js");

const app=express();
express.urlencoded({extended:true});
app.use(express.json());

app.get("/",async (req,res)=>{
    const user=await User.find();
    return res.status(200).json({status:true,message:"Fetched Successfully",data:user});
})


const URL="mongodb+srv://debojitdey960_db_user:qcaYKk0ZlbCie3Mr@cluster0.rzajt8o.mongodb.net/nodepractice";

mongoose.connect(URL)
  .then(() => console.log("✅ Database connected successfully"))
  .catch((err) => console.error("❌w Database connection failed:", err));



app.post("/post",async (req,res)=>{
    const {name,email,rollno}=req.body;
    try{
    const user=await new User({name,email,rollno});
    user.save();
    console.log(user);
    return res.status(200).json({status:true,message:"Datat recieved",data:user});
    }catch(error){
        return res.status(400).json({status:false,message:"Bhai achha se code kro",error:error.message});
    }  
    
    


})

app.post("/student", async(req,res)=>{
    const {name,email,rollno,phoneno,address}=req.body;
    const studentdata= await new student({name,email,rollno,phoneno,address});
     studentdata.save();
    return res.status(200).json({status:true,message:"Data recived",data:studentdata});

})
    


app.get("/student", async(req,res)=>{
    const Student= await student.find()
    return res.status(200).json({status:true,message:"Fetched succesfully", data:Student})
})


app.post("/teacher", async(req,res)=>{
    const {teachername,email,phoneno,address}=req.body;
    try{
    const teacherdata= await new teacher({teachername,email,phoneno,address});
     teacherdata.save();
    return res.status(200).json({status:true,message:"Data recived",data:teacherdata});
    }
    catch(error){
          return res.status(400).json({status:true,message:"Data insertion failed",error:error.message});
    }

})
    


app.get("/teacherlist", async(req,res)=>{
    const Teacher= await teacher.find()
    return res.status(200).json({status:true,message:"Fetched succesfully", data:Teacher})
})

app.delete("/teacher/:id",async(req,res)=>{
    const {id}=req.params;
    try{
    await teacher.findByIdAndDelete(id);
    return res.status(200).json({status:true,message:"Delete ho gya"});
    }
    catch(error){
        return res.status(400).json({status:false,message:"Nahi ho paya",error:error.message});
    }
})

const countryVerfication=async(req,res,next)=>{
    const {country} =req.query;
    if(country=="india"){
        return res.status(401).json({status:false,message:"You can not access this video from your country"});
    }
    else{
        next();
    }
}

const ageVerification=async(req,res,next)=>{
    const {age}=req.query;
    if(age<18){
           return res.status(401).json({status:false,message:"You can not access this video before 18"});
    }
    else{
        next();
    }
}


app.get("/youtube",countryVerfication,ageVerification,async(req,res)=>{
    return res.status(200).json({status:true,message:"video is playing"});
})

app.use("/api/staff",staffrouter);

app.use("/student",studentRoutes);

app.use("/api/employee", employeeRoutes);

app.listen(8080,()=>{
    console.log("App is , listening on route 8080");
})
