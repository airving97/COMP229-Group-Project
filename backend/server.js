/* global require, process */
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const express = require("express");
const connectDB = require("./config/db");
const itemController = require("./controllers/itemController");   
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
// Connect to MongoDB
connectDB();

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
    res.send("CareerConnect API is running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

app.get("/JobApplications", itemController.getItems); //Get
app.get("/JobApplications/:id", itemController.getItemById); //Get
app.post("/JobApplications", itemController.createItem); //Create
app.put("/JobApplications/:id", itemController.updateItem); //Update
app.delete("/JobApplications/:id", itemController.deleteItem); //Delete
