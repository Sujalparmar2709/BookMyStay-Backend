const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const authRoutes = require("./routes/auth");
const profileRoutes= require("./routes/profile");
const listingRoutes = require("./routes/listing");
const bookingRoutes = require("./routes/bookings");


const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) =>{
    res.send("API is running...");
});

app.use((err, req, res, next) => {
    if (err && err.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON payload.",
        });
    }

    return next(err);
});


app.use("/api/auth",authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/listings", listingRoutes);
app.use("/api/bookings", bookingRoutes);
 

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("Mongodb Connected"))
    .catch((err) => console.error(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
    console.log(`Server is running on port ${PORT}`)
);