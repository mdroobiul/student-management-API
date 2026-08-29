const express = require("express");
const app = express();
app.use(express.json())

const mongoose = require("mongoose");
require('dotenv').config();


const MONGODB_URI = process.env.MONGODB_URI

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"])


async function connectToDatabase() {
    try{
        await mongoose.connect(MONGODB_URI)
        console.log("Connecting to MongoDB");
    } catch(error) {
        console.log("Error connecting to MongoDB", error)
    }
}


const router = require('./src/routes/route');
app.use('/api', router);

module.exports = { app, connectToDatabase };