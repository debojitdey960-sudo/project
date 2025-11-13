const express = require("express");
const router = express.Router();
const { addEmployee, getEmployees, loginEmployee } = require("../controller/employeecontroller");

router.post("/add", addEmployee);

router.get("/all", getEmployees);

router.post("/login", loginEmployee);

module.exports = router;
