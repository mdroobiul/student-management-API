const { userModel, studentModel} = require('../models/model')
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");




//Register
async function register(req, res) {
    let info = req.body;
    info.password = bcrypt.hashSync(info.password, 10);
    try{
        const newUser = await userModel.create(info)
        res.status(200).json({ message: "User registered successfully!", user:newUser})
    }catch(error){
        res.status(500).json({message: "Error registering user!"})
    }
};


//Login
async function login(req, res){
    let info = req.body
    try{
        const user = await userModel.findOne({email: info.email});
        if(!user) { return res.status(401).json({message: "Invaild email & password!"});}

        const isMatch = await bcrypt.compare(info.password, user.password);

        if(!isMatch) {return res.status(401).json({message: "Invaild email & password"})};

        const token = jwt.sign({ userId: user._id }, "YOUR_SECRET_KEY", { expiresIn: "4h"})
        console.log(token);
        res.status(200).json({ message: "Login successfully!", token});

    } catch(error){
        console.log(error);
        res.status(500).json({message: "Error logging in!"})
    }
};

async function getLoggedinUser(token){
    console.log(token);
    
    const decoded = jwt.verify(token.split(" ")[1], "YOUR_SECRET_KEY");
    console.log("Decoded Token:", decoded);
    const userId = decoded.userId;
    
    const user = await userModel.findById(userId);
    return user;
}



//___Create Student //
async function studentCreate(req, res){
    let info = req.body;
    try{
        const newStudent = await studentModel.create(info);
        res.status(200).json({message: "Student created successffully!", student: newStudent})
    } catch(error) {
        res.status(500).json({message: "Error creatinh student!"})
    }
};

//One student
async function getOneStudent(req, res){
            let id = req.params.id;
    try{
        const student = await studentModel.findById(id);
        if (!student) {return res.status(404).json({message: "Student not found!"})};

        res.status(200).json({message: "Student fetched successfully!", student})
    } catch(error){
        res.status(500).json({message: "Error fetching not found!"})
    }
}

//Get all student
async function getStudents(req, res){
    try{
        const students = await studentModel.find();
        res.status(200).json({message: "Students fetched successfully!", students})
    } catch (error){
        res.status(500).json({message: "Error fething students!"})
    }
};

//Uptader student
async function studentUpdate(req, res){
    let id = req.params.id;
    let info = req.body
    try{
        const updateStudent = await studentModel.findByIdAndUpdate(id, info, { new:true });

        if (!updateStudent) {return res.status(404).json({message: "Student not found!"})};

        res.status(200).json({message: "Student updated successfully", student: updateStudent});
    } catch(error) {
        res.status(500).json({message: "Error updating student!"})
    }
};

//Delet student
async function studentDelete(req, res){
    let id = req.params.id;
    try{
        const deletStudent = await studentModel.findByIdAndDelete(id);
        
        if(!deletStudent) { return res.status(404).json({message: "Student not found!"})};

        res.status(200).json({message: "Student deleted successfully!"})
    } catch(error) {
        res.status(500).json({message: "Error deleting student"})
    }
}





module.exports = { register, login, studentCreate, getOneStudent, getStudents, studentUpdate, studentDelete }