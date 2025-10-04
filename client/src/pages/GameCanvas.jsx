import React, { useEffect, useRef, useState } from "react";
import HUD from "../components/HUD";

export default function GameCanvas() {
  const canvasRef = useRef();
  const [score, setScore] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    let player = { x: 200, y: 200, vx: 0, vy: 0 };
    let orbs = Array.from({ length: 10 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
    }));

    const handleKeys = (e) => {
      if (e.key === "ArrowUp") player.vy = -5;
      if (e.key === "ArrowDown") player.vy = 5;
      if (e.key === "ArrowLeft") player.vx = -5;
      if (e.key === "ArrowRight") player.vx = 5;
    };
    window.addEventListener("keydown", handleKeys);

    const loop = () => {
      ctx.fillStyle = "#010101";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#e8e3d5";
      ctx.beginPath();
      ctx.arc(player.x, player.y, 15, 0, Math.PI * 2);
      ctx.fill();

      orbs.forEach((orb, i) => {
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = "#e8e3d5";
        ctx.fill();
        const dx = orb.x - player.x;
        const dy = orb.y - player.y;
        if (Math.sqrt(dx * dx + dy * dy) < 20) {
          orbs.splice(i, 1);
          setScore((s) => s + 10);
        }
      });

      player.x += player.vx;
      player.y += player.vy;
      requestAnimationFrame(loop);
    };
    loop();
    return () => window.removeEventListener("keydown", handleKeys);
  }, []);

  return (
    <div>
      <canvas ref={canvasRef} />
      <HUD score={score} />
    </div>
  );
}
