const mongoose = require("mongoose");
const User = require("../models/User");
const JobApplication = require("../models/JobApplication");
const Appointment = require("../models/Appointment");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        
        console.log("MONGODB Connected Successfully!");
        await Promise.all([User.createIndexes(), JobApplication.createIndexes(), Appointment.createIndexes()]);
        
        console.log("Database indexes created successfully! ");

    } catch (error) {
        console.error("Database Error: ", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
