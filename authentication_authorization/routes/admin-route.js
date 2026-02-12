const express=require("express");
const router=express.Router();
const authMiddleware=require("../middleware/auth-middleware");
const adminMiddleware=require("../middleware/admin-middleware");

router.get("/welcome",authMiddleware,adminMiddleware,(req,res)=>{
   console.log("Welcome to the admin page");
})


module.exports=router;