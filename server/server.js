const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const authRoutes = require("./routes/auth");


const app = express();
app.use(express.json());

app.use(cors());

app.get("/", (req, res) =>{
    res.send("API is running...");
});

app.use("/api/auth",authRoutes);

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Mongodb Connected"))
    .catch((err) => console.error(err));

app.listen(5000, () =>
    console.log("Server is running on port 5000")
);