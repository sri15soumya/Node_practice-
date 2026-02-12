const jwt=require('jsonwebtoken');
require('dotenv').config(); // Ensure you have dotenv to load environment variables
const authmiddeware = (req, res, next) => {
     const autheader=req.headers['authorization'];
    console.log(autheader);

    const token=autheader&&autheader.split(' ')[1];
    if(!token){
        return res.status(401).json({message:"Unauthorized"});
    }

    // decode user info from token
    try{
        const decodedtokeninfo= jwt.verify(token,process.env.JWT_SECRET);
        console.log("Decoded Token Info:", decodedtokeninfo);
        req.user=decodedtokeninfo; // Attach user info to request object

        

    }catch(error){
        console.error("Error decoding token:", error);
        return res.status(500).json({message:"Internal server error"});
    }

    next();
}


module.exports = authmiddeware;