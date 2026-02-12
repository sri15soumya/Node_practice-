const express=require("express");
const router=express.Router();
const authMiddleware=require("../middleware/auth-middleware");  
const adminMiddleware=require("../middleware/admin-middleware");
const uploadMiddleware=require("../middleware/uplaod-middleware");
const {uploadImage}=require("../controllers/image-controller")

router.post('/upload',authMiddleware,adminMiddleware,uploadMiddleware.single('image'),uploadImage);

module.exports=router;