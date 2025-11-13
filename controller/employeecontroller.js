const Employee = require("../models/employeemodels.js")
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


const addEmployee = async (req, res) => {
  try {
    const { name, empId, email, password } = req.body;

    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) {
      return res.status(400).json({ message: "Employee already exists with this email" });
    }

 
    const hashedPassword = await bcrypt.hash(password, 10);

 
    const newEmployee = new Employee({
      name,
      empId,
      email,
      password: hashedPassword,
    });
  
    await newEmployee.save();

    res.status(201).json({ message: "Employee added successfully with hashed password" });
  } catch (error) {
    res.status(500).json({ error: "Error adding employee: " + error.message });
  }
};


const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find();
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ error: "Error fetching employees: " + error.message });
  }
};

const loginEmployee = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log(email);
    const employeeData = await Employee.findOne({ email });
    console.log(employeeData);
    if (!employeeData) {
      return res.status(400).json({ status: false, message: "Employee not found" });
    }


    const result = await bcrypt.compare(password, employeeData.password);
    if (result) {
    
    const token = jwt.sign({ email: employeeData.email },"SECRET_KEY",  { expiresIn: "7d" });
    return res.status(200).json({ status: true,message: "Employee logged in successfully", token: token});
    }
  } catch (error) 
  {
    res.status(500).json({ status: false, message: "Login failed: " + error.message });
  }
};

module.exports = { addEmployee, getEmployees, loginEmployee };
