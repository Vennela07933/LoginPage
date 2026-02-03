require("dotenv").config();
const express = require("express");
const authRoutes = require("./routes/authRoutes");

const app = express();
app.use(express.json());

app.use("/", authRoutes);

app.listen(5000, () => {
    console.log("Server running successfully");
});