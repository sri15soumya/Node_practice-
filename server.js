const express=require("express");
require("dotenv").config();
const connectDB=require("./database/db");
const { connect } = require("mongoose");
const bookRoutes=require("./routes/book-routes");
const app=express();

const PORT=process.env.PORT || 3000;
// creating a middleware to parse JSON data
app.use(express.json());
// connect database 
connectDB();
// using book routes
app.use("/api/books",bookRoutes);


app.listen(PORT,()=>{
    console.log(`the server is running on port ${PORT}`);
})