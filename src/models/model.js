const mongoose = require("mongoose");
const bcrypt = require("bcrypt");


//User Schema

const userSchema = new mongoose.Schema({
    name:{type:String, required:true},
    email:{type:String, required:true,unique: true},
    password: {type:String, required:true},
},{timestamps: true});

//Student Schema

const studentSchema = new mongoose.Schema({
    name:{type:String, required:true},
    email:{type:String, required:true, unique: true},
    phone:{type:Number, required:true},
    age:{type:Number, required:true},
    course:{type:String, required: true}
},{timestamps: true});


const userModel = mongoose.model("User", userSchema);
const studentModel = mongoose.model("Student", studentSchema);


module.exports = { userModel, studentModel}