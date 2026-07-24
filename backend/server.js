const express = require('express')
const cors = require("cors");
const dotenv = require("dotenv").config()
const connectDB = require("./config/db");


const authRoutes = require("./routes/authRoutes");
const businessRoutes = require("./routes/businessRoutes");
const insightsRoutes = require("./routes/insightsRoutes");
const reviewRoutes = require("./routes/reviewRoutes");

const app = express();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


connectDB();


app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Business Insights API is running.",
  });
});



app.use("/", authRoutes);
app.use("/", businessRoutes);
app.use("/", insightsRoutes);
app.use("/", reviewRoutes);


app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found.",
  });
});


const port = process.env.PORT || 5000;

app.listen(port,()=>{
    console.log(`Server running on port ${port}`)
})