require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const express = require("express");
const connectDB = require("./config/db");

const app = express();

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
