const { JsonWebTokenError } = require("jsonwebtoken");
const student = require("../models/student.js");
const Student = require("../models/student.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const addStudent = async (req, res) => {
  try {
    const { name, rollno, email, password } = req.body;
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({ message: "Student already exists with this email" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);                               //salt="10"
    const newStudent = new Student({
      name,
      rollno,
      email,
      password: hashedPassword, 
    });

    await newStudent.save();

     return res.status(201).json({ message: "Student added successfully with hashed password" });
  } catch (error) {
     return res.status(500).json({ error: "Error adding student: " + error.message });
  }
};


const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: "Error fetching students: " + error.message });
  }
};


const login=async(req,res)=>{
  const{ email,password}=req.body

  
  const studentData=await  Student.findOne({email});
  console.log(studentData);
  const result=await bcrypt.compare(password,studentData.password);
  if(result){
     const token = jwt.sign({email:studentData.email},"SECRET_KEY", { expiresIn: "7D" })
    return res.status(200).json({status:true,message:"Student logged in successfull",token:token});
  }
  else{
     return res.status(500).json({status:true,message:"error"});
  }

}
module.exports = { addStudent, getStudents,login }