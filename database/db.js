const mongoose=require("mongoose");
require("dotenv").config();

const connectDB=async()=>{
    try{
         await mongoose.connect(process.env.URL);
        console.log("Databse connected sucessfully");
    }
    catch(e){
        console.error("Error",e);
        process.exit(1);
    }
    // finally{
    //     console.log("Database connection established");
    //     mongoose.connection.close();
    // }
}

module.exports=connectDB;