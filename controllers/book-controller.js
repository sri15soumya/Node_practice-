const Book = require('../models/books');

const getAllBooks=async(req,res)=>{
    try{
        const findallbooks=await Book.find();
        if(findallbooks.length>0){
            res.status(200).json({
                message:"All the books are fetacched sucessfully",
                data:findallbooks
            })
        }
        else{
            res.status(404).json({
                message:"No books found"
            })
        }
        

    }
catch(error){
        res.status(500).json({
            message:"Error in fetching data"
        })
};

}

const getsingleBook=async(req,res)=>{
    try{
        const findsinglebook=await Book.findById(req.params.id);
        if(!findsinglebook){
            res.status(404).json({
                message:"Book not found"
            });
        }
        else{
            res.status(200).json({
                message:"Single book fetched successfully",
                data:findsinglebook
            });
        }

    }
    catch(error){
        console.log(error);
        res.status(500).json({
            message:"Error in fetching single book"
        })
    }
    
}

const addnewBook=async(req,res)=>{
    try{
        const existingBook=await Book.findOne({title:req.body.title});
        if(existingBook){
            return res.status(400).json({
                message:"Book with this title already exists"
            });
        }
        if(!existingBook){
            const newbook=await Book.create(req.body);
        if(!newbook){
            res.status(400).json({
                message:"Error in creating book"
            });
        }
        else{
            res.status(201).json({
                message:"Book created successfully",
                data:newbook
            });
        }
    }

    }
    catch(error){
        console.log(error);
        res.status(500).json({
            message:"error in saving data"
        })
    }
    
}

const updatenewBooks=async(req,res)=>{
    try{
        const upadtedbody=req.body;
        const upadtedid=req.params.id;
        const upadatebook=await Book.findByIdAndUpdate(upadtedid,upadtedbody,{new:true});
        if(!upadatebook){
            res.status(404).json({
                message:"Book not found"
            });
        }
        else{
            res.status(200).json({
                message:"Book updated successfully",
                data:upadatebook
            });
        }

    }
    catch(error){
        console.log(error);
        res.status(500).json({
            message:"Error in updating book"
        })
    }
    
}

const deletnewBooks=async(req,res)=>{
    try{
        const deletebook=await Book.findByIdAndDelete(req.params.id);
        if(!deletebook){
            res.status(404).json({
                message:"Book not found"
            });
        }
        else{
            res.status(200).json({
                message:"Book deleted successfully",
                data:deletebook
            });
        }
    }catch(error){
        console.log(error);
        res.status(500).json({
            message:"Error in deleting book"
        })
    }
    
}


module.exports={
    getAllBooks,
    addnewBook,
    updatenewBooks,
    deletnewBooks,
    getsingleBook
}