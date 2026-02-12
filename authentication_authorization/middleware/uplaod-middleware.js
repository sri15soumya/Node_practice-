const multer =require("multer");
const path=require("path");

// set multer for uploading 

const storage= multer.diskStorage({
      destination:function(req,file,cb){
        cb(null,"uploads/")
      },
      filename:function(req,file,cb){
      cb(null,
        file.fieldname +"-"+Date.now()+path.extname(file.originalname)
      )
    }
});

//file filter function 

const checkfilefilter=(req,file,cb)=>{
    if(file.mimetype.startsWith('image')){
        cb(null,true);
    }
    else{
         cb(new Error("Not an Image please try again!"))

    }

}

//multer middleware;

module.exports=multer({
    storage:storage,
    fileFilter:checkfilefilter,
    limits:{
        fileSize:5*1024*1024,
    }

});