const User= require('../model/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config(); // Ensure you have dotenv to load environment variables

const registerUser = async (req, res) => {
   
    try {
         const{username,email,password,role}=req.body;
          
          //checcking if the user already exits in the db
          const existuser= await User.findOne({$or: [{ email }, { username }] });
            if (existuser) {
                return res.status(400).json({ message: 'User already exists' });
            }
            //hashing the passsword
            const salt= await bcrypt.genSalt(10);
            const hashedpassword= await bcrypt.hash(password,salt);

            // creating new user on database
            const newUser= new User({
                 username,
                 email,
                 password: hashedpassword,
                 role: role||'user' // default role
            })

            await newUser.save();
            


            if (!newUser) {
                return res.status(500).json({ message: 'Failed to create user' 

                });
            }
            else{
                return res.status(201).json({ message: 'User registered successfully', user: { username, email, role: newUser.role } });
            }

         
    } catch (error) {
        console.error('Error registering user:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }

}


const loginUser = async (req, res) => {
     try{
        const{email,username,password}=req.body;
        //check if this exists or not
        const user=await User.findOne({$or: [{ email }, { username }] });
        if(!user){
            return res.status(404).json({message:"user not found"});
        }
        //check if the password is correct or not
        const isvalidpassword=await bcrypt.compare(password,user.password);
        if(!isvalidpassword){
            return res.status(400).json({message:"invalid credentials"});
        }   

        //generate jwt token
        //creating a token 
        const token= jwt.sign({
            userId:user.id,
            username:user.username,
            role:user.role},process.env.JWT_SECRET,{
                expiresIn:"30m"
            }
        );
     
        console.log("token",token);

        return res.status(200).json({
            message: "Login sucessfully",
            user: {
                username: user.username,
                email: user.email,
                role: user.role
            }   
        })




     }
     catch(error){
        res.status(500).json({message:"server error"});
     }
}

const changePassword=async (req,res)=>{
    try{

       const userid=req.user.userId;
       const user= await User.findById(userid);
       // extract old and new password
       const{oldpassword,newpassword}=req.body;
       const checkuser=bcrypt.compare(oldpassword,user.password);
       if( !checkuser){
        return res.status(400).json({
            sucess:false,
            message:"old password is wrong"
        })
       }
        
       const salt= await bcrypt.genSalt(10)
       const newhashedpassowrd= await bcrypt.hash(newpassword,salt);
       
       user.password=newhashedpassowrd;
       await user.save();
       return res.status(500).json({message:"password updated sucessfully"});


    }catch(error){
        res.status(500).json({message:"something went wrong with changing password"});
    }
}

module.exports = {
    registerUser,
    loginUser,
    changePassword
};