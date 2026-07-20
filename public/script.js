const socket = io();


const messageInput = document.getElementById("message");
const sendBtn = document.getElementById("send");

const messages = document.getElementById("messages");

const typingIndicator = document.getElementById("typingIndicator");

const notificationList = document.getElementById("notificationList");



let username = prompt("Enter your name:");

if(!username){

    username="Guest";

}




// Join

socket.emit("join",username);







// Send message


sendBtn.onclick = ()=>{


    let text = messageInput.value.trim();


    if(text==="") return;



    socket.emit("chat message",{

        username:username,

        message:text

    });



    messageInput.value="";


};







// Receive message


socket.on("chat message",(data)=>{


    let div=document.createElement("div");


    div.className="message";



    if(data.username===username){

        div.classList.add("me");

    }



    div.innerHTML=`

    <b>${data.username}</b>
    <br>
    ${data.message}
    <br>
    <small>${data.time}</small>

    `;



    messages.appendChild(div);


    messages.scrollTop=messages.scrollHeight;



});








// Typing


let timer;


messageInput.addEventListener("input",()=>{


    socket.emit("typing",username);



    clearTimeout(timer);



    timer=setTimeout(()=>{


        socket.emit("stop typing",username);


    },1500);



});






socket.on("typing",(user)=>{


    typingIndicator.innerHTML =
    user+" is typing...";


});





socket.on("stop typing",()=>{


    typingIndicator.innerHTML="";


});







// Join notification


socket.on("user joined",(user)=>{


    showNotification(
        "🟢 "+user+" joined the chat"
    );


    systemMessage(
        "🟢 "+user+" joined the chat"
    );


});







// Leave notification


socket.on("user left",(user)=>{


    showNotification(
        "🔴 "+user+" left the chat"
    );


    systemMessage(
        "🔴 "+user+" left the chat"
    );


});









function showNotification(text){


    let div=document.createElement("div");


    div.className="notification";


    div.innerHTML=text;



    notificationList.prepend(div);



}







function systemMessage(text){


    let div=document.createElement("div");


    div.className="system-message";


    div.innerHTML=text;



    messages.appendChild(div);



}