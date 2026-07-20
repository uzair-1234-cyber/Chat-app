const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");


const app = express();

const server = http.createServer(app);


const io = new Server(server, {
    cors:{
        origin:"*"
    }
});


// Users store

let users = {};



// Static files

app.use(express.static(path.join(__dirname,"public")));




// Socket connection

io.on("connection",(socket)=>{


    console.log("Connected:",socket.id);



    // User join

    socket.on("join",(username)=>{


        users[socket.id] = username;


        console.log(username,"joined");



        socket.broadcast.emit(
            "user joined",
            username
        );


    });





    // Messages

    socket.on("chat message",(data)=>{


        io.emit("chat message",{

            username:data.username,

            message:data.message,

            time:new Date().toLocaleTimeString()

        });


    });






    // Typing start

    socket.on("typing",(username)=>{


        socket.broadcast.emit(
            "typing",
            username
        );


    });






    // Typing stop

    socket.on("stop typing",(username)=>{


        socket.broadcast.emit(
            "stop typing",
            username
        );


    });







    // User leave

    socket.on("disconnect",()=>{


        const username = users[socket.id];



        if(username){


            console.log(username,"left");



            socket.broadcast.emit(
                "user left",
                username
            );



            delete users[socket.id];


        }



    });



});







app.get("/",(req,res)=>{


    res.sendFile(
        path.join(__dirname,"public","index.html")
    );


});







const PORT = 3000;


server.listen(PORT,()=>{


    console.log(
        `Server running on http://localhost:${PORT}`
    );


});