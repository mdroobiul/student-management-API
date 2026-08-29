const express = require("express");
const router = express.Router();


const { checkLogingStatus } = require("../middlewares/middleware");


//Route import
const { register, login, studentCreate, getOneStudent, getStudents, studentUpdate, studentDelete } = require("../controllers/controller")

//Auth Routes

//Register
router.post("/auth/register", register)
//Login
router.post("/login", login)


//Student Routes
//Student Create
router.post("/students", checkLogingStatus, studentCreate)
//One student
router.get("/students/:id", checkLogingStatus, getOneStudent)
//Get all student
router.get("/students", checkLogingStatus, getStudents)
//Update student
router.put("/students/:id", checkLogingStatus, studentUpdate)
//Delet student
router.delete("/students/:id", checkLogingStatus, studentDelete)



module.exports = router;