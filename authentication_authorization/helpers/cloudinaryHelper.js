const cloudinary=require('../config/cloudinary');

const uploadtocloudinary=async(filepath)=>{
    try{
        const result= await cloudinary.uploader.upload(filepath);
        return{
            url:result.secure_url,
            publicId:result.public_id
        };

    }catch(err){
       console.error("Error uploading to Cloudinary:", err);
       throw err; 
    }
}
module.exports={uploadtocloudinary};