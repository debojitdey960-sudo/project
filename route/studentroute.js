const express = require("express");
const router = express.Router();
const { addStudent, getStudents, login } = require("../controller/studentcontroller.js")

router.post("/add", addStudent);

router.get("/all", getStudents);
router.post("/login",login)

module.exports = router;
