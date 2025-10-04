import React, { useState, useEffect } from "react";
import io from "socket.io-client";
import { useNavigate } from "react-router-dom";

const socket = io(import.meta.env.VITE_SERVER_URL || "http://localhost:4000");

export default function Lobby() {
  const navigate = useNavigate();
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    socket.emit("joinLobby");
    socket.on("lobbyPlayers", setPlayers);
    socket.on("gameStart", (roomId) =>
      navigate("/game", { state: { roomId } })
    );
    return () => socket.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#010101] text-[#e8e3d5]">
      <h2 className="text-3xl mb-4">Lobby</h2>
      <ul>
        {players.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
      <button
        onClick={() => socket.emit("readyUp")}
        className="mt-6 px-6 py-3 bg-[#e8e3d5] text-[#010101] rounded-xl"
      >
        Ready
      </button>
    </div>
  );
}
