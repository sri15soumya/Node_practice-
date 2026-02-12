const express = require('express');
const connectDB=require('./databse/db');
const authRoutes = require('./routes/auth-routes');
const homeRoutes=require('./routes/home-routes');
const adminRoutes=require('./routes/admin-route');
const uploadimageRoutes=require("./routes/image-routes");
require("dotenv").config();

const app=express();
app.use(express.json());
app.use(express.urlencoded({ extended: true })); 
PORT=process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

app.use('/api/auth', authRoutes);
app.use('/api/home', homeRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/image', uploadimageRoutes);


app.listen(PORT, () => {
    console.log('Server is running on port 3000');
});