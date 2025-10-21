const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static("public"));

let currentColor = "#ffffff"; 

io.on("connection", (socket) => {
  console.log("A user connected");

 
  socket.emit("updateColor", currentColor);


  socket.on("changeColor", (color) => {
    currentColor = color; 
    io.emit("updateColor", currentColor); 
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected");
  });
});

http.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});
