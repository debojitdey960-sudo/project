const express=require("express");
const getStaff = require("../controller/staffcontroller");
const staffrouter=express.Router();

staffrouter.get("/getStaff",getStaff);

module.exports=staffrouter;