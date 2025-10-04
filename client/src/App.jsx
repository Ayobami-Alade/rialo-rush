import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Lobby from "./pages/Lobby";
import GameCanvas from "./pages/GameCanvas";
import Leaderboard from "./pages/Leaderboard";
import RialoIntro from "./components/RialoIntro";

export default function App() {
  return (
    <Router>
      <RialoIntro />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/lobby" element={<Lobby />} />
        <Route path="/game" element={<GameCanvas />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
      </Routes>
    </Router>
  );
}
