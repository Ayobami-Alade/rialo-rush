import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();
app.use(cors());
const server = createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

let lobby = [];

io.on("connection", (socket) => {
  lobby.push(socket.id);
  io.emit("lobbyPlayers", lobby);

  socket.on("readyUp", () => {
    if (lobby.length >= 2) {
      const [p1, p2] = lobby.splice(0, 2);
      const roomId = Math.random().toString(36).substring(7);
      io.to(p1).emit("gameStart", roomId);
      io.to(p2).emit("gameStart", roomId);
    }
  });

  socket.on("disconnect", () => {
    lobby = lobby.filter((id) => id !== socket.id);
    io.emit("lobbyPlayers", lobby);
  });
});

server.listen(4000, () => console.log("Server running on port 4000"));
