require("dotenv").config();
const express=require("express");
const http=require("http");
const socketIo=require("socket.io");


const app=express();

const server= http.createServer(app);
// initiate socketio and attach it to server

const io=socketIo(server);
app.use(express.static('public'));

const users=new Set();

io.on("connection",(socket)=>{
    console.log("user is connected");
    socket.on('join',(userName)=>{
        users.add(userName);
        //broadcast to all users that a new user ha joined
        io.emit('userJoined',userName);
        //send the updated user list to all clients
        io.emit('userlist',Array.from(users));

    })

    


})



app.use(express.json());
const PORT=process.env.PORT||3000;
server.listen(PORT,(req,res)=>{
    console.log(`Server is ruuning on Port ${PORT}`);
})