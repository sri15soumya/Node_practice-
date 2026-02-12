const mongoose =require('mongoose');

const bookSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true,
        maxlength:[100,"title cannot exceed 100 characters"]
    },
    author:{
        type:String,
        required:true,
        trim:true,
    },
    year:{
        type:Number,
        required:true,
        min:[1000,"year must be greater than 1000"],
        max:[new Date().getFullYear(),"year cannot be in the future"]
    },
    createdAt:{
        type:Date,
        default:Date.now
    }

})

module.exports=mongoose.model("Book",bookSchema);