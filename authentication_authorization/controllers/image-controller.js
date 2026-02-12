const Image=require("../model/images");
const {uploadtocloudinary}=require("../helpers/cloudinaryHelper");


const uploadImage = async (req, res) => {
    try {
        //checkig if file is missing
       if(!req.file){
        res.status(400).json({message:"file is missing"});
        console.log("file is missing");
        return;
       }

       // upload to cloudinary
       const{url,publicId}=await uploadtocloudinary(req.file.path); 

       //store the image url
       const newImage= new Image({
        url,
        publicId,
        uploadedBy:req.user.userId // Assuming user info is attached to req.user by auth middleware
       })

       await newImage.save();
         res.status(201).json({
          message:"Image uploaded successfully",
          image:newImage
         });





    } catch (error) {
        console.error("Error uploading image:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}


module.exports = {
    uploadImage };