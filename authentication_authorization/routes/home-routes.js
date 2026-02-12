const express=require("express");
const router=express.Router();
const authMiddleware=require("../middleware/auth-middleware");

router.get("/welcome",authMiddleware,(req,res)=>{
   console.log("Welcome to the home page");
})


module.exports=router;