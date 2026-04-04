const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());


app.get("/", (req,res) =>{
    res.end("Hospital API running");
});

mongoose.connect(process.env.Mongo_URI)
.then(() =>{
    console.log("Mongodb is connected successfully");
    app.listen(5000, () => {
        console.log("server is rnning on port 5000");
    });
})
.catch(err => console.log(err));

const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);


const authMiddleware = require("./middleware/authMiddleware");

app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user
  });
});